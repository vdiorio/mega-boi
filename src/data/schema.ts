import { loja, faq, pendente, enderecoCompleto } from './loja';
import { tabela, kits } from './precos';

// Remove qualquer campo que ainda esteja com placeholder,
// para não publicar dado falso em dado estruturado.
function limpa<T>(obj: T): T {
  if (Array.isArray(obj)) {
    return obj.map(limpa).filter((v) => v !== undefined) as T;
  }
  if (obj && typeof obj === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      const c = limpa(v);
      if (c === undefined) continue;
      if (Array.isArray(c) && c.length === 0) continue;
      if (c && typeof c === 'object' && !Array.isArray(c) && Object.keys(c).filter((x) => !x.startsWith('@')).length === 0) continue;
      out[k] = c;
    }
    return out as T;
  }
  return (pendente(obj) ? undefined : obj) as T;
}

export function schemaLoja(site: string) {
  const horarios = loja.horarios
    .filter((h) => !pendente(h.abre) && !pendente(h.fecha))
    .map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.schema,
      opens: h.abre,
      closes: h.fecha,
    }));

  const geoOk = !pendente(loja.geo.lat) && !pendente(loja.geo.lng);

  return limpa({
    '@context': 'https://schema.org',
    // schema.org não tem tipo próprio para açougue; GroceryStore é o mais próximo.
    '@type': 'GroceryStore',
    '@id': `${site}#loja`,
    name: loja.nome,
    alternateName: `${loja.nome} ${loja.tipo}`,
    description: loja.descricao,
    url: site,
    image: `${site}og.png`,
    telephone: pendente(loja.whatsapp) ? undefined : `+${loja.whatsapp}`,
    priceRange: '$$',
    currenciesAccepted: 'BRL',
    paymentAccepted: loja.pagamento,
    address: {
      '@type': 'PostalAddress',
      streetAddress: pendente(loja.endereco.numero)
        ? loja.endereco.rua
        : `${loja.endereco.rua}, ${loja.endereco.numero}`,
      addressLocality: loja.endereco.cidade,
      addressRegion: loja.endereco.uf,
      postalCode: loja.endereco.cep,
      addressCountry: 'BR',
    },
    geo: geoOk
      ? { '@type': 'GeoCoordinates', latitude: Number(loja.geo.lat), longitude: Number(loja.geo.lng) }
      : undefined,
    hasMap: loja.mapsUrl,
    openingHoursSpecification: horarios,
    areaServed: { '@type': 'City', name: 'Cajamar' },
    sameAs: [loja.redes.instagram, loja.redes.facebook],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cortes e produtos',
      itemListElement: [...tabela, { categoria: 'Kits', itens: kits }]
        .filter((g) => g.itens.length > 0)
        .map((grupo) => ({
          '@type': 'OfferCatalog',
          name: grupo.categoria,
          itemListElement: grupo.itens.map((c) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Product', name: c.produto },
            ...(c.preco !== null ? { price: c.preco, priceCurrency: 'BRL' } : {}),
          })),
        })),
    },
  });
}

export function schemaFaq() {
  // Só entram as respostas que já não têm placeholder.
  const prontas = faq.filter((f) => !pendente(f.resposta));
  if (prontas.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: prontas.map((f) => ({
      '@type': 'Question',
      name: f.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: f.resposta },
    })),
  };
}

export { enderecoCompleto };

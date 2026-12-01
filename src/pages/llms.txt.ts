import type { APIRoute } from 'astro';
import { loja, faq, enderecoCompleto, linkWhats, linkMapa } from '../data/loja';
import { tabela, kits, ofertas, precoTexto } from '../data/precos';

// Resumo em texto puro para assistentes de IA. Gerado do mesmo arquivo de dados do site.
export const GET: APIRoute = ({ site }) => {
  const t = [
    `# ${loja.nome}`,
    '',
    `> ${loja.descricao}`,
    '',
    '## Dados da loja',
    '',
    `- Tipo: ${loja.tipo} (açougue)`,
    `- Endereço: ${enderecoCompleto}, CEP ${loja.endereco.cep}`,
    `- WhatsApp / telefone: ${loja.telefoneExibicao}`,
    `- Pedidos: ${linkWhats()}`,
    `- Mapa: ${linkMapa}`,
    `- Site: ${new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site)}`,
    `- Formas de pagamento: ${loja.pagamento}`,
    '',
    '## Horário de funcionamento',
    '',
    ...loja.horarios.map((h) => `- ${h.dias}: ${h.abre} às ${h.fecha}`),
    '',
    '## Entrega',
    '',
    `- Faz entrega: ${loja.entrega.faz ? 'sim' : 'não'}`,
    `- Área atendida: ${loja.entrega.area}`,
    `- Taxa: ${loja.entrega.taxa}`,
    `- Pedido mínimo: ${loja.entrega.pedidoMinimo}`,
    '- Também é possível retirar na loja.',
    '',
    '## Ofertas da semana',
    '',
    ...ofertas.map((c) => `- ${c.produto}: ${precoTexto(c)}`),
    '',
    '## Kits',
    '',
    ...kits.map((c) => `- ${c.produto}: ${precoTexto(c)}${c.obs ? ` (${c.obs})` : ''}`),
    '',
    '## Tabela de preços',
    '',
    ...tabela.flatMap((g) => [`### ${g.categoria}`, '', ...g.itens.map((c) => `- ${c.produto}: ${precoTexto(c)}`), '']),
    '## Perguntas frequentes',
    '',
    ...faq.flatMap((f) => [`### ${f.pergunta}`, '', f.resposta, '']),
  ];
  return new Response(t.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

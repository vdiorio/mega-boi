import csvLocal from './precos.csv?raw';
import { loja } from './loja';

// A lista de preços vem de uma planilha (CSV). Colunas:
// categoria, produto, preco, unidade, oferta, obs
//  - preco vazio mostra "consulte"; aceita 39,90 ou 39.90
//  - oferta = sim coloca o produto em "Ofertas da semana"
//  - categoria "Kits" vai para a seção de kits (obs = o que vem no kit)

export type Item = {
  categoria: string;
  produto: string;
  preco: number | null;
  unidade: string;
  oferta: boolean;
  obs: string;
  slug: string;
};

export const slug = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function lerCsv(texto: string): string[][] {
  const linhas: string[][] = [];
  let campo = '';
  let linha: string[] = [];
  let aspas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (aspas) {
      if (c === '"' && texto[i + 1] === '"') (campo += '"'), i++;
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === ',') (linha.push(campo), (campo = ''));
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++;
      linha.push(campo);
      if (linha.some((x) => x.trim())) linhas.push(linha);
      linha = [];
      campo = '';
    } else campo += c;
  }
  linha.push(campo);
  if (linha.some((x) => x.trim())) linhas.push(linha);
  return linhas;
}

export function paraItens(texto: string): Item[] {
  const [cab, ...resto] = lerCsv(texto);
  const col = (nome: string) => cab.findIndex((c) => slug(c) === nome);
  const i = { cat: col('categoria'), prod: col('produto'), preco: col('preco'), un: col('unidade'), of: col('oferta'), obs: col('obs') };
  return resto
    .map((l) => {
      const bruto = (l[i.preco] ?? '').replace(/[^\d.,]/g, '').replace(/\.(?=\d{3})/g, '').replace(',', '.');
      const n = parseFloat(bruto);
      const produto = (l[i.prod] ?? '').trim();
      return {
        categoria: (l[i.cat] ?? '').trim(),
        produto,
        preco: Number.isFinite(n) && n > 0 ? n : null,
        unidade: (l[i.un] ?? '').trim() || 'kg',
        oferta: /^(s|sim|x|1|true)$/i.test((l[i.of] ?? '').trim()),
        obs: (l[i.obs] ?? '').trim(),
        slug: slug(produto),
      };
    })
    .filter((x) => x.produto && x.categoria);
}

async function carrega(): Promise<Item[]> {
  const local = () => paraItens(csvLocal);
  if (!loja.planilhaCsvUrl) return local();
  try {
    const r = await fetch(loja.planilhaCsvUrl);
    if (!r.ok) throw new Error(String(r.status));
    const itens = paraItens(await r.text());
    if (itens.length === 0) throw new Error('planilha vazia');
    return itens;
  } catch (e) {
    console.warn(`[precos] não consegui ler a planilha (${e}); usando src/data/precos.csv`);
    return local();
  }
}

export const itens = await carrega();

const ehKit = (x: Item) => slug(x.categoria) === 'kits';
export const ofertas = itens.filter((x) => x.oferta);
export const kits = itens.filter(ehKit);
export const tabela = [...new Set(itens.filter((x) => !ehKit(x)).map((x) => x.categoria))].map((categoria) => ({
  categoria,
  itens: itens.filter((x) => x.categoria === categoria),
}));

export const reais = (n: number) => n.toFixed(2).replace('.', ',');
export const precoTexto = (x: Item) => (x.preco === null ? 'consulte' : `R$ ${reais(x.preco)}/${x.unidade}`);

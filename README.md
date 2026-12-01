# Mega Boi — site

Site estático (Astro + Tailwind v4), uma página, estilo encarte de mercadão.

```bash
npm install
npm run dev         # http://localhost:4321
npm run build       # gera dist/
npm run pendencias  # lista os placeholders que faltam preencher
```

## Preços: como atualizar

A lista de preços é uma planilha com estas colunas:

| categoria | produto | preco | unidade | oferta | obs |
| --- | --- | --- | --- | --- | --- |
| Bovinos | Picanha | 59,90 | kg | sim | |
| Kits | Kit churrasco | 149,90 | kit | | 1 kg de picanha, 1 kg de linguiça… |

- `preco` vazio mostra "consulte" na tabela (e `00,00` nos cartazes de oferta)
- `oferta = sim` coloca o produto em **Ofertas da semana**
- categoria `Kits` vai para **Kits prontos**; `obs` é o que vem no kit

**Jeito 1, sem integração:** editar `src/data/precos.csv` e publicar de novo.

**Jeito 2, integrado (o dono atualiza pelo celular):**

1. Importar `src/data/precos.csv` no Google Planilhas
2. Arquivo → Compartilhar → Publicar na web → escolher a aba → formato **CSV** → Publicar
3. Colar o link em `planilhaCsvUrl`, em `src/data/loja.ts`

Com o link configurado:

- O build lê a planilha, então preço entra no HTML, no JSON-LD e no `llms.txt` (é o que Google e IAs enxergam)
- Ao abrir o site, o navegador busca a planilha de novo e troca os preços na hora, sem novo deploy
- Produto **novo ou removido** só aparece depois de um novo build. Vale agendar um build diário no host (deploy hook + cron)
- Se a planilha cair, o build usa o `precos.csv` local

O Google pode levar alguns minutos para atualizar o CSV publicado depois de uma edição.

## Fotos

Só foto real. Colocar em `public/fotos/`:

- `topo.jpg` (4:3, ~1200×900): aparece ao lado do nome no topo. Sem o arquivo, o topo fica só com o letreiro.

Trocar também `public/og.png` (1200×630) por uma foto da loja.

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Preços, ofertas e kits | planilha ou `src/data/precos.csv` |
| Telefone, endereço, horário, entrega, pagamento, FAQ | `src/data/loja.ts` |
| Domínio (canonical, sitemap, robots, llms.txt) | `astro.config.mjs` → `site` |
| Cores e fontes | `src/styles/global.css` |

Valores entre `[colchetes]` são placeholders. Aparecem no site como estão, mas ficam **fora do JSON-LD** até serem preenchidos.

## Antes de publicar

- [ ] Preços, ofertas e itens dos kits
- [ ] WhatsApp, número do endereço, bairro, CEP e horários
- [ ] Latitude/longitude, link do Google Maps e link de avaliação
- [ ] Área, taxa e pedido mínimo da entrega; formas de pagamento
- [ ] Domínio em `astro.config.mjs`
- [ ] Foto do topo e `og.png`
- [ ] Depois da inauguração: `inauguracao: null` em `loja.ts`

## Fora do código (pesa mais que o site para busca local e IA)

- [ ] **Perfil da Empresa no Google**, categoria principal "Açougue", com nome, endereço e telefone **idênticos** aos do site
- [ ] Nome no perfil igual ao da fachada (não inventar palavra-chave)
- [ ] QR code de avaliação no caixa desde a inauguração; responder todas
- [ ] Postar a oferta da semana no perfil do Google
- [ ] Search Console e Bing Webmaster Tools com `sitemap-index.xml`
- [ ] Bing Places, Apple Business Connect, Instagram e iFood com os mesmos dados
- [ ] Validar em https://search.google.com/test/rich-results

## O que já está pronto

- JSON-LD `GroceryStore` (schema.org não tem tipo para açougue) com endereço, catálogo com preços, horários e área atendida, mais `FAQPage`
- `robots.txt` liberando buscadores e robôs de IA
- `llms.txt` gerado dos mesmos dados, com ofertas e tabela
- `sitemap-index.xml`, canonical, Open Graph, `lang="pt-BR"`
- Cada produto abre o WhatsApp com a mensagem pronta; botão fixo no celular

## Deploy

Qualquer host estático: Cloudflare Pages, Netlify ou Vercel. Build `npm run build`, saída `dist`.

// Tudo que o site, o JSON-LD e o llms.txt mostram sai deste arquivo.
// Valores entre [colchetes] são placeholders: aparecem no site como estão,
// mas ficam de fora do JSON-LD até serem preenchidos.
// `npm run pendencias` lista o que falta.

export const loja = {
  nome: 'Mega Boi',
  tipo: 'Casa de carnes',
  chamada: 'Casa de carnes na Tenente Marques, em Cajamar.',
  descricao:
    'Casa de carnes em Cajamar, SP, na Av. Tenente Marques. Cortes bovinos, suínos, aves e tudo para o churrasco. Pedidos pelo WhatsApp, com retirada na loja ou entrega.',

  // Só dígitos, com 55 + DDD. Ex.: 5511912345678
  whatsapp: '[5511900000000]',
  telefoneExibicao: '[(11) 90000-0000]',

  endereco: {
    rua: 'Av. Tenente Marques',
    numero: '[NÚMERO]',
    bairro: 'Bela Vista',
    cidade: 'Cajamar',
    uf: 'SP',
    cep: '07750-000',
  },
  // Bairro, CEP e coordenadas vieram do pino do antigo "Mercadão de Carne Marquesa" no Google Maps: confirmar.
  geo: { lat: '-23.4087285', lng: '-46.8491719' },
  // Depois de criar o Perfil da Empresa no Google, colar aqui o link de "Compartilhar".
  mapsUrl: '[LINK DO GOOGLE MAPS]',

  // Formato 24h. Deixe `fechado: true` nos dias sem atendimento.
  horarios: [
    { dias: 'Segunda a sexta', schema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], abre: '[00:00]', fecha: '[00:00]' },
    { dias: 'Sábado', schema: ['Saturday'], abre: '[00:00]', fecha: '[00:00]' },
    { dias: 'Domingo e feriados', schema: ['Sunday'], abre: '[00:00]', fecha: '[00:00]' },
  ],

  // Selo do topo. Depois da inauguração, trocar para null.
  inauguracao: { data: '2026-12-03', texto: 'Inauguração quinta, 3 de dezembro' } as
    | { data: string; texto: string }
    | null,

  entrega: {
    faz: true,
    area: '[BAIRROS ATENDIDOS]',
    taxa: '[TAXA DE ENTREGA]',
    pedidoMinimo: '[PEDIDO MÍNIMO]',
  },

  pagamento: '[FORMAS DE PAGAMENTO]',

  // Lista de preços: deixe '' para usar src/data/precos.csv.
  // Para o dono editar pelo celular, publique a planilha do Google como CSV
  // (Arquivo > Compartilhar > Publicar na web > CSV) e cole o link aqui.
  planilhaCsvUrl: '',

  // Link de "escrever avaliação" do Perfil da Empresa no Google.
  avaliarUrl: '[LINK DE AVALIAÇÃO DO GOOGLE]',

  redes: {
    instagram: '[LINK DO INSTAGRAM]',
    facebook: '[LINK DO FACEBOOK]',
  },
};

export const faq: { pergunta: string; resposta: string }[] = [
  {
    pergunta: 'Onde fica a Mega Boi?',
    resposta: `Na ${loja.endereco.rua}, ${loja.endereco.numero}, ${loja.endereco.bairro}, em Cajamar, SP.`,
  },
  {
    pergunta: 'A Mega Boi entrega em Cajamar?',
    resposta: `Sim. Fazemos entrega em ${loja.entrega.area}. Taxa: ${loja.entrega.taxa}. Pedido mínimo: ${loja.entrega.pedidoMinimo}. É só pedir pelo WhatsApp.`,
  },
  {
    pergunta: 'Como faço um pedido?',
    resposta:
      'Chame no WhatsApp, diga o corte e o peso que você quer e escolha entre retirar na loja ou receber em casa.',
  },
  {
    pergunta: 'Qual o horário de funcionamento?',
    resposta: loja.horarios.map((h) => `${h.dias}: ${h.abre} às ${h.fecha}`).join('. ') + '.',
  },
  {
    pergunta: 'Quais formas de pagamento a loja aceita?',
    resposta: `${loja.pagamento}.`,
  },
  {
    pergunta: 'Posso encomendar carne para churrasco ou evento?',
    resposta:
      'Pode. Mande pelo WhatsApp a quantidade de pessoas e a data, e a gente separa os cortes para você.',
  },
];

// ---------- helpers ----------

export const pendente = (v: unknown) => typeof v === 'string' && v.includes('[');

const numeroWhats = loja.whatsapp.replace(/\D/g, '');

export const linkWhats = (mensagem = 'Olá! Quero fazer um pedido na Mega Boi.') =>
  `https://wa.me/${numeroWhats}?text=${encodeURIComponent(mensagem)}`;

export const enderecoCompleto = `${loja.endereco.rua}, ${loja.endereco.numero}, ${loja.endereco.bairro}, ${loja.endereco.cidade}, ${loja.endereco.uf}`;

export const linkMapa = pendente(loja.mapsUrl)
  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${loja.nome} ${loja.endereco.rua} ${loja.endereco.cidade} ${loja.endereco.uf}`,
    )}`
  : loja.mapsUrl;

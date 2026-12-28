export const SITE = {
  name: 'Guia de Ventiladores',
  tagline: 'Compare, escolha e use seu ventilador do jeito certo.',
  url: 'https://guiadeventiladores.com.br',
  description:
    'Guia brasileiro de ventiladores e climatizadores: comparativos dos mais vendidos (coluna, mesa, parede, teto e torre), consumo de energia, limpeza, problemas, saúde e calculadoras gratuitas.',
  locale: 'pt_BR',
  email: 'contato@guiadeventiladores.com.br',
  // Google Analytics 4 (ID de medição, ex.: G-XXXXXXXXXX). Vazio = não carrega.
  gaId: 'G-3RW2TRSXRE',
  // AdSense (ex.: ca-pub-XXXXXXXXXXXXXXXX). Vazio = não carrega.
  adsenseClient: 'ca-pub-7489608946923439',
  // Verificação do Search Console por meta tag (opcional; prefira verificar por DNS).
  googleVerification: '',
  // Data do último levantamento de preços, notas e avaliações no Mercado Livre.
  levantamento: '2026-12-22',
};

export const AUTORES = {
  'equipe-editorial': {
    nome: 'Equipe Editorial Guia de Ventiladores',
    bio: 'Equipe responsável pela pesquisa, redação e revisão dos conteúdos do Guia de Ventiladores. Os textos se baseiam em manuais e fichas técnicas dos fabricantes, dados do Inmetro e do Procel, orientações de segurança elétrica e dados públicos do Mercado Livre (vendas, notas e avaliações), e são revisados periodicamente.',
  },
} as const;
export type AutorSlug = keyof typeof AUTORES;

export const CATEGORIAS = {
  comparativos: {
    meta: 'Comparativos de ventiladores: os mais vendidos e mais bem avaliados de coluna, mesa, parede, teto e torre, com tabela de especificações e preço.',
    nome: 'Comparativos',
    titulo: 'Comparativos de ventiladores',
    icone: '🏆',
    descricao: 'Melhores ventiladores por tipo, preço e uso, com tabela de especificações, notas e preços de referência.',
    intro: 'Rankings montados com dados reais do Mercado Livre (vendas, nota e número de avaliações) e com as especificações dos fabricantes: diâmetro, potência, pás, velocidades e funções. Não inventamos testes nem notas.',
  },
  'marcas-e-modelos': {
    meta: 'Arno, Mondial, Ventisol, Britânia, Mallory, Wap e Midea: qual marca de ventilador é melhor, com comparação de modelos e preços.',
    nome: 'Marcas e Modelos',
    titulo: 'Marcas e modelos de ventiladores',
    icone: '🏷️',
    descricao: 'Arno, Mondial, Ventisol, Britânia, Mallory, Wap e Midea: diferenças, linhas e qual modelo escolher.',
    intro: 'Cada marca tem linhas para públicos diferentes: do ventilador de mesa de entrada ao de teto inverter com controle. Aqui comparamos marca contra marca e modelo contra modelo.',
  },
  'tipos-de-ventilador': {
    meta: 'Tipos de ventilador: mesa, coluna, parede, teto, torre, circulador, mini e industrial. Diferenças, consumo e qual escolher para cada cômodo.',
    nome: 'Tipos de ventilador',
    titulo: 'Tipos de ventilador e qual escolher',
    icone: '🌀',
    descricao: 'Coluna, mesa, parede, teto, torre e circulador: vantagens, limites e para qual cômodo cada um serve.',
    intro: 'Cada tipo de ventilador resolve um problema diferente: espaço no chão, alcance do vento, ruído para dormir ou circulação do ar no ambiente inteiro. Veja abaixo os tipos lado a lado, quanto cada um consome e qual escolher para cada cômodo.',
  },
  climatizadores: {
    meta: 'Climatizador de ar: como funciona, se vale a pena, quanto gasta, diferença para ventilador e ar-condicionado e os mais vendidos.',
    nome: 'Climatizadores',
    titulo: 'Climatizadores de ar',
    icone: '💧',
    descricao: 'Como funciona, quando vale a pena, consumo e os climatizadores mais vendidos.',
    intro: 'O climatizador resfria o ar pela evaporação da água. Funciona melhor em clima seco e ambientes ventilados. Explicamos quando ele compensa e quando um ventilador ou ar-condicionado é melhor.',
  },
  energia: {
    meta: 'Quanto gasta um ventilador de energia: consumo por hora, por noite e por mês, ventilador x ar-condicionado e como economizar.',
    nome: 'Consumo de energia',
    titulo: 'Consumo de energia de ventiladores',
    icone: '⚡',
    descricao: 'Quanto gasta por hora, por noite e por mês, e a comparação com ar-condicionado e climatizador.',
    intro: 'Ventiladores estão entre os aparelhos mais econômicos para enfrentar o calor. Mostramos a conta em kWh e em reais, com a calculadora para o seu caso.',
  },
  limpeza: {
    meta: 'Como limpar ventilador de coluna, mesa, parede, teto e torre: com e sem desmontar, sem estragar o motor.',
    nome: 'Limpeza',
    titulo: 'Limpeza e manutenção de ventiladores',
    icone: '🧽',
    descricao: 'Como limpar pás, grade e motor, com e sem desmontar, sempre com o aparelho desligado.',
    intro: 'Poeira nas pás reduz o vento, aumenta o barulho e espalha alérgenos. Estes guias mostram a limpeza do dia a dia e a completa, com segurança.',
  },
  problemas: {
    meta: 'Problemas no ventilador: não liga, não gira para os lados, hélice parada, barulho, cheiro de queimado e velocidade fraca.',
    nome: 'Problemas e Soluções',
    titulo: 'Problemas e soluções no ventilador',
    icone: '🩺',
    descricao: 'Não liga, não oscila, hélice parada, barulho e cheiro de queimado: causas e o que fazer.',
    intro: 'Muitos problemas têm causa simples: hélice frouxa, poeira, eixo seco ou trava da oscilação. Quando o defeito é elétrico, o caminho é a assistência técnica.',
  },
  saude: {
    meta: 'Ventilador e saúde: dormir com ventilador ligado faz mal, garganta seca, rinite, bebês e como usar sem prejudicar.',
    nome: 'Saúde e sono',
    titulo: 'Ventilador, saúde e sono',
    icone: '😴',
    descricao: 'Dormir com ventilador faz mal? Garganta, rinite, bebês e como usar melhor à noite.',
    intro: 'O ventilador ajuda a dormir no calor, mas vento direto e poeira podem incomodar. Explicamos o que é mito, o que tem base e como usar melhor, sem substituir orientação médica.',
  },
  'industrial-e-comercial': {
    meta: 'Ventiladores industriais, climatizadores industriais, cortinas de ar e exaustores para galpão, comércio, academia e igreja: como escolher e os mais vendidos.',
    nome: 'Industrial e comercial',
    titulo: 'Ventilação industrial e comercial',
    icone: '🏭',
    descricao: 'Ventiladores industriais de parede e de pé, climatizadores industriais, cortinas de ar e exaustores para negócios e galpões.',
    intro: 'Para galpão, loja, academia, igreja, oficina ou restaurante, os aparelhos residenciais não dão conta. Aqui comparamos os industriais e comerciais mais vendidos e explicamos como dimensionar, instalar e gastar menos energia.',
  },
  dicas: {
    meta: 'Dicas de ventilador: tamanho ideal, posição certa, como deixar o vento mais frio, voltagem, ruído e escolha para cada cômodo.',
    nome: 'Dicas',
    titulo: 'Dicas para usar melhor o ventilador',
    icone: '💡',
    descricao: 'Tamanho ideal, posição, vento mais frio, ruído, voltagem e escolha por cômodo.',
    intro: 'Pequenos ajustes de posição e de uso fazem o ventilador refrescar mais. Respostas diretas, com base em dados técnicos e fontes confiáveis.',
  },
} as const;

export type CategoriaSlug = keyof typeof CATEGORIAS;
export const CATEGORIA_SLUGS = Object.keys(CATEGORIAS) as CategoriaSlug[];

/** Itens do menu principal. */
export const MENU: { nome: string; href: string }[] = [
  { nome: 'Início', href: '/' },
  { nome: '⚖️ Comparador', href: '/comparar/' },
  { nome: 'Comparativos', href: '/comparativos/' },
  { nome: 'Marcas', href: '/marcas-e-modelos/' },
  { nome: 'Tipos', href: '/tipos-de-ventilador/' },
  { nome: 'Climatizadores', href: '/climatizadores/' },
  { nome: 'Industrial', href: '/industrial-e-comercial/' },
  { nome: 'Energia', href: '/energia/' },
  { nome: 'Limpeza', href: '/limpeza/' },
  { nome: 'Problemas', href: '/problemas/' },
  { nome: 'Saúde', href: '/saude/' },
  { nome: 'Dicas', href: '/dicas/' },
  { nome: 'Calculadoras', href: '/calculadoras/' },
  { nome: '🛒 Loja', href: '/loja/' },
];

export type Ferramenta = { slug: string; nome: string; curto: string; descricao: string; icone: string };
export const CALCULADORAS: Ferramenta[] = [
  { slug: 'consumo-de-energia', icone: '⚡', nome: 'Calculadora de consumo de energia', curto: 'Quanto gasta por mês?', descricao: 'Calcula kWh e custo em reais pela potência, horas de uso por dia e tarifa da sua cidade.' },
  { slug: 'ventilador-ou-ar-condicionado', icone: '❄️', nome: 'Ventilador x climatizador x ar-condicionado', curto: 'Qual gasta mais?', descricao: 'Compara o custo mensal de ventilador, climatizador e ar-condicionado com as suas horas de uso.' },
  { slug: 'tamanho-ideal', icone: '📐', nome: 'Qual ventilador para o meu cômodo', curto: 'Qual tipo e tamanho?', descricao: 'Indica o tipo e o tamanho de ventilador pela área do cômodo, pelo uso e pelo espaço disponível.' },
];

export const FERRAMENTAS_EXTRAS: Ferramenta[] = [
  { slug: 'comparador', icone: '⚖️', nome: 'Comparador de ventiladores', curto: 'Comparar modelos lado a lado', descricao: 'Filtre por tipo, diâmetro, marca e preço e compare os ventiladores mais vendidos.' },
];

export const TODAS_FERRAMENTAS = [...CALCULADORAS, ...FERRAMENTAS_EXTRAS];
/** Endereço de cada ferramenta (o comparador mora em /comparar/). */
export const urlFerramenta = (slug: string) => (slug === 'comparador' ? '/comparar/' : `/calculadoras/${slug}/`);

// Vitrines da loja (/loja/<slug>/). Cada vitrine junta uma ou mais categorias de produtos
// coletadas no Mercado Livre (campo `cat` em produtos.json).
export type Vitrine = {
  slug: string;
  nome: string;
  titulo: string;
  icone: string;
  cats: string[];
  meta: string;
  intro: string;
  dicas: string[];
  artigos: string[]; // URLs de artigos do guia relacionados
  aviso?: string;
};

export const VITRINES: Vitrine[] = [
  {
    slug: 'ventilador-de-coluna',
    nome: 'Ventilador de coluna',
    titulo: 'Ventiladores de coluna',
    icone: '🌀',
    cats: ['coluna'],
    meta: 'Ventiladores de coluna mais vendidos no Mercado Livre: Mondial, Arno, Mallory e Ventisol de 30 a 50 cm, com preço, nota e avaliações.',
    intro: 'O ventilador de coluna é o mais versátil: altura ajustável, oscilação e potência para quartos e salas. Os de 40 cm são os mais vendidos do Brasil.',
    dicas: [
      '40 cm atende bem quartos e salas de até cerca de 15 a 20 m².',
      'Mais pás não significam necessariamente mais vento; veja a potência e a vazão.',
      'Confira se tem oscilação e altura ajustável.',
      'Confira a voltagem (127 V ou 220 V) antes de comprar.',
    ],
    artigos: ['/comparativos/melhor-ventilador-de-coluna/', '/comparativos/melhor-ventilador-2027/', '/comparativos/melhor-ventilador-silencioso-para-dormir/'],
  },
  {
    slug: 'ventilador-de-mesa',
    nome: 'Ventilador de mesa',
    titulo: 'Ventiladores de mesa',
    icone: '🖥️',
    cats: ['mesa'],
    meta: 'Ventiladores de mesa mais vendidos no Mercado Livre: Mondial, Arno, Britânia e Ventisol de 40 cm, com preço, nota e avaliações.',
    intro: 'Os de mesa são os mais baratos e mais vendidos. Ficam em cima de cômoda, criado-mudo ou escrivaninha e muitos podem ser fixados na parede.',
    dicas: [
      'Coloque na altura do corpo para o vento chegar onde importa.',
      'Modelos 2 em 1 podem ser presos na parede.',
      'Para o quarto, prefira um modelo com velocidade baixa silenciosa.',
    ],
    artigos: ['/comparativos/melhor-ventilador-de-mesa/', '/comparativos/melhor-ventilador-custo-beneficio/', '/marcas-e-modelos/ventilador-arno-ou-mondial/'],
  },
  {
    slug: 'ventilador-de-parede',
    nome: 'Ventilador de parede',
    titulo: 'Ventiladores de parede',
    icone: '🧱',
    cats: ['parede'],
    meta: 'Ventiladores de parede oscilantes mais vendidos no Mercado Livre: Ventisol, Mondial, Venti-Delta e Arno de 40 a 60 cm.',
    intro: 'O ventilador de parede libera o chão e alcança o ambiente todo de cima. É comum em cozinhas, comércio, academias e quartos de criança.',
    dicas: [
      'Instale em parede firme, com bucha e parafuso adequados ao peso.',
      'De 50 a 60 cm para ambientes maiores ou comerciais.',
      'Deixe a tomada acessível e o cabo protegido.',
    ],
    artigos: ['/comparativos/melhor-ventilador-de-parede/', '/tipos-de-ventilador/ventilador-de-coluna-ou-parede/', '/comparativos/melhor-ventilador-2027/'],
  },
  {
    slug: 'ventilador-de-teto',
    nome: 'Ventilador de teto',
    titulo: 'Ventiladores de teto',
    icone: '🏠',
    cats: ['teto'],
    meta: 'Ventiladores de teto mais vendidos no Mercado Livre: Ventisol inverter, Arno Ultimate e outros com controle remoto, com preço, nota e avaliações.',
    intro: 'O ventilador de teto circula o ar do ambiente inteiro, não ocupa espaço e, nos modelos inverter, gasta muito pouco. Exige instalação elétrica e fixação segura.',
    dicas: [
      'Motor inverter consome bem menos e costuma ser mais silencioso.',
      'Respeite a altura mínima entre as pás e o chão indicada no manual.',
      'Contrate um eletricista para a instalação.',
      'Controle remoto facilita trocar a velocidade sem levantar.',
    ],
    artigos: ['/comparativos/melhor-ventilador-de-teto/', '/tipos-de-ventilador/ventilador-de-teto-ou-coluna/', '/energia/quanto-gasta-um-ventilador/'],
    aviso: 'A instalação de ventilador de teto envolve eletricidade e fixação no teto: contrate um profissional.',
  },
  {
    slug: 'ventilador-de-torre',
    nome: 'Ventilador de torre',
    titulo: 'Ventiladores de torre',
    icone: '🗼',
    cats: ['torre'],
    meta: 'Ventiladores de torre mais vendidos no Mercado Livre: Wap Air Silence, Midea e Arno Eole, com preço, nota e avaliações.',
    intro: 'O ventilador de torre é fino, ocupa pouco espaço e costuma ser silencioso, com timer e controle remoto. O vento é mais suave que o de um coluna de 40 cm.',
    dicas: [
      'Ótimo para quarto e escritório, onde silêncio importa mais que força.',
      'Confira se tem timer para desligar sozinho à noite.',
      'Limpe as grades com frequência: a poeira acumula por dentro.',
    ],
    artigos: ['/comparativos/melhor-ventilador-de-torre/', '/tipos-de-ventilador/ventilador-de-torre-vale-a-pena/', '/comparativos/melhor-ventilador-silencioso-para-dormir/'],
  },
  {
    slug: 'circulador-de-ar',
    nome: 'Circulador de ar',
    titulo: 'Circuladores de ar',
    icone: '💨',
    cats: ['circulador'],
    meta: 'Circuladores de ar mais vendidos no Mercado Livre: Britânia, Ventimais e outros, com preço, nota e avaliações.',
    intro: 'O circulador movimenta o ar do ambiente com um jato concentrado e longo. Ajuda a espalhar o ar do ar-condicionado e a renovar o ar do cômodo.',
    dicas: [
      'Use apontado para o teto ou para o ar-condicionado para circular o ar frio.',
      'Os pequenos de 25 cm servem bem para mesa e escritório.',
    ],
    artigos: ['/tipos-de-ventilador/ventilador-ou-circulador-de-ar/', '/comparativos/melhor-ventilador-2027/'],
  },
  {
    slug: 'climatizador',
    nome: 'Climatizador de ar',
    titulo: 'Climatizadores de ar',
    icone: '💧',
    cats: ['climatizador'],
    meta: 'Climatizadores de ar mais vendidos no Mercado Livre: Ventisol, Midea, Britânia, Oster e Philco, com reservatório, preço, nota e avaliações.',
    intro: 'O climatizador resfria o ar por evaporação: funciona melhor em clima seco e com janela aberta. Em regiões úmidas, o efeito é menor.',
    dicas: [
      'Mantenha o ambiente ventilado: em quarto fechado a umidade sobe e o efeito cai.',
      'Troque a água e limpe o reservatório com frequência.',
      'Reservatório maior = mais horas sem reabastecer.',
    ],
    artigos: ['/climatizadores/climatizador-vale-a-pena/', '/climatizadores/ventilador-ou-climatizador/', '/comparativos/melhor-climatizador-de-ar/'],
  },
  {
    slug: 'mini-ventilador',
    nome: 'Mini ventilador portátil',
    titulo: 'Mini ventiladores portáteis',
    icone: '🔋',
    cats: ['mini'],
    meta: 'Mini ventiladores portáteis e recarregáveis mais vendidos no Mercado Livre, com preço, nota e avaliações.',
    intro: 'Os mini ventiladores são para uso pessoal: mesa de trabalho, carrinho de bebê (com cuidado), ônibus e viagens. Não substituem um ventilador para o cômodo.',
    dicas: [
      'Veja a autonomia da bateria e o tipo de carregamento (USB-C é mais prático).',
      'Para uso perto de crianças, confira se a grade impede o dedo de chegar à hélice.',
    ],
    artigos: ['/comparativos/melhor-mini-ventilador-portatil/', '/comparativos/melhor-ventilador-custo-beneficio/'],
  },
  {
    slug: 'ventilador-industrial',
    nome: 'Ventilador industrial',
    titulo: 'Ventiladores industriais e comerciais',
    icone: '🏭',
    cats: ['industrial-parede', 'industrial-coluna', 'industrial-chao'],
    meta: 'Ventiladores industriais de parede e de pé mais vendidos no Mercado Livre: Ventisol, Goar, Loren Sid, Britânia e Vitalex de 50 cm a 1 m.',
    intro: 'Ventiladores de 50 cm a 1 m para galpão, comércio, academia, igreja, oficina e áreas grandes. Movem muito mais ar que os residenciais, com mais barulho e consumo.',
    dicas: [
      '60 cm atende lojas e salões médios; 70 cm a 1 m para galpões e pé-direito alto.',
      'Parede libera o chão e alcança o ambiente de cima; de pé é fácil de mudar de lugar.',
      'Grade firme e fixação segura são indispensáveis em ambiente de trabalho.',
      'Confira a tensão e se o modelo é bivolt.',
    ],
    artigos: ['/industrial-e-comercial/melhor-ventilador-industrial/', '/industrial-e-comercial/melhor-ventilador-industrial-de-parede/', '/industrial-e-comercial/ventilador-para-galpao/'],
  },
  {
    slug: 'climatizador-industrial',
    nome: 'Climatizador industrial',
    titulo: 'Climatizadores industriais',
    icone: '🏗️',
    cats: ['climatizador-industrial'],
    meta: 'Climatizadores industriais e evaporativos de 60 a 125 litros mais vendidos no Mercado Livre: Ventisol, Mulltx, Amvox, Ponente e ventiladores com água.',
    intro: 'Climatizadores evaporativos grandes para comércio, galpão, academia, festa e área externa. Funcionam melhor em clima seco e com o ambiente ventilado.',
    dicas: [
      'Reservatório maior significa mais horas sem reabastecer, não necessariamente mais frio.',
      'Precisam de ar circulando: portas e janelas abertas.',
      'Em clima úmido refrescam pouco.',
      'Troque a água e limpe o painel com frequência.',
    ],
    artigos: ['/industrial-e-comercial/melhor-climatizador-industrial/', '/climatizadores/climatizador-vale-a-pena/', '/saude/climatizador-faz-mal/'],
  },
  {
    slug: 'cortina-de-ar',
    nome: 'Cortina de ar',
    titulo: 'Cortinas de ar',
    icone: '🚪',
    cats: ['cortina'],
    meta: 'Cortinas de ar de 90 cm a 2 m mais vendidas no Mercado Livre: Agratto, EOS, Komeco, Springer, Elgin e Gallant, com preço e avaliações.',
    intro: 'A cortina de ar fica sobre a porta e cria uma barreira de vento que reduz a troca de ar entre dentro e fora, ajudando a segurar o frio do ar-condicionado e a afastar insetos.',
    dicas: [
      'A largura da cortina deve ser igual ou maior que a da porta.',
      'Siga a altura de instalação indicada no manual.',
      'Não gela o ambiente: ela ajuda a segurar o ar que já está dentro.',
    ],
    artigos: ['/industrial-e-comercial/cortina-de-ar-para-que-serve/'],
  },
  {
    slug: 'exaustor',
    nome: 'Exaustor',
    titulo: 'Exaustores industriais e axiais',
    icone: '💨',
    cats: ['exaustor'],
    meta: 'Exaustores industriais e axiais de 25 a 50 cm mais vendidos no Mercado Livre: Ventisol, Tron, FAK e Ventimais, com preço e avaliações.',
    intro: 'O exaustor tira o ar quente, a fumaça e o vapor do ambiente e joga para fora. Combina com ventiladores, que só movimentam o ar dentro do espaço.',
    dicas: [
      'Instale na parte alta da parede, onde o ar quente se acumula.',
      'Deixe uma entrada de ar do lado oposto.',
      'Para cozinha comercial, siga as normas de exaustão e chame um profissional.',
    ],
    artigos: ['/industrial-e-comercial/melhor-exaustor-industrial/'],
  },
  {
    slug: 'exaustor-de-banheiro',
    nome: 'Exaustor de banheiro',
    titulo: 'Exaustores de banheiro e residenciais',
    icone: '🚿',
    cats: ['exaustor-residencial'],
    meta: 'Exaustores de banheiro de 100 e 150 mm mais vendidos no Mercado Livre: Ventisol, Sicflux, Ventokit e Tramontina, com preço, nota e avaliações.',
    intro: 'O exaustor de banheiro tira o vapor e o cheiro e ajuda a evitar mofo, principalmente em banheiros sem janela.',
    dicas: [
      '100 mm atende a maioria dos banheiros; 150 mm para banheiros maiores ou com duto longo.',
      'Modelos silenciosos informam o ruído em decibéis (dB) na ficha.',
      'Com duto, confira se o exaustor tem pressão suficiente para o comprimento.',
    ],
    artigos: ['/dicas/exaustor-para-banheiro/'],
  },
];

// Quais vitrines aparecem em cada categoria de artigo (a primeira é a principal).
export const VITRINE_POR_CATEGORIA: Record<string, string[]> = {
  comparativos: ['ventilador-de-coluna', 'ventilador-de-mesa', 'ventilador-de-teto'],
  'marcas-e-modelos': ['ventilador-de-coluna', 'ventilador-de-mesa'],
  'tipos-de-ventilador': ['ventilador-de-coluna', 'ventilador-de-teto', 'ventilador-de-torre'],
  climatizadores: ['climatizador', 'ventilador-de-coluna'],
  energia: ['ventilador-de-teto', 'ventilador-de-coluna'],
  limpeza: ['ventilador-de-coluna', 'ventilador-de-mesa'],
  problemas: ['ventilador-de-coluna', 'ventilador-de-mesa'],
  saude: ['ventilador-de-torre', 'ventilador-de-coluna'],
  dicas: ['ventilador-de-coluna', 'ventilador-de-teto'],
  'industrial-e-comercial': ['ventilador-industrial', 'climatizador-industrial', 'cortina-de-ar'],
};

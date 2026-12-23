// Tabela de referência de potência e consumo de ventiladores, climatizadores e ar-condicionado.
// Faixas típicas de potência de consumo (W) encontradas nas fichas de modelos domésticos vendidos no Brasil.
// Usada pelas calculadoras, artigos de energia, página inicial e llms.txt: mantenha tudo consistente.
export type Consumo = {
  slug: string;
  nome: string;
  grupo: 'Ventiladores' | 'Climatizadores' | 'Industriais e comerciais' | 'Ar-condicionado';
  watts: [number, number];
  ref: number; // valor usado nos exemplos e calculadoras
  dica: string;
};

export const CONSUMO: Consumo[] = [
  { slug: 'mini', nome: 'Mini ventilador portátil (USB)', grupo: 'Ventiladores', watts: [3, 10], ref: 5, dica: 'Uso pessoal; o consumo é quase desprezível.' },
  { slug: 'teto-inverter', nome: 'Ventilador de teto inverter', grupo: 'Ventiladores', watts: [25, 40], ref: 30, dica: 'Motor inverter (DC): o mais econômico entre os de teto.' },
  { slug: 'torre', nome: 'Ventilador de torre', grupo: 'Ventiladores', watts: [35, 70], ref: 45, dica: 'Vento mais suave; consumo baixo.' },
  { slug: 'mesa-30', nome: 'Ventilador de mesa ou coluna 30 cm', grupo: 'Ventiladores', watts: [50, 80], ref: 60, dica: 'Para cômodos pequenos.' },
  { slug: 'coluna-40', nome: 'Ventilador de mesa ou coluna 40 cm', grupo: 'Ventiladores', watts: [120, 160], ref: 140, dica: 'O tamanho mais vendido; na velocidade 1 consome menos que o máximo.' },
  { slug: 'teto-comum', nome: 'Ventilador de teto comum (sem inverter)', grupo: 'Ventiladores', watts: [100, 150], ref: 130, dica: 'A potência da ficha pode incluir as lâmpadas.' },
  { slug: 'parede-60', nome: 'Ventilador de parede 50 a 60 cm', grupo: 'Ventiladores', watts: [150, 210], ref: 180, dica: 'Para ambientes maiores e comércio.' },
  { slug: 'climatizador', nome: 'Climatizador evaporativo portátil', grupo: 'Climatizadores', watts: [60, 210], ref: 100, dica: 'Ventilador + bomba de água; os modelos com aquecimento gastam muito mais na função quente.' },
  { slug: 'industrial', nome: 'Ventilador industrial 50 a 70 cm (parede ou de pé)', grupo: 'Industriais e comerciais', watts: [135, 270], ref: 200, dica: 'Faixa das fichas dos industriais mais vendidos; os de 1 m passam de 350 W.' },
  { slug: 'climatizador-industrial', nome: 'Climatizador industrial (60 a 125 L)', grupo: 'Industriais e comerciais', watts: [150, 600], ref: 210, dica: 'Modelos maiores, com mais vazão de ar, chegam a 600 W ou mais na ficha.' },
  { slug: 'cortina', nome: 'Cortina de ar (90 cm a 2 m)', grupo: 'Industriais e comerciais', watts: [105, 370], ref: 170, dica: 'Liga só nas horas de porta aberta ou de movimento; as mais largas consomem mais.' },
  { slug: 'exaustor', nome: 'Exaustor axial (25 a 50 cm)', grupo: 'Industriais e comerciais', watts: [97, 210], ref: 140, dica: 'Tira ar quente, fumaça e vapor; consome como um ventilador médio.' },
  { slug: 'ar-portatil', nome: 'Ar-condicionado portátil 10.000 a 12.000 BTU', grupo: 'Ar-condicionado', watts: [1150, 1960], ref: 1500, dica: 'Potência nominal das fichas; com o compressor ligando e desligando, o consumo médio real costuma ser menor.' },
  { slug: 'ar-janela', nome: 'Ar-condicionado de janela 7.500 a 10.000 BTU', grupo: 'Ar-condicionado', watts: [1000, 1150], ref: 1100, dica: 'Potência das fichas técnicas de modelos de 7.500 e 10.000 BTU; modelos inverter tendem a gastar menos no uso real porque não ficam ligando e desligando o compressor.' },
  { slug: 'ar-9000', nome: 'Ar-condicionado split 9.000 BTU (inverter)', grupo: 'Ar-condicionado', watts: [500, 900], ref: 700, dica: 'Consumo médio varia muito com o modelo, a temperatura escolhida e o isolamento do cômodo.' },
  { slug: 'ar-12000', nome: 'Ar-condicionado split 12.000 BTU (inverter)', grupo: 'Ar-condicionado', watts: [700, 1200], ref: 950, dica: 'Para cômodos maiores; o inverter reduz a potência depois de atingir a temperatura.' },
];

export const GRUPOS = [...new Set(CONSUMO.map((c) => c.grupo))];
/** Tarifa de exemplo (R$/kWh com impostos) usada nos textos. A real varia por distribuidora. */
export const TARIFA_EXEMPLO = 0.9;
export const fmtW = (a: [number, number]) => (a[0] === a[1] ? `${a[0]} W` : `${a[0]} a ${a[1]} W`);
const n = (x: number, d = 2) => x.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
/** kWh por mês: watts × horas por dia × dias ÷ 1000. */
export const kwhMes = (w: number, horas: number, dias = 30) => (w * horas * dias) / 1000;
export const fmtKwh = (x: number) => `${n(x, x < 10 ? 2 : 1)} kWh`;
export const fmtReais = (x: number) => x.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

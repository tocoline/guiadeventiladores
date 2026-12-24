import dados from '../data/produtos.json';
import { VITRINES, VITRINE_POR_CATEGORIA, type Vitrine } from '../data/vitrines';

export type TipoVentilador = 'coluna' | 'mesa' | 'parede' | 'teto' | 'torre' | 'circulador' | 'climatizador' | 'mini' | 'cortina' | 'exaustor' | 'ar-portatil' | 'ar-janela' | 'ar-split';

export type ProdutoML = {
  id: string;
  cat: string;
  titulo: string;
  marca: string;
  img: string;
  link: string; // link de afiliado (meli.la)
  url: string; // página do produto no Mercado Livre
  nota: number | null;
  avaliacoes: number | null;
  preco?: number | null; // preço no dia do levantamento
  conferido?: string; // data do levantamento (AAAA-MM-DD)
  analise?: string; // página de análise no site
  modelo?: string;
  tipo?: TipoVentilador;
  diametro?: number | null; // cm (hélice ou envergadura, no teto)
  potencia?: number | null; // watts (como aparece na ficha do anúncio)
  pas?: number | null;
  velocidades?: number | null;
  controle?: boolean;
  oscilacao?: boolean;
  agua?: number | null; // litros do reservatório (climatizador)
  eficiencia?: string | null; // selo Inmetro (A, B...)
  industrial?: boolean; // linha industrial/comercial (galpão, comércio, academia)
  largura?: number | null; // cm (cortina de ar)
  luz?: boolean; // ventilador de teto com luminária ou LED
  retratil?: boolean; // pás retráteis
  btu?: number | null; // capacidade (ar-condicionado portátil ou de janela)
  inverter?: boolean;
  quenteFrio?: boolean;
  indisponivel?: boolean;
};

// Só entram produtos que já têm link de afiliado.
export const PRODUTOS: ProdutoML[] = (dados as ProdutoML[]).filter((p) => p.link && p.img && !p.indisponivel);
/** Inclui os indisponíveis (para artigos antigos que ainda citam o id). */
export const TODOS: ProdutoML[] = (dados as ProdutoML[]).filter((p) => p.link && p.img);
/** Todos os aparelhos (ventiladores, circuladores, climatizadores e minis) com link. */
export const VENTILADORES = PRODUTOS.filter((p) => p.tipo);
export const produto = (id: string) => PRODUTOS.find((p) => p.id === id);
/** Busca um produto pelo modelo (ex.: "VSP-40C"). */
export const porModelo = (m: string) => VENTILADORES.find((p) => (p.modelo ?? '').toLowerCase() === m.toLowerCase());

export const vitrine = (slug: string) => VITRINES.find((v) => v.slug === slug);

/** Produtos de uma vitrine, intercalando as categorias e ordenando por popularidade. */
export function produtosDaVitrine(v: Vitrine | string, n = 999): ProdutoML[] {
  const vt = typeof v === 'string' ? vitrine(v) : v;
  if (!vt) return [];
  const listas = vt.cats.map((c) => PRODUTOS.filter((p) => p.cat === c).sort(porPopularidade));
  const out: ProdutoML[] = [];
  for (let i = 0; out.length < n && listas.some((l) => i < l.length); i++)
    for (const l of listas) if (l[i] && out.length < n) out.push(l[i]);
  return out;
}

/** Ordena por "popularidade": avaliações ponderadas pela nota. */
export const porPopularidade = (a: ProdutoML, b: ProdutoML) => score(b) - score(a);
const score = (p: ProdutoML) => (p.avaliacoes ?? 0) * Math.pow(Math.max((p.nota ?? 4) - 3.5, 0.1), 2);

/** Produtos mais bem avaliados de toda a loja, um por categoria. */
export function maisVendidos(n = 12): ProdutoML[] {
  const visto = new Set<string>();
  return [...PRODUTOS]
    .filter((p) => (p.avaliacoes ?? 0) >= 50 && (p.nota ?? 0) >= 4.5)
    .sort(porPopularidade)
    .filter((p) => (visto.has(p.cat) ? false : (visto.add(p.cat), true)))
    .slice(0, n);
}

/** Aparelhos mais populares (todas as categorias). */
export const ventiladoresPopulares = (n = 12) => [...VENTILADORES].sort(porPopularidade).slice(0, n);

export const vitrinesDaCategoria = (categoria: string) =>
  (VITRINE_POR_CATEGORIA[categoria] ?? ['ventilador-de-coluna']).map(vitrine).filter(Boolean) as Vitrine[];

export const fmtAval = (n: number | null | undefined) => (n == null ? '' : n >= 1000 ? `${(n / 1000).toFixed(1).replace('.', ',').replace(',0', '')} mil` : String(n));
export const fmtPreco = (n: number | null | undefined) => (n == null ? '' : n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));
export const fmtNum = (n: number | null | undefined, d = 1) => (n == null ? '—' : n.toLocaleString('pt-BR', { maximumFractionDigits: d }));
export const fmtData = (iso?: string) => (iso ? new Date(iso + 'T12:00:00Z').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }) : '');
export const NOMES_TIPO: Record<string, string> = { coluna: 'Coluna', mesa: 'Mesa', parede: 'Parede', teto: 'Teto', torre: 'Torre', circulador: 'Circulador', climatizador: 'Climatizador', mini: 'Mini / portátil', cortina: 'Cortina de ar', exaustor: 'Exaustor', 'ar-portatil': 'Ar-condicionado portátil', 'ar-janela': 'Ar-condicionado de janela', 'ar-split': 'Ar-condicionado split' };
export const nomeTipo = (t?: string) => NOMES_TIPO[t ?? ''] ?? '';
/** Recursos de destaque, para chips e tabelas. */
export const recursos = (p: ProdutoML) => [p.industrial && p.tipo !== 'cortina' && p.tipo !== 'exaustor' ? 'Industrial' : '', p.controle ? 'Controle remoto' : '', p.oscilacao && p.tipo !== 'teto' ? 'Oscila' : '', p.agua ? `Reservatório ${fmtNum(p.agua)} L` : '', p.luz ? 'Luminária' : '', p.retratil ? 'Pás retráteis' : ''].filter(Boolean);
/** Tamanho em texto: diâmetro (cm) ou reservatório. */
export const tamanho = (p: ProdutoML) => (p.btu ? `${p.btu.toLocaleString('pt-BR')} BTU` : p.largura ? `${fmtNum(p.largura)} cm (largura)` : p.diametro ? `${fmtNum(p.diametro)} cm` : p.agua ? `${fmtNum(p.agua)} L` : '—');

/** Nome curto e limpo para tabelas (marca + modelo + tipo). */
export function nomeCurto(p: ProdutoML): string {
  if (!p.tipo) return p.titulo;
  const mod = p.modelo && !/^\d{6,}$/.test(p.modelo) ? ` ${p.modelo}` : '';
  return `${p.marca}${mod}`;
}

// Escolhe a vitrine mais relacionada a um texto (nome de produto, palavra-chave ou tags do artigo).
const REGRAS: [RegExp, string][] = [
  [/ar-condicionado de janela|ar condicionado de janela|ar de janela/i, 'ar-condicionado-de-janela'],
  [/ar-condicionado port|ar condicionado port|ar port[aá]til/i, 'ar-condicionado-portatil'],
  [/recarreg|bateria|camping|acampamento|falta de (luz|energia)|solar/i, 'ventilador-recarregavel'],
  [/para carro|automotivo|12 ?v\b/i, 'ventilador-para-carro'],
  [/cortina de ar/i, 'cortina-de-ar'],
  [/exaustor (de|para) banheiro|exaustor residencial|banheiro/i, 'exaustor-de-banheiro'],
  [/exaustor/i, 'exaustor'],
  [/climatizador industrial|climatizador para galp|climatizador para com/i, 'climatizador-industrial'],
  [/climatizador|umidific|evapora/i, 'climatizador'],
  [/industrial|galp[aã]o|academia|igreja|oficina|barbearia|com[eé]rcio|loja|restaurante/i, 'ventilador-industrial'],
  [/teto|lustre|pal[aá]cio|sala grande/i, 'ventilador-de-teto'],
  [/torre|sem h[eé]lice|bladeless/i, 'ventilador-de-torre'],
  [/parede|cozinha|com[eé]rcio|industrial/i, 'ventilador-de-parede'],
  [/circulador|turbo|turbão/i, 'circulador-de-ar'],
  [/mini|port[aá]til|usb|m[aã]o|recarreg/i, 'mini-ventilador'],
  [/mesa|escrit[oó]rio|escrivaninha/i, 'ventilador-de-mesa'],
  [/coluna|quarto|melhor|comparativo|arno|mondial|ventisol|brit[aâ]nia|mallory|energia|sil[eê]ncio|dormir/i, 'ventilador-de-coluna'],
];
export function vitrinePorTexto(texto: string): Vitrine | undefined {
  for (const [re, slug] of REGRAS) if (re.test(texto)) { const v = vitrine(slug); if (v && produtosDaVitrine(v).length) return v; }
  return undefined;
}

/** Produto com mais avaliações (nota ≥ 4,5) de uma vitrine. */
export function maisAvaliadoDaVitrine(v: Vitrine): ProdutoML | undefined {
  const ps = produtosDaVitrine(v);
  return [...ps].filter((p) => (p.nota ?? 0) >= 4.5).sort((a, b) => (b.avaliacoes ?? 0) - (a.avaliacoes ?? 0))[0] ?? ps[0];
}

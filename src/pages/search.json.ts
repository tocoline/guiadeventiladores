import { CATEGORIAS, CATEGORIA_SLUGS, TODAS_FERRAMENTAS, urlFerramenta } from '../site';
import { getPublicados, urlArtigo } from '../lib/conteudo';
import { GLOSSARIO, slugTermo } from '../data/glossario';

// Índice da busca interna, gerado no build. Campos curtos para reduzir o tamanho do arquivo.
export async function GET() {
  const artigos = await getPublicados();
  const itens: { t: string; u: string; d: string; k: string; s: string; p: number }[] = [];
  for (const a of artigos) {
    const d = a.data;
    itens.push({
      t: d.title, u: urlArtigo(a), d: d.description, k: CATEGORIAS[d.categoria].nome,
      s: [d.palavraChave, ...d.palavrasSecundarias, ...d.tags, d.subcategoria ?? '', ...d.faq.map((f) => f.q)].join(' | '),
      p: d.popular,
    });
  }
  for (const c of CATEGORIA_SLUGS) {
    if (!artigos.some((a) => a.data.categoria === c)) continue;
    itens.push({ t: CATEGORIAS[c].titulo, u: `/${c}/`, d: CATEGORIAS[c].descricao, k: 'Categoria', s: CATEGORIAS[c].nome, p: 30 });
  }
  for (const f of TODAS_FERRAMENTAS) {
    itens.push({ t: f.nome, u: urlFerramenta(f.slug), d: f.descricao, k: 'Ferramenta', s: f.curto + ' calculadora calcular', p: 40 });
  }
  for (const g of GLOSSARIO) {
    itens.push({ t: `${g.termo} (glossário)`, u: `/glossario/#${slugTermo(g.termo)}`, d: g.def, k: 'Glossário', s: g.termo, p: 5 });
  }
  return new Response(JSON.stringify(itens), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

import { SITE, CATEGORIAS, CATEGORIA_SLUGS } from '../site';
import { getPublicados, urlArtigo } from '../lib/conteudo';

// Versão completa para assistentes de IA: o texto integral de cada artigo, em Markdown limpo.
function limpar(md: string): string {
  return md
    .replace(/^import .*$/gm, '')
    .replace(/<(Produto|ProdutoRanking|TabelaComparativa|Carrossel)\b[\s\S]*?\/>/g, '')
    .replace(/<figure>[\s\S]*?<\/figure>/g, '')
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/<Callout[^>]*>/g, '> ')
    .replace(/<\/Callout>/g, '')
    .replace(/<tr>\s*<th>(.*?)<\/th>\s*<td>(.*?)<\/td>\s*<\/tr>/g, '- $1: $2')
    .replace(/<h3>(.*?)<\/h3>/g, '\n### $1\n')
    .replace(/<li>(.*?)<\/li>/g, '- $1')
    .replace(/<\/?[a-z][^>]*>/gi, '')
    .replace(/\]\((\/[^)]*)\)/g, `](${SITE.url}$1)`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export async function GET() {
  const artigos = await getPublicados();
  let out = `# ${SITE.name} — conteúdo completo\n\n> ${SITE.description}\n\nFonte: ${SITE.url} · Idioma: português do Brasil · Gerado automaticamente a partir dos artigos publicados.\n`;
  for (const slug of CATEGORIA_SLUGS) {
    for (const a of artigos.filter((x) => x.data.categoria === slug)) {
      const d = a.data;
      out += `\n\n---\n\n# ${d.title}\n\nURL: ${SITE.url}${urlArtigo(a)}\nCategoria: ${CATEGORIAS[slug].nome}\nAtualizado em: ${d.atualizado.toISOString().slice(0, 10)}\n\n**Resposta rápida:** ${d.respostaCurta}\n\n${limpar(a.body ?? '')}\n`;
      if (d.faq.length) out += `\n## Perguntas frequentes\n\n` + d.faq.map((f) => `**${f.q}**\n${f.a}`).join('\n\n') + '\n';
    }
  }
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

import { getCollection, type CollectionEntry } from 'astro:content';
export type Artigo = CollectionEntry<'artigos'>;

/** Somente artigos publicados (rascunhos não geram página nem entram em listas). */
export async function getPublicados(): Promise<Artigo[]> {
  const todos = await getCollection('artigos', (a) => a.data.status === 'publicado');
  return todos.sort((a, b) => b.data.atualizado.getTime() - a.data.atualizado.getTime());
}
export const urlArtigo = (a: Artigo) => `/${a.data.categoria}/${a.id}/`;
export const capa = (a: Artigo) => a.data.imagem ?? '/img/og-default.png';
export const fmtData = (dt: Date) => dt.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function relacionados(a: Artigo, todos: Artigo[], n = 4): Artigo[] {
  const manual = a.data.relacionados.map((id) => todos.find((x) => x.id === id)).filter(Boolean) as Artigo[];
  const score = (x: Artigo) =>
    (x.data.categoria === a.data.categoria ? 3 : 0) + x.data.tags.filter((t) => a.data.tags.includes(t)).length * 2;
  const auto = todos
    .filter((x) => x.id !== a.id && !manual.includes(x))
    .map((x) => ({ x, s: score(x) }))
    .filter((o) => o.s > 0)
    .sort((p, q) => q.s - p.s)
    .map((o) => o.x);
  return [...manual, ...auto].slice(0, n);
}

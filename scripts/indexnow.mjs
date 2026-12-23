// Avisa o Bing (e outros buscadores do IndexNow) sobre páginas novas ou atualizadas.
// Roda depois do build, só no CI da Cloudflare. Nunca derruba o build.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const KEY = readFileSync(new URL('./indexnow-key.txt', import.meta.url), 'utf8').trim();
const DIAS = 2; // artigos publicados ou atualizados nos últimos N dias
const raiz = new URL('..', import.meta.url).pathname;

async function main() {
  if (!process.env.WORKERS_CI && !process.env.CI && !process.env.INDEXNOW_FORCE) {
    console.log('[indexnow] fora do CI: nada enviado');
    return;
  }
  const cfg = readFileSync(join(raiz, 'astro.config.mjs'), 'utf8');
  const site = cfg.match(/site:\s*'([^']+)'/)[1].replace(/\/$/, '');
  const host = new URL(site).host;

  const dist = join(raiz, 'dist');
  const todas = readdirSync(dist)
    .filter((f) => /^sitemap-\d+\.xml$/.test(f))
    .flatMap((f) => [...readFileSync(join(dist, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

  let urls;
  const flag = join(raiz, 'scripts', 'indexnow-completo.txt');
  const hoje = new Date().toISOString().slice(0, 10);
  if (existsSync(flag) && readFileSync(flag, 'utf8').trim() === hoje) {
    urls = todas;
    console.log('[indexnow] envio completo (flag de hoje)');
  } else {
    const set = new Set();
    // páginas que ainda não estão no sitemap publicado
    try {
      const vivo = await (await fetch(`${site}/sitemap-0.xml`, { signal: AbortSignal.timeout(10000) })).text();
      const vivas = new Set([...vivo.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
      if (vivas.size) todas.filter((u) => !vivas.has(u)).forEach((u) => set.add(u));
    } catch (e) { console.log('[indexnow] sitemap publicado indisponível:', e.message); }
    // artigos publicados/atualizados recentemente
    const dir = join(raiz, 'src', 'content', 'artigos');
    const limite = Date.now() - DIAS * 86400000;
    for (const f of readdirSync(dir).filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))) {
      const s = readFileSync(join(dir, f), 'utf8');
      const cat = s.match(/^categoria:\s*["']?([\w-]+)/m)?.[1];
      const datas = [...s.matchAll(/^(?:publicado|atualizado):\s*["']?(\d{4}-\d{2}-\d{2})/gm)].map((m) => Date.parse(m[1]));
      if (cat && datas.some((d) => d >= limite)) set.add(`${site}/${cat}/${f.replace(/\.mdx?$/, '')}/`);
    }
    if (set.size) set.add(`${site}/`);
    urls = [...set].filter((u) => todas.includes(u));
  }
  if (!urls.length) { console.log('[indexnow] nada novo para enviar'); return; }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${site}/${KEY}.txt`, urlList: urls.slice(0, 10000) }),
    signal: AbortSignal.timeout(20000),
  });
  console.log(`[indexnow] ${urls.length} URL(s) enviadas: HTTP ${res.status}`);
}

main().catch((e) => console.log('[indexnow] erro (build segue):', e.message));

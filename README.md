# Guia de Ventiladores

Portal sobre ventiladores e climatizadores (guiadeventiladores.com.br), feito em Astro: site estático, rápido, com SEO e GEO (otimização para IAs) completos e foco em comparativos com links de afiliado do Mercado Livre.

## Comandos
- `npm install`: instala as dependências
- `npm run dev`: servidor local em http://localhost:4321
- `npm run build`: gera o site em `dist/`

## Publicar um artigo novo
1. Crie `src/content/artigos/<slug>.mdx` copiando o cabeçalho de um artigo existente (categoria, palavraChave, respostaCurta, resumo, faq…). Receitas podem ter o bloco `receita:` (gera ficha e JSON-LD Recipe).
2. Gere a capa: `NODE_PATH=$(npm root -g) node scripts/gerar-capas.cjs <slug>` (ou coloque uma foto em `public/img/capas/<slug>.webp`, 1200×675).
3. `npm run build` para validar e faça o push: a Cloudflare publica sozinha.
Use `status: rascunho` para não publicar ainda. A pauta está em `docs/pauta-editorial.md`.

## Estrutura
- `src/content/artigos/*.mdx`: artigos (o campo `categoria` define a URL `/categoria/arquivo/`)
- `src/data/consumo.ts`: tabela única de potência e consumo por tipo de aparelho (calculadoras, artigos, home e llms.txt usam a mesma)
- `src/data/produtos.json`: ventiladores, circuladores, climatizadores e minis do Mercado Livre (nota, avaliações, preço do dia, link `meli.la`, tipo, diâmetro, potência da ficha, pás, velocidades, controle, reservatório)
- `src/data/vitrines.ts`: categorias da loja (`/loja/<slug>/`) e quais aparecem em cada categoria de artigo
- `src/pages/comparar.astro`: comparador com filtros e comparação lado a lado
- `src/pages/calculadoras/`: consumo de energia, ventilador x climatizador x ar-condicionado, qual ventilador para o cômodo
- `src/components/`: `ProdutoRanking` (card de ranking pelo `id`), `TabelaComparativa` (tabela ordenável, por `ids` ou `filtro`), `Produto` (caixa no texto), `Carrossel`, `CardProduto`
- `src/site.ts`: nome, categorias, menu, ferramentas, data do levantamento (`levantamento`), GA4 e AdSense
- `src/pages/llms.txt.ts`, `llms-full.txt.ts` e `ventiladores.json.ts`: conteúdo e dados abertos para IAs

## Atualizar produtos e preços
1. No Chrome logado no Mercado Livre, colete nota, avaliações e preço de cada produto (`scripts/raw-ml-AAAA-MM-DD.txt`).
2. Gere os links no Gerador de links da Central de Afiliados (etiqueta **duckcwb**) e salve em `scripts/links1.txt` / `links2.txt` na mesma ordem.
3. Rode `python3 scripts/montar-produtos.py` (dentro de `scripts/`) e atualize `levantamento` em `src/site.ts`.
4. Nos artigos, os produtos são referenciados pelo `id` (`v0`, `v1`…): confira se os ids continuam apontando para o mesmo produto.

## SEO e GEO incluídos
Canonical, Open Graph, JSON-LD (Organization, WebSite, Article, BreadcrumbList, FAQPage, Recipe, ItemList, WebApplication, CollectionPage, DefinedTermSet),
sitemap, robots.txt liberando buscadores e IAs, llms.txt, llms-full.txt, dados abertos em /ventiladores.json, resposta rápida e resumo no topo de cada artigo,
data de atualização e data do levantamento de preços visíveis, páginas institucionais (sobre, política editorial, como produzimos, privacidade, afiliados, contato).

## Deploy (Cloudflare Workers com assets estáticos)
Build: `npm run build` · Deploy: `npx wrangler deploy` (configuração em `wrangler.jsonc`). Conectado ao GitHub: cada push na `main` publica.


## Produtos industriais e comerciais
O bruto `scripts/raw-ml-lote3.txt` tem duas colunas extras (`industrial`, `largura`). `montar-produtos.py` lê os dois brutos e os três arquivos de links na mesma ordem. Produtos com `industrial: true` ficam em categorias próprias (`industrial-parede`, `industrial-coluna`, `industrial-chao`, `climatizador-industrial`), e as tabelas residenciais filtram `!p.industrial`.

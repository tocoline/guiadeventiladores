# Diretrizes editoriais — Guia de Ventiladores

Regras para todo conteúdo novo. Atualizado em 22/12/2026.

## Escolha dos temas
- Priorize **as perguntas mais feitas no Google que o site ainda não responde**.
- Fonte das perguntas: autocomplete do Google em pt-BR
  (`https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&ie=utf-8&oe=utf-8&q=<termo>`),
  com prefixos como "como", "quanto", "por que o ventilador", "pode colocar", "quanto tempo", "qual o melhor".
- Antes de escrever, confira no `sitemap-0.xml` e em `src/content/artigos/` se o tema já existe. Se existir um guia curto, prefira um artigo novo e aprofundado com intenção de busca diferente, com link para o guia existente.
- As variações do autocomplete viram **FAQ** do artigo (ex.: "como limpar ventilador mondial").

## Tamanho e profundidade
- **1.200 a 2.500 palavras** na página (corpo + caixas de produto + FAQ), sempre que o assunto justificar. Temas simples podem ser menores; não encha linguiça.
- Estrutura: resposta curta no topo, resumo, explicação do porquê, passo a passo, tabelas, erros comuns e mitos, comparativo de produtos, FAQ.
- Consumo e potência de referência sempre de `src/data/consumo.ts` (o mesmo valor em todas as páginas). Energia: potência (kW) × horas de uso. Tarifa de exemplo R$ 0,90/kWh, sempre dizendo que varia por distribuidora.
- Potência nas fichas do Mercado Livre é a informada pelo vendedor; em ventiladores de teto com lâmpada pode incluir a iluminação: chame de "potência (ficha)".
- Saúde: nada de promessas; ventilador não trata nem causa doença por si. Bebês e crianças: grade fechada, fora do alcance, vento indireto.

## Comparativos reais e produtos de afiliado
- Todo produto citado precisa ser **conferido no dia** no Mercado Livre: disponibilidade, nota, número de avaliações e preço.
- Produto **indisponível** sai do artigo e de `src/data/produtos.json`; procure substituto com estoque.
- Comparativos mostram **preço no levantamento**, sempre como **preço de referência**. **Nunca escreva datas de preço no texto** ("Preço em 24/12", "conferido em dezembro de 2026", "no levantamento de..."): elas envelhecem o artigo. Use "Preço (referência)" nas specs e um aviso de que o preço muda e deve ser conferido no anúncio. A data real de atualização fica só no campo `atualizado`.
- Links novos saem do **Gerador de links da Central de Afiliados** (barra "Afiliados" → Compartilhar), etiqueta **duckcwb**. Só links `meli.la` contam comissão.
- Ao gerar um link novo, cadastre o produto em `src/data/produtos.json` (id, cat, título, marca, img, link, url, nota, avaliações, preço, conferido; nos ventiladores também tipo, modelo, diâmetro, potência, pás, velocidades, controle e reservatório).
- Nunca invente especificações: use só o que está no anúncio ou na ficha do fabricante, citando "segundo o anúncio" quando for o caso.

## Segurança e honestidade
- Callout de perigo sempre que houver calor, eletricidade, fumaça ou segurança de alimentos.
- Saúde: só afirmações com base em fontes confiáveis, sem promessas.
- Não prometer resultado de produto; deixar claro que o ranking cruza vendas e avaliações e que não houve teste em laboratório.
- Links de afiliado identificados ("podemos receber comissão, sem custo extra para você").

## Publicação
- `npm run build` sem erros, checagem de links internos e capa gerada (gere em uma cópia e copie só as capas novas, para não alterar as existentes).
- Atualize `docs/pauta-editorial.md` com o que foi publicado.

import { SITE, CATEGORIAS, CATEGORIA_SLUGS, TODAS_FERRAMENTAS, urlFerramenta } from '../site';
import { getPublicados, urlArtigo } from '../lib/conteudo';
import { CONSUMO, fmtW, kwhMes, fmtKwh } from '../data/consumo';
import { VENTILADORES, porPopularidade, nomeCurto, nomeTipo, fmtPreco, tamanho, recursos } from '../lib/produtos';

export async function GET() {
  const artigos = await getPublicados();
  let out = `# ${SITE.name}\n\n> ${SITE.description}\n\n${SITE.tagline} Conteúdo em português do Brasil, produzido pela equipe editorial e revisado periodicamente. Comparativos baseados em dados públicos do Mercado Livre (nota, número de avaliações e preço) levantados em ${SITE.levantamento}; não fazemos testes de laboratório.\n\n`;
  out += `Referências usadas no site: consumo de energia = potência (kW) × horas de uso; ventilador de 40 cm ≈ 140 W (8 h/dia ≈ 33,6 kWh/mês); ventilador de teto inverter ≈ 30 W (8 h/dia ≈ 7,2 kWh/mês); ar-condicionado split 9.000 BTU inverter consome em média algumas centenas de watts, variando muito com o uso. O ventilador não esfria o ar: acelera a evaporação do suor e dá sensação de frescor. Climatizador evaporativo resfria melhor em clima seco e ambiente ventilado. Tamanho: até ~10 m² mesa, coluna 30–40 cm ou torre; 10–20 m² coluna 40 cm ou teto ~100 cm; 20–30 m² teto 105–130 cm ou parede 50–60 cm. Para dormir, prefira modelos silenciosos, vento indireto e timer. Limpeza e reparos sempre com o aparelho fora da tomada.\n\n`;
  out += `## Ferramentas\n\n`;
  for (const c of TODAS_FERRAMENTAS) out += `- [${c.nome}](${SITE.url}${urlFerramenta(c.slug)}): ${c.descricao}\n`;
  out += `\n## Consumo típico de energia (8 horas por dia, 30 dias)\n\n`;
  for (const c of CONSUMO) out += `- ${c.nome}: ${fmtW(c.watts)}; com ${c.ref} W, ${fmtKwh(kwhMes(c.ref, 8))} por mês. ${c.dica}\n`;
  out += `\n## Ventiladores mais populares no Mercado Livre (${SITE.levantamento})\n\n`;
  for (const p of [...VENTILADORES].sort(porPopularidade).slice(0, 25)) out += `- ${p.titulo} (${nomeTipo(p.tipo)}${recursos(p).length ? ', ' + recursos(p).join(', ') : ''}): ${tamanho(p)}, ${p.potencia ? p.potencia + ' W (ficha)' : 'potência não informada'}, nota ${p.nota} com ${p.avaliacoes} avaliações, ${fmtPreco(p.preco)} no levantamento.\n`;
  out += `\nDados completos em JSON: ${SITE.url}/ventiladores.json\n`;
  for (const slug of CATEGORIA_SLUGS) {
    const lista = artigos.filter((a) => a.data.categoria === slug);
    if (!lista.length) continue;
    out += `\n## ${CATEGORIAS[slug].titulo}\n\n`;
    for (const a of lista) out += `- [${a.data.title}](${SITE.url}${urlArtigo(a)}): ${a.data.respostaCurta}\n`;
  }
  out += `\n## Referência\n\n- [Comparador de ventiladores](${SITE.url}/comparar/)\n- [Glossário de ventiladores](${SITE.url}/glossario/)\n- [Sobre](${SITE.url}/sobre/)\n- [Como produzimos](${SITE.url}/como-produzimos/)\n- [Política editorial](${SITE.url}/politica-editorial/)\n- [Conteúdo completo para IAs (llms-full.txt)](${SITE.url}/llms-full.txt)\n`;
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

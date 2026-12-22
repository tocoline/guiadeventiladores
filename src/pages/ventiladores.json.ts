import { SITE } from '../site';
import { VENTILADORES, porPopularidade, nomeTipo, recursos } from '../lib/produtos';

// Dados abertos do comparador, para buscadores e assistentes de IA.
export async function GET() {
  const dados = {
    fonte: SITE.name,
    url: `${SITE.url}/comparar/`,
    levantamento: SITE.levantamento,
    metodologia: 'Nota, número de avaliações e preço coletados no Mercado Livre na data do levantamento; especificações conforme ficha do anúncio (a potência é a informada pelo vendedor e, em ventiladores de teto com lâmpada, pode incluir a iluminação). Ordem por popularidade (avaliações ponderadas pela nota). Sem testes de laboratório.',
    ventiladores: [...VENTILADORES].sort(porPopularidade).map((p, i) => ({
      posicao: i + 1, marca: p.marca, modelo: p.modelo, titulo: p.titulo, tipo: nomeTipo(p.tipo),
      diametro_cm: p.diametro ?? null, potencia_w_ficha: p.potencia ?? null, pas: p.pas ?? null, velocidades: p.velocidades ?? null,
      controle_remoto: !!p.controle, reservatorio_litros: p.agua ?? null, recursos: recursos(p),
      eficiencia_inmetro: p.eficiencia ?? null, nota: p.nota, avaliacoes: p.avaliacoes, preco_brl: p.preco,
      pagina_mercado_livre: p.url,
    })),
  };
  return new Response(JSON.stringify(dados, null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

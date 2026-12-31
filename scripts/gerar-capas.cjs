/**
 * Gera as capas ilustradas dos artigos (1200x675 WebP), a imagem padrão de compartilhamento (og-default.png, 1200x630)
 * e o logo (logo.png, 512x512).
 * Uso: NODE_PATH=$(npm root -g) node scripts/gerar-capas.cjs [slug ...]   (precisa de playwright e python3 com Pillow)
 * Sem argumentos, gera todas. Com slugs, só as indicadas. Substitua por fotos reais em public/img/capas/<slug>.webp quando tiver.
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public/img/capas');
fs.mkdirSync(OUT, { recursive: true });

const NOMES = {
  comparativos: 'Comparativo', 'marcas-e-modelos': 'Marcas e modelos', 'tipos-de-ventilador': 'Tipos de ventilador', climatizadores: 'Climatizadores',
  energia: 'Consumo de energia', limpeza: 'Limpeza', problemas: 'Problemas e soluções', saude: 'Saúde e sono', dicas: 'Dicas', 'industrial-e-comercial': 'Industrial e comercial',
};
const COR = {
  comparativos: '#FACC15', 'marcas-e-modelos': '#7DD3FC', 'tipos-de-ventilador': '#5EEAD4', climatizadores: '#93C5FD', energia: '#FDE047',
  limpeza: '#A5F3FC', problemas: '#FCA5A5', saude: '#C4B5FD', dicas: '#FDE68A', 'industrial-e-comercial': '#FDBA74',
};
const PA = 'M0 -12 C -30 -60 -10 -150 50 -150 C 95 -150 90 -90 40 -40 Z';
const helice = (r = 1, cor = '#2DD4BF') => `<g transform="scale(${r})" fill="${cor}"><path d="${PA}"/><path d="${PA}" transform="rotate(120)"/><path d="${PA}" transform="rotate(240)"/></g>`;
const grade = (r) => `<g fill="none" stroke="#E6F2F0" stroke-width="5"><circle r="${r}"/><circle r="${r * 0.72}" opacity=".5"/><circle r="${r * 0.45}" opacity=".4"/>${Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="0" x2="${(r * Math.cos(i * Math.PI / 8)).toFixed(1)}" y2="${(r * Math.sin(i * Math.PI / 8)).toFixed(1)}" opacity=".35"/>`).join('')}</g>`;
const cabeca = (r) => `<circle r="${r}" fill="#0E3B38" opacity=".6"/>${helice(r / 215)}<circle r="${r * 0.18}" fill="#E9F4F2"/><circle r="${r * 0.065}" fill="#0E8C83"/>${grade(r)}`;
// Ventilador de coluna (x = centro, base no chão y=808)
const coluna = (x, s = 1, r = 200) => `<g transform="translate(${x} 0)"><ellipse cx="0" cy="812" rx="${150 * s}" ry="20" fill="#000" opacity=".35"/><ellipse cx="0" cy="796" rx="${135 * s}" ry="24" fill="url(#corpo)"/><rect x="-11" y="${400 + r * 0.6}" width="22" height="${396 - r * 0.6}" rx="9" fill="url(#corpo)"/><rect x="-42" y="${360 + r * 0.55}" width="84" height="64" rx="20" fill="#D8E6E4"/><g transform="translate(0 360)">${cabeca(r)}</g></g>`;
const mesa = (x, y = 430, r = 170) => `<g transform="translate(${x} 0)"><ellipse cx="0" cy="812" rx="140" ry="18" fill="#000" opacity=".35"/><path d="M-120 800 Q0 760 120 800 Z" fill="url(#corpo)"/><rect x="-14" y="${y + r * 0.7}" width="28" height="${790 - y - r * 0.7}" rx="10" fill="url(#corpo)"/><g transform="translate(0 ${y})">${cabeca(r)}</g></g>`;
const parede = (x, y = 330, r = 190) => `<g><rect x="${x - 40}" y="80" width="80" height="60" rx="10" fill="#D8E6E4"/><rect x="${x - 10}" y="130" width="20" height="${y - 150}" fill="url(#corpo)"/><g transform="translate(${x} ${y})">${cabeca(r)}</g></g>`;
const teto = (x, y = 260, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-10" y="-260" width="20" height="200" fill="url(#corpo)"/><ellipse cx="0" cy="-40" rx="60" ry="40" fill="#D8E6E4"/><g fill="#2DD4BF"><path d="M-40 -30 L-420 -10 Q-430 10 -400 20 L-40 0 Z"/><path d="M40 -30 L420 -10 Q430 10 400 20 L40 0 Z"/><path d="M-12 -10 L-60 50 Q-40 70 -10 55 L10 0 Z" opacity=".75"/></g><ellipse cx="0" cy="10" rx="70" ry="28" fill="#FDE68A" opacity=".9"/></g>`;
const torre = (x) => `<g transform="translate(${x} 0)"><ellipse cx="0" cy="812" rx="110" ry="18" fill="#000" opacity=".35"/><rect x="-90" y="770" width="180" height="34" rx="14" fill="url(#corpo)"/><rect x="-62" y="200" width="124" height="580" rx="56" fill="url(#corpo)"/><rect x="-34" y="270" width="68" height="420" rx="30" fill="#0E3B38"/>${Array.from({ length: 12 }, (_, i) => `<rect x="-30" y="${285 + i * 34}" width="60" height="10" rx="5" fill="#2DD4BF" opacity=".7"/>`).join('')}<circle cx="0" cy="235" r="12" fill="#2DD4BF"/></g>`;
const climatizador = (x) => `<g transform="translate(${x} 0)"><ellipse cx="0" cy="812" rx="170" ry="18" fill="#000" opacity=".35"/><rect x="-150" y="330" width="300" height="470" rx="40" fill="url(#corpo)"/><rect x="-115" y="380" width="230" height="170" rx="18" fill="#0E3B38"/>${Array.from({ length: 6 }, (_, i) => `<rect x="-100" y="${395 + i * 26}" width="200" height="10" rx="5" fill="#2DD4BF" opacity=".8"/>`).join('')}<rect x="-115" y="600" width="230" height="150" rx="18" fill="#BFE9FF" opacity=".55"/><path d="M-115 690 Q0 660 115 690 L115 732 Q115 750 97 750 L-97 750 Q-115 750 -115 732 Z" fill="#38BDF8" opacity=".8"/></g>`;
const mini = (x) => `<g transform="translate(${x} 0)"><rect x="-26" y="560" width="52" height="230" rx="22" fill="url(#corpo)"/><g transform="translate(0 470)">${cabeca(120)}</g></g>`;
const ventos = (x, y) => `<g fill="none" stroke="#BFF5EC" stroke-width="10" stroke-linecap="round" opacity=".7">${[0, 1, 2].map((i) => `<path d="M${x} ${y + i * 70} q -90 -25 -180 0 t -180 0"/>`).join('')}</g>`;
const relogio = (x, y) => `<g transform="translate(${x} ${y})"><circle r="95" fill="#F0FBF9"/><circle r="95" fill="none" stroke="#2DD4BF" stroke-width="14"/><path d="M0 0 V-58 M0 0 L42 24" stroke="#0A2B2E" stroke-width="12" stroke-linecap="round"/><circle r="10" fill="#0A2B2E"/></g>`;
const placa = (x, y, ok) => `<g transform="translate(${x} ${y})"><circle r="70" fill="${ok ? '#22C55E' : '#EF4444'}"/>${ok ? '<path d="M-30 0 l20 22 l42 -46" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' : '<path d="M-26 -26 l52 52 M26 -26 l-52 52" stroke="#fff" stroke-width="16" stroke-linecap="round"/>'}</g>`;
const raio = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20 -120 L-60 20 H0 L-20 120 L60 -20 H0 Z" fill="#FACC15" stroke="#FFF7ED" stroke-width="8" stroke-linejoin="round"/></g>`;
const trofeu = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-70 -110 H70 V-50 Q70 10 0 20 Q-70 10 -70 -50 Z" fill="#FACC15"/><path d="M-70 -90 q-50 0 -40 40 q10 30 40 30 M70 -90 q50 0 40 40 q-10 30 -40 30" stroke="#FACC15" stroke-width="12" fill="none"/><rect x="-14" y="20" width="28" height="40" fill="#FACC15"/><rect x="-60" y="58" width="120" height="26" rx="8" fill="#B45309"/></g>`;
const esponja = (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect width="190" height="80" rx="16" fill="#FACC15"/><rect y="56" width="190" height="34" rx="12" fill="#22C55E"/></g>${[[x - 30, y - 50, 26], [x + 40, y - 90, 18], [x + 150, y - 60, 30]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#E0F2FE" opacity=".85" stroke="#fff" stroke-width="3"/>`).join('')}`;
const lua = (x, y) => `<g transform="translate(${x} ${y})"><path d="M30 -80 A90 90 0 1 0 60 60 A70 70 0 1 1 30 -80 Z" fill="#FDE68A"/><circle cx="-90" cy="-60" r="6" fill="#fff"/><circle cx="-130" cy="10" r="4" fill="#fff"/></g>`;
const gelo = (x, y) => `<g transform="translate(${x} ${y})">${[[0, 0], [60, 20], [25, -55]].map(([a, b]) => `<rect x="${a - 32}" y="${b - 32}" width="64" height="64" rx="12" fill="#BFE9FF" opacity=".85" stroke="#fff" stroke-width="4"/>`).join('')}</g>`;
const som = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="#FACC15" stroke-width="14" stroke-linecap="round"><path d="M-40 -50 q30 50 0 100"/><path d="M0 -80 q50 80 0 160"/><path d="M40 -110 q70 110 0 220"/></g>`;
const setas = (x, y) => `<g transform="translate(${x} ${y})" fill="none" stroke="#FACC15" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"><path d="M-90 0 H90 M-60 -30 L-90 0 L-60 30 M60 -30 L90 0 L60 30"/></g>`;
const gota = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -110 C 40 -50 70 -10 70 30 A70 70 0 0 1 -70 30 C -70 -10 -40 -50 0 -110 Z" fill="#38BDF8" stroke="#E0F2FE" stroke-width="6"/><path d="M-30 20 q0 30 25 40" stroke="#E0F2FE" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
const termometro = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-26" y="-130" width="52" height="190" rx="26" fill="#F0FBF9"/><circle cy="80" r="48" fill="#EF4444"/><rect x="-12" y="-80" width="24" height="150" rx="12" fill="#EF4444"/></g>`;
const sol = (x, y) => `<g transform="translate(${x} ${y})"><circle r="60" fill="#FACC15"/>${Array.from({ length: 8 }, (_, i) => `<rect x="-8" y="-110" width="16" height="34" rx="8" fill="#FACC15" transform="rotate(${i * 45})"/>`).join('')}</g>`;
const exaustor = (x, y, r = 170) => `<g transform="translate(${x} ${y})"><rect x="${-r - 40}" y="${-r - 40}" width="${2 * r + 80}" height="${2 * r + 80}" rx="24" fill="url(#corpo)"/><circle r="${r}" fill="#0E3B38"/>${helice(r / 170)}<circle r="${r * 0.16}" fill="#E9F4F2"/>${grade(r)}</g>`;
const porta = (x) => `<g transform="translate(${x} 0)"><rect x="-190" y="300" width="380" height="508" fill="#0E3B38" stroke="#D8E6E4" stroke-width="14"/><rect x="-215" y="230" width="430" height="60" rx="16" fill="url(#corpo)"/><g stroke="#BFF5EC" stroke-width="10" stroke-linecap="round" opacity=".8">${[-150, -75, 0, 75, 150].map((d) => `<path d="M${d} 310 v380 M${d - 18} 670 l18 22 l18 -22" fill="none"/>`).join('')}</g></g>`;
const galpao = (x) => `<g transform="translate(${x} 0)"><path d="M-330 420 L0 230 L330 420 V808 H-330 Z" fill="#0E3B38" stroke="#D8E6E4" stroke-width="12" stroke-linejoin="round"/><rect x="-90" y="600" width="180" height="208" fill="#123532" stroke="#D8E6E4" stroke-width="8"/></g>`;
const loja = (x) => `<g transform="translate(${x} 0)"><rect x="-300" y="300" width="600" height="508" fill="#0E3B38" stroke="#D8E6E4" stroke-width="12"/><path d="M-320 300 h640 l-40 -80 h-560 Z" fill="#FDBA74"/>${[-240, -120, 0, 120, 240].map((d) => `<path d="M${d - 60} 300 q60 50 120 0" fill="#FB923C"/>`).join('')}<rect x="-80" y="560" width="160" height="248" fill="#123532" stroke="#D8E6E4" stroke-width="8"/></g>`;
const controle = (x, y) => `<g transform="translate(${x} ${y}) rotate(-12)"><rect x="-55" y="-120" width="110" height="240" rx="28" fill="#F0FBF9"/><circle cy="-70" r="18" fill="#EF4444"/>${[-15, 30, 75].map((d) => `<rect x="-30" y="${d}" width="22" height="22" rx="6" fill="#0E8C83"/><rect x="8" y="${d}" width="22" height="22" rx="6" fill="#0E8C83"/>`).join('')}</g>`;
const escada = (x) => `<g transform="translate(${x} 0)" stroke="#D8E6E4" stroke-width="14" stroke-linecap="round"><path d="M-90 808 L-20 420 M90 808 L20 420"/>${[0, 1, 2, 3].map((i) => `<path d="M${-80 + i * 17} ${750 - i * 95} H${80 - i * 17}"/>`).join('')}</g>`;
const luzTeto = (x, y) => `<ellipse cx="${x}" cy="${y + 160}" rx="260" ry="70" fill="#FDE68A" opacity=".18"/>`;

const arJanela = (x, y = 430, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-260" y="-230" width="520" height="460" rx="12" fill="#0E3B38" opacity=".55"/><rect x="-190" y="-120" width="380" height="240" rx="22" fill="url(#corpo)"/><rect x="-160" y="-90" width="190" height="180" rx="12" fill="#0E3B38"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="-150" y="${-78 + i * 24}" width="170" height="8" rx="4" fill="#7DD3FC"/>`).join('')}<circle cx="110" cy="-40" r="26" fill="#0E3B38"/><circle cx="110" cy="40" r="26" fill="#0E3B38"/></g>`;
const arPortatil = (x, e = 1) => `<g transform="translate(${x} 0)"><g transform="translate(0 812) scale(${e}) translate(0 -812)"><ellipse cx="0" cy="812" rx="170" ry="18" fill="#000" opacity=".35"/><rect x="-150" y="280" width="300" height="520" rx="36" fill="url(#corpo)"/><rect x="-110" y="320" width="220" height="70" rx="14" fill="#0E3B38"/>${[0, 1, 2, 3].map((i) => `<rect x="-100" y="${335 + i * 14}" width="200" height="6" rx="3" fill="#7DD3FC"/>`).join('')}<path d="M150 600 C 260 600 260 420 360 400" stroke="#D8E6E4" stroke-width="40" fill="none" stroke-linecap="round"/></g></g>`;
const splitAC = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-300" y="-90" width="600" height="180" rx="40" fill="url(#corpo)"/><rect x="-250" y="40" width="500" height="14" rx="7" fill="#94A3B8"/><circle cx="230" cy="-40" r="10" fill="#2DD4BF"/></g><g fill="none" stroke="#BFF5EC" stroke-width="10" stroke-linecap="round" opacity=".7">${[0,1,2].map(i=>`<path d="M${x-200+i*140} ${y+120*e} q-20 50 0 100"/>`).join('')}</g>`;
const condensadora = (x, y = 600, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})"><rect x="-170" y="-130" width="340" height="260" rx="20" fill="#CBD5E1"/><circle cx="-40" cy="0" r="95" fill="#0E3B38"/>${'<path d="M-40 -80 V80 M-120 0 H40 M-96 -56 L16 56 M16 -56 L-96 56" stroke="#64748B" stroke-width="8"/>'}<rect x="80" y="-90" width="60" height="180" rx="8" fill="#94A3B8"/></g>`;
const selo = (x, y, txt, cor = '#FACC15') => `<g transform="translate(${x} ${y})"><rect x="-130" y="-46" width="260" height="92" rx="46" fill="${cor}"/><text y="16" text-anchor="middle" font-family="Inter,Arial" font-size="44" font-weight="900" fill="#0E1620">${txt}</text></g>`;
const etiqueta = (x, y) => `<g transform="translate(${x} ${y}) rotate(18)"><path d="M-90 -64 H60 L114 0 L60 64 H-90 Z" fill="#22C55E"/><circle cx="-56" r="14" fill="#0E3B38"/><text x="20" y="20" text-anchor="middle" font-family="Inter,Arial" font-size="56" font-weight="900" fill="#fff">R$</text></g>`;
function arte(slug, cat) {
  const s = slug;
  if (s === 'ventilador-para-caminhao') return `<g transform="translate(1180 520)"><rect x="-300" y="-220" width="380" height="330" rx="30" fill="#2DD4BF"/><rect x="-260" y="-180" width="200" height="130" rx="16" fill="#BFF5EC" opacity=".85"/><rect x="80" y="-60" width="260" height="170" rx="12" fill="#D8E6E4"/><rect x="-320" y="100" width="680" height="40" rx="10" fill="#0E3B38"/><circle cx="-170" cy="160" r="70" fill="#0A2B2E" stroke="#D8E6E4" stroke-width="16"/><circle cx="220" cy="160" r="70" fill="#0A2B2E" stroke="#D8E6E4" stroke-width="16"/><text x="210" y="45" font-family="Inter, sans-serif" font-weight="800" font-size="72" fill="#0E3B38" text-anchor="middle">24V</text></g>` + ventos(860, 560);
  if (s === 'melhor-marca-de-ventilador') return mesa(960, 520, 120) + coluna(1220, 0.85, 150) + teto(1420, 220, 0.55) + trofeu(1470, 640);
  if (s === 'melhor-ventilador-de-coluna-com-controle-remoto') return coluna(1080) + controle(1430, 560);
  if (s === 'ventilador-turbo-vale-a-pena') return mesa(1120, 420, 230) + ventos(860, 560) + raio(1470, 640, 0.7);
  if (s === 'ventilador-de-teto-para-quarto') return teto(1120, 280, 0.9) + lua(1440, 560) + controle(1300, 640);
  if (s === 'ventilador-de-teto-para-sala') return luzTeto(1150, 300) + teto(1150, 300, 1.05);
  if (s === 'quanto-tempo-o-ventilador-pode-ficar-ligado') return coluna(1060) + lua(1430, 230) + termometro(1430, 600);
  if (s === 'ventilador-para-cachorro') return mesa(1000, 520, 150) + `<g transform="translate(1380 640)"><ellipse cx="0" cy="40" rx="150" ry="70" fill="#E8C39E"/><circle cx="120" cy="-30" r="70" fill="#E8C39E"/><ellipse cx="160" cy="-90" rx="22" ry="45" fill="#B7895F" transform="rotate(25 160 -90)"/><ellipse cx="80" cy="-90" rx="22" ry="45" fill="#B7895F" transform="rotate(-25 80 -90)"/><circle cx="145" cy="-35" r="8" fill="#0A2B2E"/><circle cx="180" cy="-15" r="10" fill="#0A2B2E"/><path d="M-150 40 q-60 -40 -40 -90" stroke="#E8C39E" stroke-width="22" fill="none" stroke-linecap="round"/></g>`;
  if (s === 'ventilador-de-coluna-ou-de-mesa') return coluna(1020, 0.95, 180) + mesa(1380, 520, 140);
  if (s === 'ventilador-para-escritorio') return `<g transform="translate(1260 600)"><rect x="-330" y="0" width="660" height="30" rx="8" fill="#D8E6E4"/><rect x="-300" y="30" width="24" height="200" fill="#9DB5B1"/><rect x="276" y="30" width="24" height="200" fill="#9DB5B1"/><rect x="-60" y="-230" width="300" height="190" rx="14" fill="#0E3B38" stroke="#D8E6E4" stroke-width="12"/><rect x="70" y="-40" width="40" height="40" fill="#D8E6E4"/></g>` + mesa(860, 520, 110);
  if (s === 'ventilador-de-teto-silencioso') return teto(1120, 300, 0.95) + lua(1440, 560);
  if (s === 'ventilador-de-teto-gasta-muita-energia') return teto(1120, 300, 0.95) + raio(1440, 620, 0.85);
  if (s === 'qual-ventilador-gasta-menos-energia') return torre(980) + mesa(1300, 520, 120) + raio(1470, 220, 0.7);
  if (s === 'ventilador-mondial-ou-britania') return coluna(1000, 0.9, 170) + coluna(1380, 0.9, 170);
  if (s === 'melhor-marca-de-climatizador') return climatizador(1000) + climatizador(1340) + trofeu(1470, 200);
  if (s === 'ventilador-de-teto-arno-e-bom') return luzTeto(1120, 300) + teto(1120, 300, 0.95) + placa(1450, 640, true);
  if (s === 'melhor-ar-condicionado-12000-btus') return splitAC(1130, 220) + condensadora(1060, 640, 0.75) + selo(1400, 620, '12.000') + trofeu(1480, 420);
  if (s === 'melhor-ar-condicionado-9000-btus') return splitAC(1130, 220) + `<g transform="translate(1110 700)"><rect x="-260" y="-40" width="520" height="110" rx="20" fill="#1E5B57"/><rect x="-250" y="-90" width="160" height="70" rx="24" fill="#D8E6E4"/></g>` + selo(1420, 470, '9.000') + lua(1480, 640);
  if (s === 'ar-condicionado-barato-e-bom') return splitAC(1130, 220) + condensadora(1060, 640, 0.75) + etiqueta(1420, 600);
  if (['ar-condicionado-samsung-ou-lg', 'ar-condicionado-lg-ou-midea', 'ar-condicionado-gree-ou-lg', 'ar-condicionado-elgin-ou-midea'].includes(s)) return splitAC(1130, 170, 0.8) + splitAC(1130, 560, 0.8) + `<g transform="translate(1190 480)"><circle r="62" fill="#FACC15"/><text y="20" text-anchor="middle" font-family="Inter,Arial" font-size="54" font-weight="900" fill="#0E1620">ou</text></g>`;
  if (['ar-condicionado-midea-e-bom', 'ar-condicionado-tcl-e-bom', 'ar-condicionado-agratto-e-bom', 'ar-condicionado-philco-e-bom', 'ar-condicionado-elgin-e-bom', 'ar-condicionado-gree-e-bom', 'ar-condicionado-samsung-e-bom'].includes(s)) return splitAC(1130, 220) + condensadora(1060, 640, 0.75) + placa(1450, 600, true);
  if (s === 'ar-condicionado-lg-dual-inverter-vale-a-pena') return splitAC(1130, 220) + `<g transform="translate(1180 620)"><circle cx="-90" r="110" fill="#0E3B38" stroke="#2DD4BF" stroke-width="12"/><circle cx="90" r="110" fill="#0E3B38" stroke="#2DD4BF" stroke-width="12"/>${[-90,90].map(c=>`<g transform="translate(${c} 0)">${helice(0.28)}</g>`).join('')}</g>` + placa(1490, 470, true);
  if (s === 'melhor-marca-de-ar-condicionado') return splitAC(1020, 170, 0.62) + splitAC(1180, 400, 0.62) + splitAC(1020, 630, 0.62) + trofeu(1460, 560);
  if (s === 'climatizador-barato-e-bom') return climatizador(1050) + etiqueta(1420, 300);
  if (s === 'ventilador-com-umidificador-vale-a-pena') return mini(1050) + `<g fill="#E0F2FE" opacity=".8">${[[1050,480,18],[1010,440,12],[1090,430,14],[1050,400,10]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}</g>` + climatizador(1380) + gota(1500, 200, 0.7);
  if (s === 'ar-condicionado-portatil-quente-e-frio') return arPortatil(1040) + sol(1450, 220) + gelo(1450, 620);
  if (s === 'exaustor-para-churrasqueira') return exaustor(1100, 430, 160) + setas(1100, 150);
  if (s === 'ventilador-faz-mal-para-rinite') return torre(1060) + gota(1420, 300, 0.8) + lua(1430, 620);
  if (s === 'ventilador-queimou-o-que-fazer') return coluna(1080) + raio(1420, 260, 0.8) + placa(1430, 620, false);
  if (s === 'ventilador-que-gela') return coluna(1000, 0.9, 170) + gelo(1420, 240) + gota(1420, 600, 0.8);
  if (s === 'quantos-btus-preciso') return arJanela(1100, 360, 0.9) + termometro(1450, 640);
  if (s === 'ar-condicionado-de-janela-vale-a-pena') return arJanela(1120, 420) + gelo(1450, 180);
  if (s === 'ar-condicionado-portatil-ou-de-janela') return arPortatil(960, 0.85) + arJanela(1390, 360, 0.6);
  if (s === 'melhor-ar-condicionado-portatil') return arPortatil(1080) + trofeu(1460, 640);
  if (s === 'temperatura-ideal-do-ar-condicionado') return controle(1080, 460) + termometro(1400, 420);
  if (s === 'ventilador-com-ar-condicionado') return teto(1020, 280, 0.75) + arJanela(1400, 560, 0.55);
  if (s === 'climatizador-ou-ar-condicionado') return climatizador(980) + arJanela(1400, 360, 0.55);
  if (s === 'climatizador-com-gelo-funciona') return climatizador(1080) + gelo(1430, 240);
  if (s === 'climatizador-nao-gela') return climatizador(1080) + placa(1430, 600, false);
  if (s === 'como-dormir-no-calor') return coluna(1060) + lua(1420, 230) + termometro(1430, 600);
  if (s === 'melhor-ventilador-industrial') return parede(1000, 330, 190) + coluna(1420, 0.85, 150) + trofeu(1180, 660);
  if (s === 'melhor-ventilador-industrial-de-parede') return parede(1120, 340, 230) + trofeu(1450, 620);
  if (s === 'melhor-ventilador-industrial-de-coluna') return coluna(1120, 1.1, 230) + trofeu(1450, 240);
  if (s === 'ventilador-para-galpao') return galpao(1140) + `<g transform="translate(1140 470)">${cabeca(110)}</g>` + ventos(800, 640);
  if (s === 'ventilador-industrial-gasta-muita-energia') return parede(1080, 340, 220) + raio(1430, 600, 0.9);
  if (s === 'melhor-climatizador-industrial') return climatizador(1050) + climatizador(1360) + trofeu(1470, 200);
  if (s === 'ventilador-industrial-com-agua') return parede(1080, 340, 210) + gota(1420, 600, 0.9);
  if (s === 'cortina-de-ar-para-que-serve') return porta(1140);
  if (s === 'melhor-exaustor-industrial') return exaustor(1100, 430) + setas(1100, 160) + trofeu(1460, 640);
  if (s === 'ventilador-para-comercio') return loja(1130) + `<g transform="translate(1130 460)">${cabeca(80)}</g>`;
  if (s === 'melhor-ventilador-mondial') return mesa(980, 520, 120) + coluna(1300, 1, 190) + trofeu(1470, 600);
  if (s === 'melhor-ventilador-ventisol') return teto(1100, 260, 0.85) + parede(1420, 420, 130) + trofeu(1000, 640);
  if (s === 'ventilador-wap-flow-turbo-e-bom') return mesa(1150, 420, 220) + ventos(900, 340);
  if (s === 'ventilador-de-teto-com-luminaria') return luzTeto(1150, 300) + teto(1150, 300, 0.95);
  if (s === 'ventilador-de-teto-retratil-vale-a-pena') return luzTeto(1150, 300) + `<g transform="translate(1150 300)"><rect x="-10" y="-260" width="20" height="200" fill="url(#corpo)"/><ellipse cx="0" cy="-30" rx="150" ry="50" fill="#D8E6E4"/><ellipse cx="0" cy="0" rx="170" ry="40" fill="#FDE68A"/><g fill="#BFE9FF" opacity=".6"><path d="M-160 0 l-200 30 l10 20 l200 -30 Z"/><path d="M160 0 l200 30 l-10 20 l-200 -30 Z"/></g></g>` + setas(1150, 560);
  if (s === 'ventilador-de-teto-com-controle-remoto') return teto(1080, 300, 0.85) + controle(1420, 600);
  if (s === 'como-instalar-ventilador-de-teto') return teto(1150, 280, 0.85) + escada(1150);
  if (s === 'como-montar-ventilador') return coluna(1080) + setas(1080, 120) + `<g transform="translate(1420 300)">${helice(0.6)}<circle r="26" fill="#E9F4F2"/></g>`;
  if (s === 'melhor-ventilador-para-quarto') return torre(1060) + lua(1420, 230) + trofeu(1420, 620);
  if (s === 'exaustor-para-banheiro') return exaustor(1100, 400, 150) + gota(1440, 300, 0.7) + gota(1380, 620, 0.5);
  if (s === 'melhor-ventilador-recarregavel') return mini(1100) + `<g transform="translate(1400 380)"><rect x="-55" y="-110" width="110" height="200" rx="18" fill="#F0FBF9"/><rect x="-22" y="-130" width="44" height="24" rx="6" fill="#F0FBF9"/><rect x="-38" y="-10" width="76" height="80" rx="8" fill="#22C55E"/><rect x="-38" y="-90" width="76" height="70" rx="8" fill="#22C55E" opacity=".45"/></g>` + lua(1420, 650);
  if (s === 'ar-condicionado-portatil-vale-a-pena') return `<g transform="translate(1100 0)"><ellipse cx="0" cy="812" rx="170" ry="18" fill="#000" opacity=".35"/><rect x="-150" y="280" width="300" height="520" rx="36" fill="url(#corpo)"/><rect x="-110" y="320" width="220" height="70" rx="14" fill="#0E3B38"/>${[0, 1, 2, 3].map((i) => `<rect x="-100" y="${335 + i * 14}" width="200" height="6" rx="3" fill="#7DD3FC"/>`).join('')}<path d="M150 600 C 260 600 260 420 360 400" stroke="#D8E6E4" stroke-width="40" fill="none" stroke-linecap="round"/></g>` + gelo(1440, 260);
  if (s === 'mini-ar-condicionado-funciona') return `<g transform="translate(1120 560)"><rect x="-130" y="-130" width="260" height="260" rx="40" fill="url(#corpo)"/><circle r="85" fill="#0E3B38"/>${helice(0.45)}<rect x="-130" y="70" width="260" height="60" rx="20" fill="#38BDF8" opacity=".7"/></g>` + gota(1440, 300, 0.8) + placa(1440, 620, false);
  if (s === 'ventilador-de-teto-balancando') return `<g transform="rotate(-6 1150 300)">${teto(1150, 300, 0.9)}</g>` + setas(1150, 560);
  if (s === 'ventilador-de-teto-nao-liga') return teto(1150, 300, 0.9) + placa(1430, 600, false);
  if (s === 'ventilador-sem-helice-e-bom') return `<g transform="translate(1120 0)"><ellipse cx="0" cy="812" rx="130" ry="18" fill="#000" opacity=".35"/><rect x="-70" y="560" width="140" height="240" rx="40" fill="url(#corpo)"/><circle cy="380" r="190" fill="none" stroke="url(#corpo)" stroke-width="44"/></g>` + ventos(900, 320);
  if (s === 'ventilador-para-carro') return `<g transform="translate(1130 560)"><path d="M-330 60 Q-300 -60 -180 -80 L-110 -170 Q-80 -200 -30 -200 H120 Q170 -200 200 -160 L270 -80 Q330 -70 340 20 V80 H-330 Z" fill="#2DD4BF"/><rect x="-60" y="-180" width="100" height="90" rx="10" fill="#BFF5EC" opacity=".8"/><circle cx="-200" cy="90" r="60" fill="#0A2B2E" stroke="#D8E6E4" stroke-width="14"/><circle cx="210" cy="90" r="60" fill="#0A2B2E" stroke="#D8E6E4" stroke-width="14"/></g>` + ventos(900, 300);
  if (s === 'ventilador-mallory-e-bom') return coluna(1120) + controle(1430, 560);
  if (s === 'melhor-ventilador-britania') return mesa(980, 500, 140) + coluna(1320, 1, 190) + trofeu(1470, 620);
  if (s === 'melhor-ventilador-potente') return mesa(1150, 420, 230) + ventos(900, 560) + raio(1460, 640, 0.7);
  if (s === 'quanto-gasta-um-climatizador') return climatizador(1080) + raio(1420, 260);
  if (s === 'climatizador-faz-mal') return climatizador(1080) + gota(1420, 300, 0.9);
  if (s === 'ventilador-de-teto-inverter-vale-a-pena') return teto(1150, 300, 0.95) + raio(1420, 600, 0.8);
  if (s === 'como-limpar-ventilador-de-teto') return teto(1150, 300, 0.95) + esponja(1230, 690);
  if (s === 'ventilador-127-ou-220') return mesa(1060) + `<g transform="translate(1400 330)"><rect x="-90" y="-90" width="180" height="180" rx="30" fill="#F0FBF9"/><circle cx="-30" cy="0" r="16" fill="#0A2B2E"/><circle cx="30" cy="0" r="16" fill="#0A2B2E"/><circle cx="0" cy="40" r="14" fill="#0A2B2E"/></g>` + raio(1400, 610, 0.6);
  if (s === 'como-lubrificar-ventilador') return coluna(1080) + gota(1420, 300, 0.9);
  if (s === 'ventilador-esquentando-o-motor') return coluna(1080) + termometro(1420, 280);
  if (s === 'ventilador-ou-umidificador') return coluna(1000, 0.9, 170) + gota(1360, 560, 1.1);
  if (s === 'como-refrescar-a-casa-no-calor') return coluna(1080) + sol(1420, 220) + lua(1430, 600);
  if (s.includes('climatizador')) return s.includes('ventilador-ou') ? coluna(980, 0.9, 170) + climatizador(1340) : climatizador(1130) + ventos(940, 450) + (cat === 'comparativos' ? trofeu(1430, 220) : '');
  if (s.includes('ar-condicionado')) return coluna(1000, 0.9, 170) + `<g transform="translate(1180 140)"><rect width="340" height="110" rx="24" fill="url(#corpo)"/><rect x="30" y="80" width="280" height="10" rx="5" fill="#94A3B8"/></g>` + raio(1380, 470, 0.8);
  if (s.includes('teto')) return teto(1150, 300, 0.95) + (s.includes('coluna') ? coluna(1420, 0.6, 110) : '') + (cat === 'comparativos' ? trofeu(1460, 560) : '');
  if (s.includes('torre')) return torre(1130) + ventos(980, 380) + (cat === 'comparativos' ? trofeu(1420, 260) : '');
  if (s.includes('parede')) return parede(1100) + (s.includes('coluna') ? coluna(1420, 0.6, 110) : '') + (cat === 'comparativos' ? trofeu(1430, 600) : '');
  if (s.includes('circulador')) return coluna(1000, 0.8, 150) + mesa(1360, 560, 110) + ventos(860, 380);
  if (s.includes('mini')) return mini(1130) + ventos(980, 400) + trofeu(1420, 260);
  if (s.includes('mesa')) return mesa(1130) + ventos(940, 360) + trofeu(1420, 230);
  if (s.includes('silencioso') || s.includes('dormir')) return coluna(1080) + lua(1430, 220);
  if (s.includes('bebe')) return torre(1080) + lua(1400, 230);
  if (cat === 'comparativos' || cat === 'marcas-e-modelos') return coluna(1150) + ventos(990, 340) + trofeu(1450, 240);
  if (cat === 'energia' || s.includes('gasta')) return coluna(1080) + raio(1430, 260);
  if (cat === 'limpeza') return coluna(1060) + esponja(1260, 680);
  if (s.includes('barulho')) return coluna(1080) + som(1420, 260);
  if (s.includes('gira')) return coluna(1080) + setas(1080, 120);
  if (cat === 'problemas') return coluna(1080) + placa(1430, 250, false);
  if (s.includes('frio')) return coluna(1080) + gelo(1420, 260) + ventos(880, 340);
  if (s.includes('tamanho')) return mesa(950, 520, 120) + coluna(1300, 1, 200);
  if (cat === 'saude') return coluna(1080) + lua(1430, 220);
  return coluna(1100) + ventos(880, 340);
}

const pagina = (titulo, cat, slug, w, h) => `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:"Inter","Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif}
  .wrap{position:relative;width:100%;height:100%;background:radial-gradient(ellipse at 72% 45%,#125552 0%,#0A2B2E 55%,#061818 100%)}
  svg{position:absolute;inset:0}
  .txt{position:absolute;left:64px;top:64px;width:${Math.round(w * 0.42)}px;color:#fff}
  .pill{display:inline-block;background:${COR[cat] || '#F97316'};color:#0E1620;font-weight:800;font-size:${Math.round(w / 56)}px;letter-spacing:.06em;text-transform:uppercase;padding:8px 18px;border-radius:999px}
  h1{font-size:${titulo.length > 60 ? Math.round(w / 21) : Math.round(w / 18)}px;line-height:1.08;margin:22px 0 0;font-weight:850;letter-spacing:-.01em;text-shadow:0 2px 20px rgba(0,0,0,.4)}
  .marca{position:absolute;left:64px;bottom:44px;color:#CCF5EE;font-weight:700;font-size:${Math.round(w / 52)}px;letter-spacing:.08em}
  .marca b{color:#2DD4BF}
</style></head><body><div class="wrap">
<svg viewBox="0 0 1600 900" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="corpo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EEF5F4"/><stop offset="1" stop-color="#AFC4C1"/></linearGradient>
  <radialGradient id="luz" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#FFD27A"/><stop offset="1" stop-color="#F59E0B" stop-opacity=".55"/></radialGradient>
  <radialGradient id="halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2DD4BF" stop-opacity=".3"/><stop offset="1" stop-color="#2DD4BF" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="1060" cy="520" rx="560" ry="360" fill="url(#halo)"/>
  <rect x="0" y="808" width="1600" height="92" fill="#123532"/><rect x="0" y="808" width="1600" height="7" fill="#1E5751"/>
  ${arte(slug, cat)}
</svg>
${titulo ? `<div class="txt"><span class="pill">${NOMES[cat] || 'Guia'}</span><h1>${titulo}</h1></div>` : ''}
<div class="marca">GUIA DE <b>VENTILADORES</b></div>
</div></body></html>`;

const tituloCurto = (t) => t.replace(/:.*$/, '').replace(/\?.*$/, '?').replace(/\s*\(.*?\)\s*/g, ' ').trim();

(async () => {
  const dir = path.join(ROOT, 'src/content/artigos');
  const so = process.argv.slice(2);
  const itens = fs.readdirSync(dir).filter((f) => f.endsWith('.mdx')).map((f) => {
    const s = fs.readFileSync(path.join(dir, f), 'utf8');
    return { slug: f.replace('.mdx', ''), cat: (s.match(/^categoria: (.+)$/m) || [])[1], titulo: (s.match(/^title: "(.+)"$/m) || [])[1] };
  }).filter((it) => !so.length || so.includes(it.slug));
  const b = await chromium.launch();
  const conv = (png, out, size, fmt) => execFileSync('python3', ['-c', `from PIL import Image; im=Image.open('${png}').convert('RGB'); im=im.resize((${size}), Image.LANCZOS); im.save('${out}','${fmt}'${fmt === 'WEBP' ? ',quality=82,method=6' : ''})`]);
  for (const it of itens) {
    const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
    await p.setContent(pagina(tituloCurto(it.titulo), it.cat, it.slug, 1600, 900));
    const png = path.join(OUT, it.slug + '.png');
    await p.screenshot({ path: png });
    conv(png, path.join(OUT, it.slug + '.webp'), '1200,675', 'WEBP');
    fs.unlinkSync(png); await p.close();
    console.log('ok', it.slug);
  }
  if (!so.length) {
    // Imagem padrão de compartilhamento (1200x630)
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    await p.setContent(pagina('Compare os ventiladores mais vendidos e refresque gastando menos', 'comparativos', 'og', 1200, 630));
    const png = path.join(ROOT, 'public/img/og-tmp.png');
    await p.screenshot({ path: png }); conv(png, path.join(ROOT, 'public/img/og-default.png'), '1200,630', 'PNG'); fs.unlinkSync(png); await p.close();
    // Logo 512x512
    const l = await b.newPage({ viewport: { width: 512, height: 512 } });
    await l.setContent(`<html><body style="margin:0">${fs.readFileSync(path.join(ROOT, 'public/favicon.svg'), 'utf8').replace('<svg ', '<svg width="512" height="512" ')}</body></html>`);
    await l.screenshot({ path: path.join(ROOT, 'public/img/logo.png'), omitBackground: true }); await l.close();
    console.log('ok og-default + logo');
  }
  await b.close();
})();

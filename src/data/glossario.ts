// Glossário de termos de ventiladores e climatizadores (página /glossario/ e JSON-LD DefinedTermSet).
export type Termo = { termo: string; def: string; link?: string };
export const slugTermo = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const GLOSSARIO: Termo[] = [
  { termo: 'Oscilação', def: 'Movimento automático do motor de um lado para o outro, que espalha o vento pelo ambiente. Pode ser travado por um pino ou botão em cima do motor.', link: '/problemas/ventilador-nao-gira-para-os-lados/' },
  { termo: 'Diâmetro', def: 'Tamanho da hélice (ou da grade) em centímetros: 30, 40, 50 e 60 cm são os mais comuns. Quanto maior, maior o alcance do vento.', link: '/dicas/tamanho-ideal-de-ventilador/' },
  { termo: 'Vazão de ar', def: 'Volume de ar que o ventilador movimenta, em metros cúbicos por segundo ou por hora. É a medida mais direta de "força" do vento e aparece na etiqueta do Inmetro.' },
  { termo: 'Selo Inmetro / Procel', def: 'Etiqueta de eficiência energética: indica quanto ar o ventilador movimenta por watt consumido. Classe A é a mais eficiente.', link: '/energia/quanto-gasta-um-ventilador/' },
  { termo: 'Motor inverter (DC)', def: 'Motor de corrente contínua com controle eletrônico, comum em ventiladores de teto modernos: consome bem menos e tende a ser mais silencioso.', link: '/comparativos/melhor-ventilador-de-teto/' },
  { termo: 'Capacitor', def: 'Componente que ajuda o motor do ventilador a dar a partida e a girar. Capacitor com defeito é uma causa comum de hélice que gira fraca ou só com empurrão.', link: '/problemas/ventilador-nao-liga/' },
  { termo: 'Bucha do motor', def: 'Peça onde o eixo do motor gira. Seca ou gasta, causa barulho e hélice lenta.', link: '/problemas/ventilador-fazendo-barulho/' },
  { termo: 'Climatizador evaporativo', def: 'Aparelho que passa o ar por um filtro molhado: a água evapora e o ar sai mais fresco e mais úmido. Funciona melhor em clima seco.', link: '/climatizadores/climatizador-vale-a-pena/' },
  { termo: 'Circulador de ar', def: 'Ventilador com jato concentrado e de longo alcance, feito para movimentar o ar do ambiente inteiro.', link: '/tipos-de-ventilador/ventilador-ou-circulador-de-ar/' },
  { termo: 'Ventilador de torre', def: 'Ventilador alto e fino, com turbina vertical, que ocupa pouco espaço e costuma ser silencioso.', link: '/tipos-de-ventilador/ventilador-de-torre-vale-a-pena/' },
  { termo: 'Pás reversíveis', def: 'Função de alguns ventiladores de teto que inverte o sentido de giro: no verão empurra o ar para baixo; no inverno ajuda a circular o ar quente do teto.' },
  { termo: 'Timer', def: 'Programação para o ventilador desligar sozinho depois de um tempo, útil para dormir.', link: '/saude/dormir-com-ventilador-ligado-faz-mal/' },
  { termo: 'Nível de ruído (dB)', def: 'Medida do barulho em decibéis. Para dormir, quanto menor melhor; cada 10 dB a mais soa cerca de duas vezes mais alto.', link: '/comparativos/melhor-ventilador-silencioso-para-dormir/' },
  { termo: 'Bivolt', def: 'Aparelho que funciona em 127 V e 220 V. Muitos ventiladores não são bivolt: confira antes de ligar.' },
  { termo: 'Sensação térmica', def: 'O vento não esfria o ar, mas acelera a evaporação do suor e leva o calor da pele, o que faz a pessoa sentir menos calor.', link: '/dicas/como-deixar-o-ventilador-mais-frio/' },
];

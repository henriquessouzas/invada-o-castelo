// Pixel art original do projeto, escrita como texto.
// Cada letra é um pixel e aponta para uma cor da paleta. O ponto é transparente.
export const paleta: Record<string, string> = {
  k: 'var(--contorno)',
  a: 'var(--ouro)',
  r: 'var(--brasa)',
  o: 'var(--fogo)',
  y: 'var(--ouro)',
  w: 'var(--pergaminho)',
  b: 'var(--madeira)',
  B: 'var(--madeira-escura)',
  P: 'var(--pedra-clara)',
  p: 'var(--pedra)',
  e: 'var(--vao)',
  G: 'var(--ferro)',
  c: 'var(--clarao)',
};

/** Completa um desenho simétrico a partir da metade esquerda. */
const espelhar = (metade: string[]) =>
  metade.map((linha) => linha + [...linha].reverse().join(''));

const grade = ['kPPpkeeGeeeG', 'kPppkeeGeeeG', 'kPppkeeGeeeG', 'kkkkkGGGGGGG'];

const portao = espelhar([
  '......kkkkkk',
  '....kkPPpPPp',
  '...kPPpPPpPP',
  '..kPPpkkkkkk',
  '.kPPpkkeeeee',
  '.kPpkeeGeeeG',
  ...grade,
  ...grade,
  ...grade,
  ...grade,
  'kPPpkeeGeeeG',
  'kkkkkkkkkkkk',
]);

/** Mesmo portão com a grade erguida: abaixo da linha 6, o vão vira luz. */
const portaoAberto = portao.map((linha, y) => (y < 6 ? linha : linha.replace(/[eG]/g, 'c')));

export const sprites = {
  portao,
  portaoAberto,
  chama: [
    '...y....',
    '..yyo...',
    '..ywyo..',
    '.oywwyo.',
    '.oywwyo.',
    '..oyyo..',
  ],
  suporte: [
    '.kkkkkk.',
    '..kbbk..',
    '..kbBk..',
    '..kbBk..',
    '...kk...',
  ],
  livro: [
    '..kkkkkkkkk.',
    '.kbbbbbbbbbk',
    '.kbaaaaaaabk',
    '.kbabbbbbabk',
    '.kbabaaababk',
    '.kbabaaababk',
    '.kbabbbbbabk',
    '.kbaaaaaaabk',
    '.kbbbbbbbbbk',
    '.kwwwwwwwwwk',
    '.kbbbbbbbbbk',
    '..kkkkkkkkk.',
  ],
  recado: [
    '.....rr.....',
    '....rrrr....',
    '.kkkkrrkkkk.',
    '.kwwwkkwwwk.',
    '.kwwwwwwwwk.',
    '.kwBBBBBBwk.',
    '.kwwwwwwwwk.',
    '.kwBBBBwwwk.',
    '.kwwwwwwkkk.',
    '.kwBBBwwkk..',
    '.kwwwwwwk...',
    '.kkkkkkkk...',
  ],
  bau: [
    '............',
    '..kkkkkkkk..',
    '.kbbabbabbk.',
    'kbbbabbabbbk',
    'kbbbabbabbbk',
    'kkkkkaakkkkk',
    'kbbbaaaabbbk',
    'kbbbakkabbbk',
    'kbbbbaabbbbk',
    'kBBBBBBBBBBk',
    'kkkkkkkkkkkk',
    '............',
  ],
  chave: [
    '...kkkkk....',
    '..kaaaaak...',
    '..kakkkak...',
    '..kak.kak...',
    '..kakkkak...',
    '..kaaaaak...',
    '...kkakk....',
    '....kak.....',
    '....kakkk...',
    '....kaaak...',
    '....kakkk...',
    '....kkk.....',
  ],
} satisfies Record<string, string[]>;

export type NomeSprite = keyof typeof sprites;

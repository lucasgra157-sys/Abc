import type {
  FaceExpression,
  LetterConfig,
  LetterId,
  LetterPalette,
  LetterStyleId,
  OrnamentId,
  WordOption,
} from '../types/studio';

const h2r = (h: string): [number, number, number] => {
  const clean = h.replace('#', '');
  return [
    parseInt(clean.substring(0, 2), 16),
    parseInt(clean.substring(2, 4), 16),
    parseInt(clean.substring(4, 6), 16),
  ];
};

const r2h = (a: number[]): string =>
  '#' +
  a
    .map((v) =>
      Math.round(Math.max(0, Math.min(255, v)))
        .toString(16)
        .padStart(2, '0')
    )
    .join('');

export const mixColor = (a: string, b: string, t: number): string => {
  const A = h2r(a);
  const B = h2r(b);
  return r2h(A.map((v, i) => v + (B[i] - v) * t));
};

export interface LetterFaceAnchor {
  ex1: number;
  ey1: number;
  ex2: number;
  ey2: number;
  er: number;
  mx: number;
  my: number;
  mw: number;
}

export interface LetterModelDef {
  id: LetterId;
  nome: string;
  exemplo: string;
  vowel: boolean;
  path: string;
  fillRule?: 'evenodd' | 'nonzero';
  accentBand: string;
  ornPos: [number, number, number];
  face: LetterFaceAnchor;
}

export const LETTERS: Record<LetterId, LetterModelDef> = {
  A: {
    id: 'A',
    nome: 'Letra A',
    exemplo: 'Abelha',
    vowel: true,
    path: 'M120,22 C134,22 144,30 150,46 L194,162 C198,172 190,178 178,178 L156,178 C146,178 142,172 138,162 L134,148 L106,148 L102,162 C98,172 94,178 84,178 L62,178 C50,178 42,172 46,162 L90,46 C96,30 106,22 120,22 Z M120,50 L106,84 L134,84 Z',
    fillRule: 'evenodd',
    accentBand: 'M30,136 Q120,122 210,136 L210,200 L30,200 Z',
    ornPos: [120, 44, 0],
    face: { ex1: 102, ey1: 106, ex2: 138, ey2: 106, er: 10.5, mx: 120, my: 132, mw: 24 },
  },
  B: {
    id: 'B',
    nome: 'Letra B',
    exemplo: 'Bola',
    vowel: false,
    path: 'M70,22 L130,22 C164,22 180,40 180,62 C180,79 169,92 154,97 C173,103 186,118 186,138 C186,164 166,178 132,178 L70,178 C59,178 54,172 54,162 L54,38 C54,28 59,22 70,22 Z M126,50 L138,50 C146,50 150,56 150,63 C150,70 146,76 138,76 L126,76 Z M126,118 L142,118 C151,118 156,125 156,134 C156,143 151,150 142,150 L126,150 Z',
    fillRule: 'evenodd',
    accentBand: 'M40,122 Q120,112 200,126 L200,200 L40,200 Z',
    ornPos: [148, 42, 18],
    face: { ex1: 84, ey1: 72, ex2: 110, ey2: 72, er: 9.5, mx: 97, my: 99, mw: 22 },
  },
  C: {
    id: 'C',
    nome: 'Letra C',
    exemplo: 'Casa',
    vowel: false,
    path: 'M176,56 C182,66 176,78 164,82 C154,85 144,78 136,70 C128,62 118,58 108,60 C92,64 88,82 88,100 C88,118 92,136 108,140 C118,142 128,138 136,130 C144,122 154,115 164,118 C176,122 182,134 176,144 C162,168 136,180 106,178 C64,176 40,144 40,100 C40,56 64,24 106,22 C136,20 162,32 176,56 Z',
    accentBand: 'M30,126 Q115,116 196,132 L196,200 L30,200 Z',
    ornPos: [108, 42, -8],
    face: { ex1: 56, ey1: 86, ex2: 80, ey2: 86, er: 9, mx: 68, my: 114, mw: 20 },
  },
  D: {
    id: 'D',
    nome: 'Letra D',
    exemplo: 'Dado',
    vowel: false,
    path: 'M70,22 L120,22 C164,22 192,52 192,100 C192,148 164,178 120,178 L70,178 C59,178 54,172 54,162 L54,38 C54,28 59,22 70,22 Z M124,64 L132,64 C146,64 154,78 154,100 C154,122 146,136 132,136 L124,136 Z',
    fillRule: 'evenodd',
    accentBand: 'M40,128 Q120,114 205,130 L205,200 L40,200 Z',
    ornPos: [148, 46, 22],
    face: { ex1: 77, ey1: 84, ex2: 103, ey2: 84, er: 9.5, mx: 90, my: 114, mw: 22 },
  },
  E: {
    id: 'E',
    nome: 'Letra E',
    exemplo: 'Elefante',
    vowel: true,
    path: 'M70,22 L170,22 C180,22 186,28 186,38 C186,48 180,55 170,55 L104,55 L104,82 L156,82 C166,82 172,89 172,99 C172,109 166,116 156,116 L104,116 L104,145 L170,145 C180,145 186,152 186,162 C186,172 180,178 170,178 L70,178 C59,178 54,172 54,162 L54,38 C54,28 59,22 70,22 Z',
    accentBand: 'M40,128 Q120,118 200,130 L200,200 L40,200 Z',
    ornPos: [145, 39, 0],
    face: { ex1: 68, ey1: 85, ex2: 92, ey2: 85, er: 9, mx: 80, my: 113, mw: 20 },
  },
  F: {
    id: 'F',
    nome: 'Letra F',
    exemplo: 'Flor',
    vowel: false,
    path: 'M74,22 L170,22 C180,22 186,28 186,39 C186,50 180,56 170,56 L110,56 L110,84 L158,84 C168,84 174,90 174,101 C174,112 168,118 158,118 L110,118 L110,162 C110,172 104,178 94,178 L74,178 C63,178 58,172 58,162 L58,38 C58,28 63,22 74,22 Z',
    accentBand: 'M45,126 Q115,114 190,128 L190,200 L45,200 Z',
    ornPos: [146, 39, 0],
    face: { ex1: 72, ey1: 85, ex2: 96, ey2: 85, er: 9, mx: 84, my: 113, mw: 20 },
  },
  G: {
    id: 'G',
    nome: 'Letra G',
    exemplo: 'Gato',
    vowel: false,
    path: 'M176,56 C182,66 176,78 164,82 C154,84 146,76 138,68 C130,60 120,58 108,60 C90,64 84,82 84,100 C84,120 90,138 112,140 C128,142 142,134 146,120 L122,120 C112,120 106,114 106,105 C106,96 112,90 122,90 L172,90 C184,90 190,96 190,108 L190,152 C190,162 184,170 172,174 C152,180 126,182 104,178 C64,172 40,142 40,100 C40,56 64,24 108,22 C138,20 164,32 176,56 Z',
    accentBand: 'M30,126 Q115,116 200,130 L200,200 L30,200 Z',
    ornPos: [110, 40, -6],
    face: { ex1: 54, ey1: 86, ex2: 76, ey2: 86, er: 8.5, mx: 65, my: 114, mw: 18 },
  },
  H: {
    id: 'H',
    nome: 'Letra H',
    exemplo: 'Hipopótamo',
    vowel: false,
    path: 'M64,22 L76,22 C86,22 92,28 92,38 L92,76 L148,76 L148,38 C148,28 154,22 164,22 L176,22 C186,22 192,28 192,38 L192,162 C192,172 186,178 176,178 L164,178 C154,178 148,172 148,162 L148,124 L92,124 L92,162 C92,172 86,178 76,178 L64,178 C54,178 48,172 48,162 L48,38 C48,28 54,22 64,22 Z',
    accentBand: 'M40,130 Q120,120 200,130 L200,200 L40,200 Z',
    ornPos: [70, 44, -8],
    face: { ex1: 104, ey1: 92, ex2: 136, ey2: 92, er: 9.5, mx: 120, my: 114, mw: 22 },
  },
  I: {
    id: 'I',
    nome: 'Letra I',
    exemplo: 'Ilha',
    vowel: true,
    path: 'M82,22 L158,22 C168,22 174,28 174,38 C174,48 168,54 158,54 L146,54 L146,146 L158,146 C168,146 174,152 174,162 C174,172 168,178 158,178 L82,178 C72,178 66,172 66,162 C66,152 72,146 82,146 L94,146 L94,54 L82,54 C72,54 66,48 66,38 C66,28 72,22 82,22 Z',
    accentBand: 'M50,128 Q120,118 190,128 L190,200 L50,200 Z',
    ornPos: [120, 38, 0],
    face: { ex1: 106, ey1: 86, ex2: 134, ey2: 86, er: 9.5, mx: 120, my: 116, mw: 22 },
  },
  J: {
    id: 'J',
    nome: 'Letra J',
    exemplo: 'Jacaré',
    vowel: false,
    path: 'M96,22 L154,22 C164,22 170,28 170,38 L170,118 C170,158 144,180 106,180 C76,180 54,164 48,140 C46,130 52,120 64,118 C74,116 84,122 88,132 C92,140 98,144 106,144 C118,144 124,134 124,116 L124,54 L96,54 C86,54 80,48 80,38 C80,28 86,22 96,22 Z',
    accentBand: 'M40,128 Q115,118 190,128 L190,200 L40,200 Z',
    ornPos: [130, 38, 0],
    face: { ex1: 136, ey1: 84, ex2: 158, ey2: 84, er: 8.5, mx: 147, my: 112, mw: 18 },
  },
  K: {
    id: 'K',
    nome: 'Letra K',
    exemplo: 'Kiwi',
    vowel: false,
    path: 'M66,22 L80,22 C90,22 96,28 96,38 L96,82 L144,30 C150,22 162,20 172,26 C182,32 184,44 176,54 L132,100 L182,150 C190,158 188,170 178,176 C168,182 156,178 148,170 L96,118 L96,162 C96,172 90,178 80,178 L66,178 C56,178 50,172 50,162 L50,38 C50,28 56,22 66,22 Z',
    accentBand: 'M40,132 Q120,120 200,132 L200,200 L40,200 Z',
    ornPos: [72, 42, -10],
    face: { ex1: 66, ey1: 88, ex2: 92, ey2: 88, er: 9, mx: 79, my: 116, mw: 20 },
  },
  L: {
    id: 'L',
    nome: 'Letra L',
    exemplo: 'Leão',
    vowel: false,
    path: 'M74,22 L92,22 C102,22 108,28 108,38 L108,138 L166,138 C176,138 182,144 182,158 C182,172 176,178 166,178 L74,178 C63,178 58,172 58,162 L58,38 C58,28 63,22 74,22 Z',
    accentBand: 'M45,134 Q120,124 195,134 L195,200 L45,200 Z',
    ornPos: [83, 44, -8],
    face: { ex1: 71, ey1: 86, ex2: 95, ey2: 86, er: 9, mx: 83, my: 116, mw: 20 },
  },
  M: {
    id: 'M',
    nome: 'Letra M',
    exemplo: 'Macaco',
    vowel: false,
    path: 'M50,22 L72,22 C82,22 88,28 94,38 L120,86 L146,38 C152,28 158,22 168,22 L190,22 C200,22 206,28 206,38 L206,162 C206,172 200,178 190,178 L174,178 C164,178 158,172 158,162 L158,96 L134,138 C128,146 112,146 106,138 L82,96 L82,162 C82,172 76,178 66,178 L50,178 C40,178 34,172 34,162 L34,38 C34,28 40,22 50,22 Z',
    accentBand: 'M25,134 Q120,122 215,134 L215,200 L25,200 Z',
    ornPos: [58, 46, -12],
    face: { ex1: 106, ey1: 104, ex2: 134, ey2: 104, er: 9, mx: 120, my: 126, mw: 20 },
  },
  N: {
    id: 'N',
    nome: 'Letra N',
    exemplo: 'Navio',
    vowel: false,
    path: 'M64,22 L82,22 C92,22 98,28 104,38 L146,108 L146,38 C146,28 152,22 162,22 L176,22 C186,22 192,28 192,38 L192,162 C192,172 186,178 176,178 L158,178 C148,178 142,172 136,162 L94,92 L94,162 C94,172 88,178 78,178 L64,178 C54,178 48,172 48,162 L48,38 C48,28 54,22 64,22 Z',
    accentBand: 'M35,130 Q120,120 205,130 L205,200 L35,200 Z',
    ornPos: [168, 44, 12],
    face: { ex1: 106, ey1: 92, ex2: 134, ey2: 92, er: 9, mx: 120, my: 118, mw: 20 },
  },
  O: {
    id: 'O',
    nome: 'Letra O',
    exemplo: 'Ovelha',
    vowel: true,
    path: 'M120,20 C166,20 198,54 198,100 C198,146 166,180 120,180 C74,180 42,146 42,100 C42,54 74,20 120,20 Z M120,70 C108,70 98,82 98,100 C98,118 108,130 120,130 C132,130 142,118 142,100 C142,82 132,70 120,70 Z',
    fillRule: 'evenodd',
    accentBand: 'M30,126 Q120,114 210,126 L210,200 L30,200 Z',
    ornPos: [68, 66, -24],
    face: { ex1: 102, ey1: 46, ex2: 138, ey2: 46, er: 9.5, mx: 120, my: 152, mw: 26 },
  },
  P: {
    id: 'P',
    nome: 'Letra P',
    exemplo: 'Pato',
    vowel: false,
    path: 'M72,22 L134,22 C168,22 188,44 188,74 C188,104 168,126 134,126 L104,126 L104,162 C104,172 98,178 88,178 L72,178 C61,178 56,172 56,162 L56,38 C56,28 61,22 72,22 Z M124,54 L136,54 C146,54 154,62 154,73 C154,84 146,92 136,92 L124,92 Z',
    fillRule: 'evenodd',
    accentBand: 'M40,128 Q120,118 200,128 L200,200 L40,200 Z',
    ornPos: [152, 42, 20],
    face: { ex1: 77, ey1: 68, ex2: 103, ey2: 68, er: 9.5, mx: 90, my: 98, mw: 22 },
  },
  Q: {
    id: 'Q',
    nome: 'Letra Q',
    exemplo: 'Queijo',
    vowel: false,
    path: 'M120,20 C166,20 198,54 198,100 C198,122 190,141 177,155 L192,170 C198,176 196,186 186,188 C178,190 170,186 164,180 L150,168 C141,175 131,180 120,180 C74,180 42,146 42,100 C42,54 74,20 120,20 Z M120,70 C108,70 98,82 98,100 C98,118 108,130 120,130 C132,130 142,118 142,100 C142,82 132,70 120,70 Z',
    fillRule: 'evenodd',
    accentBand: 'M30,126 Q120,114 210,126 L210,200 L30,200 Z',
    ornPos: [68, 66, -24],
    face: { ex1: 102, ey1: 46, ex2: 138, ey2: 46, er: 9.5, mx: 120, my: 152, mw: 26 },
  },
  R: {
    id: 'R',
    nome: 'Letra R',
    exemplo: 'Rato',
    vowel: false,
    path: 'M70,22 L134,22 C166,22 186,42 186,70 C186,92 174,108 156,115 L184,158 C190,168 184,178 172,178 L156,178 C146,178 140,172 134,162 L110,122 L102,122 L102,162 C102,172 96,178 86,178 L70,178 C59,178 54,172 54,162 L54,38 C54,28 59,22 70,22 Z M122,52 L134,52 C144,52 152,60 152,70 C152,80 144,88 134,88 L122,88 Z',
    fillRule: 'evenodd',
    accentBand: 'M40,128 Q120,118 200,128 L200,200 L40,200 Z',
    ornPos: [152, 42, 18],
    face: { ex1: 75, ey1: 68, ex2: 101, ey2: 68, er: 9.5, mx: 88, my: 98, mw: 22 },
  },
  S: {
    id: 'S',
    nome: 'Letra S',
    exemplo: 'Sol',
    vowel: false,
    path: 'M166,56 C158,66 146,64 136,58 C126,52 114,50 104,54 C96,58 94,66 100,72 C106,78 124,80 142,86 C172,96 188,112 188,136 C188,164 162,180 120,180 C90,180 66,170 54,152 C48,142 52,130 62,126 C72,122 82,126 90,134 C100,144 112,148 126,146 C138,144 142,136 136,128 C130,120 112,118 94,112 C64,102 50,84 50,62 C50,36 78,20 118,20 C146,20 166,30 176,44 C180,50 174,56 166,56 Z',
    accentBand: 'M35,126 Q120,116 205,126 L205,200 L35,200 Z',
    ornPos: [118, 36, 0],
    face: { ex1: 106, ey1: 93, ex2: 132, ey2: 93, er: 8.5, mx: 120, my: 114, mw: 20 },
  },
  T: {
    id: 'T',
    nome: 'Letra T',
    exemplo: 'Tartaruga',
    vowel: false,
    path: 'M56,22 L184,22 C194,22 200,28 200,40 C200,52 194,58 184,58 L146,58 L146,162 C146,172 140,178 130,178 L110,178 C100,178 94,172 94,162 L94,58 L56,58 C46,58 40,52 40,40 C40,28 46,22 56,22 Z',
    accentBand: 'M30,128 Q120,118 210,128 L210,200 L30,200 Z',
    ornPos: [120, 40, 0],
    face: { ex1: 106, ey1: 88, ex2: 134, ey2: 88, er: 9.5, mx: 120, my: 118, mw: 22 },
  },
  U: {
    id: 'U',
    nome: 'Letra U',
    exemplo: 'Uva',
    vowel: true,
    path: 'M62,22 L78,22 C88,22 94,28 94,38 L94,98 C94,116 104,124 120,124 C136,124 146,116 146,98 L146,38 C146,28 152,22 162,22 L178,22 C188,22 194,28 194,38 L194,114 C194,156 164,180 120,180 C76,180 46,156 46,114 L46,38 C46,28 52,22 62,22 Z',
    accentBand: 'M35,134 Q120,122 205,134 L205,200 L35,200 Z',
    ornPos: [70, 56, -8],
    face: { ex1: 104, ey1: 141, ex2: 136, ey2: 141, er: 9, mx: 120, my: 163, mw: 22 },
  },
  V: {
    id: 'V',
    nome: 'Letra V',
    exemplo: 'Vaca',
    vowel: false,
    path: 'M56,22 L76,22 C86,22 92,28 96,38 L120,104 L144,38 C148,28 154,22 164,22 L184,22 C196,22 202,32 198,44 L148,164 C144,174 134,178 120,178 C106,178 96,174 92,164 L42,44 C38,32 44,22 56,22 Z',
    accentBand: 'M30,132 Q120,120 210,132 L210,200 L30,200 Z',
    ornPos: [70, 52, 18],
    face: { ex1: 104, ey1: 122, ex2: 136, ey2: 122, er: 9, mx: 120, my: 148, mw: 20 },
  },
  W: {
    id: 'W',
    nome: 'Letra W',
    exemplo: 'Waffle',
    vowel: false,
    path: 'M44,22 L62,22 C72,22 78,28 80,38 L94,104 L108,54 C112,44 128,44 132,54 L146,104 L160,38 C162,28 168,22 178,22 L196,22 C208,22 214,32 210,44 L174,164 C170,174 162,178 150,178 C138,178 130,172 126,162 L120,142 L114,162 C110,172 102,178 90,178 C78,178 70,174 66,164 L30,44 C26,32 32,22 44,22 Z',
    accentBand: 'M20,134 Q120,122 220,134 L220,200 L20,200 Z',
    ornPos: [56, 48, 12],
    face: { ex1: 106, ey1: 96, ex2: 134, ey2: 96, er: 8.5, mx: 120, my: 120, mw: 18 },
  },
  X: {
    id: 'X',
    nome: 'Letra X',
    exemplo: 'Xícara',
    vowel: false,
    path: 'M60,22 L80,22 C90,22 96,28 102,36 L120,66 L138,36 C144,28 150,22 160,22 L180,22 C192,22 198,34 190,46 L152,100 L190,154 C198,166 192,178 180,178 L160,178 C150,178 144,172 138,164 L120,134 L102,164 C96,172 90,178 80,178 L60,178 C48,178 42,166 50,154 L88,100 L50,46 C42,34 48,22 60,22 Z',
    accentBand: 'M35,130 Q120,120 205,130 L205,200 L35,200 Z',
    ornPos: [72, 42, 24],
    face: { ex1: 105, ey1: 90, ex2: 135, ey2: 90, er: 9, mx: 120, my: 114, mw: 20 },
  },
  Y: {
    id: 'Y',
    nome: 'Letra Y',
    exemplo: 'Yoga',
    vowel: false,
    path: 'M58,22 L78,22 C88,22 94,28 100,38 L120,76 L140,38 C146,28 152,22 162,22 L182,22 C194,22 200,32 192,44 L146,112 L146,162 C146,172 140,178 130,178 L110,178 C100,178 94,172 94,162 L94,112 L48,44 C40,32 46,22 58,22 Z',
    accentBand: 'M35,132 Q120,122 205,132 L205,200 L35,200 Z',
    ornPos: [70, 44, 18],
    face: { ex1: 105, ey1: 104, ex2: 135, ey2: 104, er: 9.5, mx: 120, my: 132, mw: 22 },
  },
  Z: {
    id: 'Z',
    nome: 'Letra Z',
    exemplo: 'Zebra',
    vowel: false,
    path: 'M64,22 L174,22 C186,22 194,30 192,42 C190,50 186,56 178,66 L114,144 L176,144 C186,144 192,150 192,161 C192,172 186,178 176,178 L64,178 C52,178 44,170 48,158 C50,150 56,142 64,132 L126,56 L64,56 C54,56 48,50 48,39 C48,28 54,22 64,22 Z',
    accentBand: 'M35,132 Q120,122 205,132 L205,200 L35,200 Z',
    ornPos: [92, 39, 0],
    face: { ex1: 106, ey1: 93, ex2: 134, ey2: 93, er: 9, mx: 120, my: 118, mw: 20 },
  },
};

export const LETTER_IDS = Object.keys(LETTERS) as LetterId[];

export const WORD_BANK: Record<LetterId, [WordOption, WordOption, WordOption]> = {
  A: [
    { word: 'Arara', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Abelha', isAnimal: true },
    { word: 'Avião' },
  ],
  B: [
    { word: 'Boto', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Borboleta', isAnimal: true },
    { word: 'Bola' },
  ],
  C: [
    { word: 'Capivara', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Cachorro', isAnimal: true },
    { word: 'Casa' },
  ],
  D: [
    { word: 'Dinossauro', isAnimal: true },
    { word: 'Dromedário', isAnimal: true },
    { word: 'Dado' },
  ],
  E: [
    { word: 'Ema', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Elefante', isAnimal: true },
    { word: 'Estrela' },
  ],
  F: [
    { word: 'Flamingo', isAnimal: true },
    { word: 'Formiga', isAnimal: true },
    { word: 'Flor' },
  ],
  G: [
    { word: 'Gavião', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Gato', isAnimal: true },
    { word: 'Girassol' },
  ],
  H: [
    { word: 'Harpia', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Hipopótamo', isAnimal: true },
    { word: 'Helicóptero' },
  ],
  I: [
    { word: 'Irara', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Iguana', isAnimal: true },
    { word: 'Ilha' },
  ],
  J: [
    { word: 'Jacaré', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Jabuti', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Joaninha', isAnimal: true },
  ],
  K: [
    { word: 'Kiwi', isAnimal: true },
    { word: 'Koala', isAnimal: true },
    { word: 'Kombi' },
  ],
  L: [
    { word: 'Lobo-guará', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Leão', isAnimal: true },
    { word: 'Lua' },
  ],
  M: [
    { word: 'Mico-leão', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Macaco', isAnimal: true },
    { word: 'Morango' },
  ],
  N: [
    { word: 'Nambu', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Narval', isAnimal: true },
    { word: 'Navio' },
  ],
  O: [
    { word: 'Onça', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Ovelha', isAnimal: true },
    { word: 'Ovo' },
  ],
  P: [
    { word: 'Papagaio', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Pato', isAnimal: true },
    { word: 'Pipoca' },
  ],
  Q: [
    { word: 'Quati', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Quero-quero', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Queijo' },
  ],
  R: [
    { word: 'Raposa', isAnimal: true },
    { word: 'Rato', isAnimal: true },
    { word: 'Robô' },
  ],
  S: [
    { word: 'Sagui', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Sapo', isAnimal: true },
    { word: 'Sol' },
  ],
  T: [
    { word: 'Tucano', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Tartaruga', isAnimal: true },
    { word: 'Trem' },
  ],
  U: [
    { word: 'Uirapuru', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Urso', isAnimal: true },
    { word: 'Uva' },
  ],
  V: [
    { word: 'Vaca', isAnimal: true },
    { word: 'Vaga-lume', isAnimal: true },
    { word: 'Violão' },
  ],
  W: [
    { word: 'Wombat', isAnimal: true },
    { word: 'Wallaby', isAnimal: true },
    { word: 'Waffle' },
  ],
  X: [
    { word: 'Xexéu', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Xaréu', isAnimal: true, isBrazilianAnimal: true },
    { word: 'Xícara' },
  ],
  Y: [
    { word: 'Yak', isAnimal: true },
    { word: 'Yoyo' },
    { word: 'Yoga' },
  ],
  Z: [
    { word: 'Zebra', isAnimal: true },
    { word: 'Zangão', isAnimal: true },
    { word: 'Zíper' },
  ],
};

export function getWordOptions(letterId: LetterId): [WordOption, WordOption, WordOption] {
  return WORD_BANK[letterId];
}

export function pickWordForLetter(letterId: LetterId, preferAnimal = false): string {
  const options = WORD_BANK[letterId];
  if (preferAnimal) {
    const brazilian = options.find((w) => w.isBrazilianAnimal);
    if (brazilian) return brazilian.word;
    const animal = options.find((w) => w.isAnimal);
    if (animal) return animal.word;
  }
  return options[Math.floor(Math.random() * options.length)].word;
}

export const PALS: LetterPalette[] = [
  { n: 'Morango', body: '#e64942', accent: '#ff7d75', shadow: '#b52a24', cheek: '#ffb3c1', mouth: '#691218' },
  { n: 'Céu Azul', body: '#3b82f6', accent: '#7bb5ff', shadow: '#1d4ed8', cheek: '#fda4af', mouth: '#172554' },
  { n: 'Sol Canário', body: '#f5b82e', accent: '#ffe078', shadow: '#c98810', cheek: '#fb7185', mouth: '#6b3406' },
  { n: 'Menta', body: '#10b981', accent: '#5eead4', shadow: '#047857', cheek: '#fda4af', mouth: '#064e3b' },
  { n: 'Lavanda', body: '#8b5cf6', accent: '#c4b5fd', shadow: '#6d28d9', cheek: '#f9a8d4', mouth: '#3b0764' },
  { n: 'Tangerina', body: '#f97316', accent: '#fdba74', shadow: '#c2410c', cheek: '#fda4af', mouth: '#5c1d07' },
  { n: 'Rosa Chiclete', body: '#ec4899', accent: '#f9a8d4', shadow: '#be185d', cheek: '#fecdd3', mouth: '#500724' },
  { n: 'Turquesa', body: '#14b8a6', accent: '#67e8f9', shadow: '#0f766e', cheek: '#fda4af', mouth: '#134e4a' },
  { n: 'Coral', body: '#fb6b56', accent: '#ffa394', shadow: '#d6402c', cheek: '#fecdd3', mouth: '#6b180e' },
  { n: 'Maçã Verde', body: '#65b741', accent: '#a7e074', shadow: '#3d8222', cheek: '#fda4af', mouth: '#1a420c' },
  { n: 'Azulão', body: '#2563eb', accent: '#60a5fa', shadow: '#1e3a8a', cheek: '#fda4af', mouth: '#172554' },
  { n: 'Uva Doce', body: '#a855f7', accent: '#d8b4fe', shadow: '#7e22ce', cheek: '#fbcfe8', mouth: '#3b0764' },
  { n: 'Mel', body: '#eab308', accent: '#fef08a', shadow: '#a16207', cheek: '#fb7185', mouth: '#5c3305' },
  { n: 'Framboesa', body: '#e11d48', accent: '#fda4af', shadow: '#9f1239', cheek: '#ffe4e6', mouth: '#4c0519' },
  { n: 'Oceano', body: '#0284c7', accent: '#38bdf8', shadow: '#0369a1', cheek: '#fda4af', mouth: '#0c4a6e' },
  { n: 'Pêssego', body: '#f58c6c', accent: '#ffc2ad', shadow: '#c95c3c', cheek: '#f43f5e', mouth: '#632111' },
];

export const STYLES: { id: LetterStyleId; n: string }[] = [
  { id: 'feltro', n: 'Feltro' },
  { id: 'aquarela', n: 'Aquarela' },
  { id: 'papel', n: 'Papel' },
  { id: 'ponto', n: 'Ponto-cruz' },
  { id: 'pixel', n: 'Pixel art' },
  { id: 'linha', n: 'Nanquim' },
  { id: 'flat', n: 'Vetor' },
  { id: 'neon', n: 'Neon' },
  { id: 'steampunk', n: 'Steampunk' },
  { id: 'aurora', n: 'Aurora' },
  { id: 'shabby', n: 'Shabby Chic' },
  { id: 'cartoon', n: 'Cartoon' },
  { id: 'synthwave', n: 'Synthwave' },
  { id: 'artepop', n: 'Arte Pop' },
  { id: 'massinha', n: 'Massinha' },
  { id: 'giz_cera', n: 'Giz de cera' },
  { id: 'lapis_cor', n: 'Lápis de cor' },
  { id: 'guache', n: 'Guache' },
  { id: 'trico', n: 'Tricô' },
  { id: 'bordado', n: 'Bordado' },
  { id: 'madeira', n: 'Madeira entalhada' },
  { id: 'ceramica', n: 'Cerâmica' },
  { id: 'vitral', n: 'Vitral' },
  { id: 'mosaico', n: 'Mosaico' },
  { id: 'azulejo', n: 'Azulejo português' },
  { id: 'marmore', n: 'Mármore' },
  { id: 'cristal', n: 'Cristal' },
  { id: 'dourado', n: 'Dourado' },
  { id: 'cromado', n: 'Cromado' },
  { id: 'balao', n: 'Balão inflável' },
  { id: 'pelucia', n: 'Pelúcia' },
  { id: 'jeans', n: 'Jeans' },
  { id: 'glitter', n: 'Glitter' },
  { id: 'holografico', n: 'Holográfico' },
  { id: 'adesivo', n: 'Adesivo de álbum' },
  { id: 'voxel', n: 'Voxel / Blocos' },
  { id: 'rubberhose', n: 'Rubber hose' },
  { id: 'kawaii', n: 'Kawaii' },
  { id: 'quadrinhos', n: 'Quadrinhos' },
  { id: 'cordel', n: 'Cordel / Xilogravura' },
  { id: 'grafite', n: 'Grafite' },
  { id: 'colagem', n: 'Colagem de revista' },
  { id: 'blueprint', n: 'Blueprint' },
  { id: 'circuito', n: 'Circuito / Robô' },
  { id: 'tiedye', n: 'Tie-dye' },
  { id: 'poa_xadrez', n: 'Poá / Listras / Xadrez' },
  { id: 'massinha_digitais', n: 'Massinha com digitais' },
  { id: 'gelo', n: 'Gelo' },
  { id: 'mel', n: 'Mel escorrendo' },
  { id: 'aquario', n: 'Aquário com peixinhos' },
  { id: 'jardim_brotando', n: 'Jardim brotando' },
  { id: 'ima', n: 'Imã de geladeira' },
  { id: 'biscoito', n: 'Biscoito' },
  { id: 'slime', n: 'Slime' },
  { id: 'arcoiris', n: 'Arco-íris em camadas' },
  { id: 'lousa', n: 'Lousa com giz' },
  { id: 'chocolate', n: 'Chocolate' },
  { id: 'algodao_doce', n: 'Algodão doce' },
  { id: 'nuvem_fofa', n: 'Nuvem fofa' },
  { id: 'galaxia', n: 'Galáxia' },
  { id: 'confete', n: 'Confete' },
  { id: 'melancia', n: 'Melancia' },
  { id: 'queijo', n: 'Queijo suíço' },
  { id: 'washitape', n: 'Washi tape' },
  { id: 'pelicula_bolhas', n: 'Bolhas de sabão' },
  { id: 'folha_outono', n: 'Folhagem' },
  { id: 'croche', n: 'Crochê' },
  { id: 'kirigami', n: 'Kirigami' },
  { id: 'natal', n: 'Natal' },
  { id: 'massinha_3d', n: 'Massinha 3D' },
  { id: 'madeira_marchetaria', n: 'Madeira marchetaria' },
  { id: 'graffiti_urbano', n: 'Graffiti 3D' },
  { id: 'boia_verao', n: 'Boia de verão' },
  { id: 'veludo', n: 'Veludo' },
  { id: 'areia_praia', n: 'Areia da praia' },
  { id: 'patchwork', n: 'Patchwork' },
];

export const ORNS: { id: OrnamentId; n: string }[] = [
  { id: 'estrelas', n: 'Estrelas' },
  { id: 'flores', n: 'Flores' },
  { id: 'listras', n: 'Listras' },
  { id: 'nenhum', n: 'Nenhum' },
];

export const EXPRESSIONS: { id: FaceExpression; n: string }[] = [
  { id: 'feliz', n: 'Feliz' },
  { id: 'cantando', n: 'Cantando' },
  { id: 'sorriso', n: 'Sorriso' },
  { id: 'piscando', n: 'Piscando' },
];

export const VB = [-8, -4, 256, 212] as const;

const texF = (
  id: string,
  o: { f: number; ss: number; disp: number; dx: number; dy: number; sd: number; op: number; seed?: number }
) =>
  `<filter id="${id}" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${o.f}" numOctaves="3" seed="${o.seed || 2}" result="n"/>${
    o.disp
      ? `<feDisplacementMap in="SourceGraphic" in2="n" scale="${o.disp}" result="d"/>`
      : `<feOffset in="SourceGraphic" result="d"/>`
  }<feDiffuseLighting in="n" lighting-color="#fff" surfaceScale="${o.ss}" result="l"><feDistantLight azimuth="50" elevation="62"/></feDiffuseLighting><feComposite in="d" in2="l" operator="arithmetic" k1="1.12" k2="0" k3="0" k4="0" result="t"/><feComposite in="t" in2="d" operator="in" result="tt"/><feDropShadow in="tt" dx="${o.dx}" dy="${o.dy}" stdDeviation="${o.sd}" flood-color="#1a1410" flood-opacity="${o.op}"/></filter>`;

const grainF = (id: string, f: string | number, ss: number) =>
  `<filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" seed="1" result="n"/><feDiffuseLighting in="n" lighting-color="#fff" surfaceScale="${ss}"><feDistantLight azimuth="45" elevation="65"/></feDiffuseLighting><feComposite in2="SourceGraphic" operator="arithmetic" k1="1.08" k2="0" k3="0" k4="0"/></filter>`;

function ornament(kind: OrnamentId, col: string, filled: boolean): string {
  if (kind === 'nenhum') return '';
  let s = '';
  const sk = `stroke="${col}" stroke-linecap="round" stroke-linejoin="round"`;
  if (kind === 'estrelas') {
    const star = (cx: number, cy: number, r: number) => {
      const pts: string[] = [];
      for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? r : r * 0.45;
        pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
      }
      return `<polygon points="${pts.join(' ')}" fill="${filled ? col : 'none'}" ${sk} stroke-width="1.2"/>`;
    };
    s += star(-14, 2, 5.5) + star(14, -2, 4.5) + star(0, -8, 3.6);
  } else if (kind === 'flores') {
    [
      [-12, 3],
      [11, -3],
    ].forEach(([x, y]) => {
      for (let k = 0; k < 5; k++) {
        s += `<ellipse cx="${x}" cy="${y - 4}" rx="1.8" ry="3.8" transform="rotate(${k * 72} ${x} ${y})" fill="${filled ? col : 'none'}" ${sk} stroke-width="1"/>`;
      }
      s += `<circle cx="${x}" cy="${y}" r="1.5" fill="${col}"/>`;
    });
  } else {
    for (let i = 0; i < 3; i++) {
      s += `<path d="M-20,${-6 + i * 6} Q0,${-11 + i * 6} 20,${-4 + i * 6}" fill="none" ${sk} stroke-width="1.8" stroke-dasharray="4 3"/>`;
    }
  }
  return s;
}

function buildFaceSVG(
  m: LetterModelDef,
  c: LetterConfig,
  style: LetterStyleId,
  sample: boolean
): string {
  const { ex1, ey1, ex2, ey2, er, mx, my, mw } = m.face;
  const ink = style === 'kawaii' ? '#4a2e2b' : '#1c211f';
  const sclera = style === 'cordel' ? '#f5ead2' : '#ffffff';
  const strokeW = style === 'linha' ? 1.8 : 1.6;
  const eyeFilter = ` stroke="${ink}" stroke-width="${strokeW}"`;
  const needsLineHalo =
    style === 'neon' ||
    style === 'jeans' ||
    style === 'madeira' ||
    style === 'vitral' ||
    style === 'cromado' ||
    style === 'mosaico' ||
    style === 'glitter' ||
    style === 'blueprint' ||
    style === 'circuito' ||
    style === 'cordel' ||
    style === 'grafite' ||
    style === 'lousa' ||
    style === 'chocolate' ||
    style === 'galaxia' ||
    style === 'aquario' ||
    style === 'melancia' ||
    style === 'natal' ||
    style === 'graffiti_urbano' ||
    style === 'veludo';

  const drawOpenEye = (cx: number, cy: number, lookY = 0) => {
    const pr = er * (style === 'kawaii' ? 0.64 : 0.56);
    const hr = er * (style === 'kawaii' ? 0.28 : 0.24);
    if (style === 'rubberhose') {
      // Classic 1930s pie-cut rubber-hose cartoon eye
      const px = cx + 0.6;
      const py = cy + lookY;
      return (
        `<circle cx="${cx}" cy="${cy}" r="${er}" fill="${sclera}"${eyeFilter}/>` +
        `<circle cx="${px}" cy="${py}" r="${pr}" fill="${ink}"/>` +
        (sample
          ? ''
          : `<path d="M${px},${py} L${(px + pr * 0.95).toFixed(1)},${(py - pr * 0.48).toFixed(1)} L${(px + pr * 0.45).toFixed(1)},${(py - pr * 0.95).toFixed(1)} Z" fill="${sclera}"/>`)
      );
    }
    return (
      `<circle cx="${cx}" cy="${cy}" r="${er}" fill="${sclera}"${eyeFilter}/>` +
      `<circle cx="${cx + 0.6}" cy="${cy + lookY}" r="${pr}" fill="${ink}"/>` +
      (sample
        ? ''
        : `<circle cx="${cx - er * 0.25}" cy="${cy - er * 0.28 + lookY}" r="${hr}" fill="#ffffff"/>` +
          (style === 'kawaii'
            ? `<circle cx="${cx + er * 0.28}" cy="${cy + er * 0.26 + lookY}" r="${(hr * 0.55).toFixed(1)}" fill="#ffffff"/>`
            : ''))
    );
  };

  const drawWinkEye = (cx: number, cy: number) => {
    const d = `M${cx - er * 0.85},${cy + 1.5} Q${cx},${cy - er * 0.95} ${cx + er * 0.85},${cy + 1.5}`;
    return (
      (needsLineHalo
        ? `<path d="${d}" fill="none" stroke="#ffffff" stroke-opacity="0.78" stroke-width="4.6" stroke-linecap="round"/>`
        : '') +
      `<path d="${d}" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`
    );
  };

  let eyesSvg = '';
  if (c.expression === 'piscando') {
    eyesSvg = drawOpenEye(ex1, ey1, 0) + drawWinkEye(ex2, ey2);
  } else if (c.expression === 'cantando') {
    eyesSvg = drawOpenEye(ex1, ey1, -1.2) + drawOpenEye(ex2, ey2, -1.2);
  } else {
    eyesSvg = drawOpenEye(ex1, ey1, 0) + drawOpenEye(ex2, ey2, 0);
  }

  // Soft rosy cheeks
  const cheekR = er * 0.52;
  const cheeks =
    `<ellipse cx="${(ex1 - er * 0.65).toFixed(1)}" cy="${(ey1 + er * 1.15).toFixed(1)}" rx="${(cheekR * 1.25).toFixed(1)}" ry="${(cheekR * 0.78).toFixed(1)}" fill="${c.cheek}" opacity="${sample ? '0.85' : '0.76'}"/>` +
    `<ellipse cx="${(ex2 + er * 0.65).toFixed(1)}" cy="${(ey2 + er * 1.15).toFixed(1)}" rx="${(cheekR * 1.25).toFixed(1)}" ry="${(cheekR * 0.78).toFixed(1)}" fill="${c.cheek}" opacity="${sample ? '0.85' : '0.76'}"/>`;

  // Cute mouth
  let mouthSvg = '';
  const half = mw * 0.5;
  const mouthOutline = needsLineHalo ? '#ffffff' : ink;
  if (c.expression === 'cantando') {
    const rx = half * 0.58;
    const ry = half * 0.68;
    mouthSvg =
      `<ellipse cx="${mx}" cy="${my + 1}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${c.mouth}" stroke="${mouthOutline}" stroke-width="${needsLineHalo ? '2.0' : '1.6'}"/>` +
      `<ellipse cx="${mx}" cy="${(my + ry * 0.52).toFixed(1)}" rx="${(rx * 0.62).toFixed(1)}" ry="${(ry * 0.36).toFixed(1)}" fill="#ff6b8b"/>`;
  } else if (c.expression === 'sorriso') {
    const d = `M${mx - half * 0.85},${my - 2} Q${mx},${my + half * 0.8} ${mx + half * 0.85},${my - 2}`;
    mouthSvg =
      (needsLineHalo
        ? `<path d="${d}" fill="none" stroke="#ffffff" stroke-opacity="0.78" stroke-width="4.4" stroke-linecap="round"/>`
        : '') +
      `<path d="${d}" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else {
    const topY = my - 4;
    const botY = my + half * 0.95;
    mouthSvg =
      `<path d="M${mx - half},${topY} Q${mx},${topY + 2} ${mx + half},${topY} Q${mx + half * 0.88},${botY} ${mx},${botY} Q${mx - half * 0.88},${botY} ${mx - half},${topY} Z" fill="${c.mouth}" stroke="${mouthOutline}" stroke-width="${needsLineHalo ? '2.0' : '1.5'}" stroke-linejoin="round"/>` +
      `<ellipse cx="${mx}" cy="${(my + half * 0.54).toFixed(1)}" rx="${(half * 0.52).toFixed(1)}" ry="${(half * 0.28).toFixed(1)}" fill="#ff6b8b"/>`;
  }

  return `<g>${cheeks}${eyesSvg}${mouthSvg}</g>`;
}

let uid = 0;

export function buildLetterSVG(
  c: LetterConfig,
  style: LetterStyleId,
  o?: { bg?: boolean; sample?: boolean; px?: number }
): string {
  const opts = o || {};
  const id = 'l' + ++uid;
  const m = LETTERS[c.letter];
  const fillRule = m.fillRule ? ` fill-rule="${m.fillRule}"` : '';
  const thread = mixColor(c.accent, '#ffffff', 0.55);
  const bg = opts.bg !== false;
  const ink = mixColor(c.body, '#000000', 0.62);

  let defs = `<clipPath id="${id}-c"><path d="${m.path}"${fillRule}/></clipPath>`;
  const [ox, oy, orot] = m.ornPos;
  const orn = (col: string, fill: boolean) =>
    c.orn === 'nenhum'
      ? ''
      : `<g transform="translate(${ox},${oy}) rotate(${orot})" clip-path="url(#${id}-c)">${ornament(c.orn, col, fill)}</g>`;

  let back = '';
  let art = '';

  if (style === 'feltro' || style === 'papel') {
    const felt = style === 'feltro';
    defs += texF(
      id + '-t',
      felt
        ? { f: 1.05, ss: 1.15, disp: 1.4, dx: 0.7, dy: 1.5, sd: 1.1, op: 0.34, seed: 2 }
        : { f: 0.5, ss: 0.5, disp: 0, dx: 2.0, dy: 2.8, sd: 0, op: 0.25, seed: 5 }
    );
    art += `<path d="${m.path}"${fillRule} fill="${c.body}" filter="url(#${id}-t)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.34" filter="url(#${id}-t)"/></g>`;
    if (felt && c.stitch) {
      art += `<path d="${m.path}"${fillRule} fill="none" stroke="${thread}" stroke-width="3.2" stroke-dasharray="5 3.4" stroke-linecap="round" clip-path="url(#${id}-c)"/>`;
    }
    art += `<g filter="url(#${id}-t)">${orn(felt ? thread : mixColor(c.accent, '#ffffff', 0.45), !felt)}</g>`;
    if (bg) {
      if (felt) {
        defs += grainF(id + '-g', '0.35 0.6', 0.7);
        back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#dcd3c1" filter="url(#${id}-g)"/>`;
      } else {
        defs += grainF(id + '-g', '0.9', 0.5);
        back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.body, '#ffffff', 0.82)}" filter="url(#${id}-g)"/>`;
      }
    }
  } else if (style === 'aquarela') {
    defs += `<filter id="${id}-wf" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.4 1.25" result="ga"/><feComposite in="d" in2="ga" operator="in" result="gr"/><feMorphology in="d" operator="erode" radius="2.0" result="e"/><feComposite in="d" in2="e" operator="out" result="edge"/><feGaussianBlur in="edge" stdDeviation=".9" result="eb"/><feMerge><feMergeNode in="gr"/><feMergeNode in="eb"/></feMerge></filter>`;
    defs += `<filter id="${id}-b" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.8"/></filter>`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}" fill-opacity="0.86" filter="url(#${id}-wf)" style="mix-blend-mode:multiply"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.45" filter="url(#${id}-wf)"/></g>`;
    art += `<path d="${m.path}"${fillRule} filter="url(#${id}-b)" opacity=".6" fill="none" stroke="${ink}" stroke-width="1.2"/>`;
    art += `<g filter="url(#${id}-b)" opacity=".7">${orn(mixColor(c.shadow, '#000000', 0.25), false)}</g>`;
    if (bg) {
      defs += grainF(id + '-g', '0.9', 0.5);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f6f1e6" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'linha') {
    defs += `<filter id="${id}-b" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4"/></filter>`;
    const hatch = (n: string, col: string, gap: number, w: number) =>
      `<pattern id="${id}-${n}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${n === 'h1' ? 40 : -35})"><line x1="0" y1="0" x2="0" y2="${gap}" stroke="${col}" stroke-width="${w}"/></pattern>`;
    defs += hatch('h1', c.body, 4.4, 1.3) + hatch('h2', c.shadow, 5.6, 0.9);
    art += `<g filter="url(#${id}-b)" stroke-linejoin="round" stroke-linecap="round">`;
    art += `<path d="${m.path}"${fillRule} fill="#faf8f2"/>`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}" fill-opacity="0.22"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-h1)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="url(#${id}-h2)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${ink}" stroke-width="2.5"/>`;
    art += orn('#fbf8ee', false);
    art += `</g>`;
    if (bg) back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#faf8f2"/>`;
  } else if (style === 'neon') {
    const glowCol = mixColor(c.accent, '#ffffff', 0.25);
    const tubeCol = mixColor(c.body, '#ffffff', 0.42);
    defs += `<filter id="${id}-glow" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b1"/><feGaussianBlur in="SourceGraphic" stdDeviation="7.5" result="b2"/><feMerge><feMergeNode in="b2"/><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    art += `<path d="${m.path}"${fillRule} fill="${mixColor(c.body, '#0a0d1c', 0.78)}"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.body}" fill-opacity="0.28"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${glowCol}" stroke-width="6.5" stroke-linejoin="round" filter="url(#${id}-glow)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${tubeCol}" stroke-width="3.2" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="1.3" stroke-linejoin="round" opacity="0.9"/>`;
    art += `<g filter="url(#${id}-glow)">${orn('#ffffff', false)}</g>`;
    if (bg) {
      defs += `<radialGradient id="${id}-nbg" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="${mixColor(c.body, '#10142a', 0.72)}"/><stop offset="100%" stop-color="#0a0c18"/></radialGradient>`;
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="url(#${id}-nbg)"/>`;
    }
  } else if (style === 'steampunk') {
    const brass = '#d79b43';
    const copper = mixColor(c.body, '#a85a2a', 0.45);
    const darkBronze = '#4d2e16';
    defs += `<linearGradient id="${id}-spg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f1c676"/><stop offset="48%" stop-color="${copper}"/><stop offset="100%" stop-color="#6b3e1b"/></linearGradient>`;
    defs += `<pattern id="${id}-gears" width="38" height="38" patternUnits="userSpaceOnUse"><circle cx="19" cy="19" r="10" fill="none" stroke="#f3cf8a" stroke-width="2" stroke-dasharray="3 2.5" opacity="0.34"/><circle cx="19" cy="19" r="4" fill="none" stroke="#f3cf8a" stroke-width="1.5" opacity="0.34"/></pattern>`;
    defs += texF(id + '-spt', { f: 0.75, ss: 0.9, disp: 0, dx: 1.4, dy: 2.2, sd: 1.0, op: 0.32, seed: 8 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-spg)" filter="url(#${id}-spt)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-gears)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${darkBronze}" fill-opacity="0.22"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${darkBronze}" stroke-width="4.2" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${brass}" stroke-width="2" stroke-linejoin="round"/>`;
    // Brass rivets along inner rim
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffe4a3" stroke-width="2.6" stroke-dasharray="1 10" stroke-linecap="round" clip-path="url(#${id}-c)"/>`;
    art += orn('#f4d28c', false);
    if (bg) {
      defs += grainF(id + '-g', '0.55', 0.55);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#e5d7be" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'aurora') {
    defs += `<linearGradient id="${id}-aur" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#38ef7d"/><stop offset="35%" stop-color="#22d3ee"/><stop offset="70%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ec4899"/></linearGradient>`;
    defs += `<linearGradient id="${id}-aur2" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="${c.body}" stop-opacity="0.35"/><stop offset="50%" stop-color="#ffffff" stop-opacity="0.25"/><stop offset="100%" stop-color="#67e8f9" stop-opacity="0.45"/></linearGradient>`;
    defs += `<filter id="${id}-ag" x="-12%" y="-12%" width="124%" height="124%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#38bdf8" flood-opacity="0.42"/></filter>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-aur)" filter="url(#${id}-ag)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="url(#${id}-aur2)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="2.4" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      defs += `<linearGradient id="${id}-abg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient>`;
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="url(#${id}-abg)"/><circle cx="42" cy="36" r="1.8" fill="#fff" opacity="0.7"/><circle cx="198" cy="48" r="2.2" fill="#a5f3fc" opacity="0.8"/><circle cx="28" cy="156" r="1.5" fill="#fff" opacity="0.6"/><circle cx="212" cy="144" r="1.8" fill="#f9a8d4" opacity="0.7"/>`;
    }
  } else if (style === 'shabby') {
    const pastel = mixColor(c.body, '#fff5f0', 0.46);
    const softCream = '#fffaf3';
    const roseTint = mixColor(c.accent, '#ffffff', 0.52);
    defs += `<pattern id="${id}-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.7" fill="${softCream}" opacity="0.65"/><circle cx="12" cy="12" r="1.3" fill="${roseTint}" opacity="0.6"/></pattern>`;
    defs += texF(id + '-sh', { f: 0.85, ss: 0.65, disp: 0.7, dx: 1.2, dy: 2.0, sd: 1.2, op: 0.2, seed: 4 });
    art += `<path d="${m.path}"${fillRule} fill="${pastel}" filter="url(#${id}-sh)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-dots)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${roseTint}" fill-opacity="0.35"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${softCream}" stroke-width="4.5" stroke-dasharray="10 3 4 3" stroke-linecap="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#b59d8d', 0.55)}" stroke-width="1.4" stroke-dasharray="2.5 4" stroke-linecap="round"/>`;
    art += orn(softCream, true);
    if (bg) {
      defs += grainF(id + '-g', '0.7', 0.45);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#faf2ea" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'cartoon') {
    const comicInk = '#15181a';
    art += `<g transform="translate(5,5)"><path d="${m.path}"${fillRule} fill="${comicInk}" opacity="0.28"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.shadow}" fill-opacity="0.28"/></g>`;
    // Bold comic highlight gloss along top edge
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="11" opacity="0.32" transform="translate(-4,-5)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${comicInk}" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.accent, '#ffffff', 0.82)}"/><circle cx="120" cy="100" r="94" fill="#ffffff" opacity="0.58"/>`;
    }
  } else if (style === 'synthwave') {
    defs += `<linearGradient id="${id}-swg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ff2e93"/><stop offset="48%" stop-color="#ff7b29"/><stop offset="100%" stop-color="#ffe600"/></linearGradient>`;
    defs += `<pattern id="${id}-scan" width="10" height="8" patternUnits="userSpaceOnUse"><rect x="0" y="5" width="10" height="3" fill="#1b0a33" opacity="0.45"/></pattern>`;
    defs += `<filter id="${id}-swglow" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#22d3ee" flood-opacity="0.85"/></filter>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-swg)"/>`;
    art += `<g clip-path="url(#${id}-c)"><rect x="0" y="102" width="240" height="100" fill="url(#${id}-scan)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#22d3ee" stroke-width="3.4" stroke-linejoin="round" filter="url(#${id}-swglow)"/>`;
    art += orn('#22d3ee', false);
    if (bg) {
      defs += `<linearGradient id="${id}-swbg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#17082e"/><stop offset="68%" stop-color="#2e1065"/><stop offset="100%" stop-color="#4c0d52"/></linearGradient>`;
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="url(#${id}-swbg)"/><line x1="-8" y1="158" x2="248" y2="158" stroke="#ec4899" stroke-width="1" opacity="0.45"/><line x1="-8" y1="176" x2="248" y2="176" stroke="#ec4899" stroke-width="1" opacity="0.55"/><line x1="-8" y1="196" x2="248" y2="196" stroke="#ec4899" stroke-width="1.2" opacity="0.65"/>`;
    }
  } else if (style === 'artepop') {
    const popShadow = '#111111';
    const popDotsCol = mixColor(c.shadow, '#111111', 0.25);
    defs += `<pattern id="${id}-benday" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="${popDotsCol}" opacity="0.48"/></pattern>`;
    art += `<g transform="translate(6,6)"><path d="${m.path}"${fillRule} fill="${popShadow}"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-benday)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="#ffe135" fill-opacity="0.48"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${popShadow}" stroke-width="4.6" stroke-linejoin="round"/>`;
    art += orn('#ffe135', true);
    if (bg) {
      defs += `<pattern id="${id}-bgdots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2" fill="#f59e0b" opacity="0.32"/></pattern>`;
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fff29c"/><rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="url(#${id}-bgdots)"/>`;
    }
  } else if (style === 'massinha') {
    const clayHi = mixColor(c.accent, '#ffffff', 0.45);
    const clayDeep = mixColor(c.shadow, '#1c1410', 0.28);
    defs += texF(id + '-clay', { f: 0.28, ss: 1.55, disp: 1.6, dx: 2.2, dy: 3.8, sd: 2.0, op: 0.28, seed: 11 });
    art += `<g filter="url(#${id}-clay)">`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="${clayDeep}" stroke-width="12" opacity="0.42" transform="translate(-3,-4)"/></g>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="${clayHi}" stroke-width="11" opacity="0.58" transform="translate(4,5)"/></g>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.32"/></g>`;
    art += `</g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#000000', 0.25)}" stroke-width="1.8" stroke-linejoin="round"/>`;
    art += orn(clayHi, true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4efe6"/>`;
    }
  } else if (style === 'giz_cera') {
    const waxLight = mixColor(c.body, '#ffffff', 0.22);
    defs += `<filter id="${id}-wax" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="3" seed="6" result="wn"/><feDisplacementMap in="SourceGraphic" in2="wn" scale="3.6" result="wd"/><feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="14" result="wg"/><feColorMatrix in="wg" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.35 1.38" result="wmask"/><feComposite in="wd" in2="wmask" operator="in"/></filter>`;
    defs += `<pattern id="${id}-waxstr" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><line x1="0" y1="3" x2="12" y2="3" stroke="${c.shadow}" stroke-width="2.1" opacity="0.42"/><line x1="0" y1="9" x2="12" y2="9" stroke="${waxLight}" stroke-width="1.6" opacity="0.55"/></pattern>`;
    art += `<g filter="url(#${id}-wax)">`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-waxstr)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.34"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#111111', 0.35)}" stroke-width="3.2" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn(mixColor(c.accent, '#ffffff', 0.35), false);
    if (bg) {
      defs += grainF(id + '-g', '0.85', 0.45);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#faf6ea" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'lapis_cor') {
    const pencilBase = mixColor(c.body, '#ffffff', 0.56);
    defs += `<filter id="${id}-pen" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" seed="9" result="pn"/><feDisplacementMap in="SourceGraphic" in2="pn" scale="1.9"/></filter>`;
    defs += `<pattern id="${id}-hatchA" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(42)"><line x1="0" y1="0" x2="0" y2="6" stroke="${c.body}" stroke-width="1.35" opacity="0.62"/></pattern>`;
    defs += `<pattern id="${id}-hatchB" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><line x1="0" y1="0" x2="0" y2="8" stroke="${c.shadow}" stroke-width="1.05" opacity="0.45"/></pattern>`;
    art += `<g filter="url(#${id}-pen)">`;
    art += `<path d="${m.path}"${fillRule} fill="${pencilBase}"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-hatchA)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="url(#${id}-hatchB)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#1c211f', 0.32)}" stroke-width="2.1" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${c.body}" stroke-width="1.1" stroke-dasharray="14 3" opacity="0.7" transform="translate(1,-1)"/>`;
    art += `</g>`;
    art += orn(c.shadow, false);
    if (bg) {
      defs += grainF(id + '-g', '0.9', 0.4);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fbf9f3" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'guache') {
    const brushLight = mixColor(c.accent, '#ffffff', 0.32);
    defs += `<filter id="${id}-gou" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="17" result="gn"/><feDisplacementMap in="SourceGraphic" in2="gn" scale="4.4" result="gd"/><feDropShadow in="gd" dx="1.5" dy="2.5" stdDeviation="1.4" flood-color="#1a1410" flood-opacity="0.24"/></filter>`;
    art += `<g filter="url(#${id}-gou)">`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M20,65 Q120,42 225,72 L225,112 Q120,86 20,108 Z" fill="${brushLight}" opacity="0.62"/><path d="${m.accentBand}" fill="${c.shadow}" fill-opacity="0.42"/><path d="M35,148 Q125,134 215,154" fill="none" stroke="${c.accent}" stroke-width="16" stroke-linecap="round" opacity="0.55"/></g>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      defs += grainF(id + '-g', '0.8', 0.45);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4efe5" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'trico') {
    const yarnHi = mixColor(c.accent, '#ffffff', 0.42);
    const yarnDark = mixColor(c.shadow, '#000000', 0.22);
    defs += `<filter id="${id}-wool" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.58" numOctaves="3" seed="21" result="wn"/><feDisplacementMap in="SourceGraphic" in2="wn" scale="2.8" result="wd"/><feDropShadow in="wd" dx="1" dy="2.2" stdDeviation="1.4" flood-color="#1a1410" flood-opacity="0.28"/></filter>`;
    defs += `<pattern id="${id}-knit" width="14" height="12" patternUnits="userSpaceOnUse"><rect width="14" height="12" fill="${c.body}"/><path d="M1,1 L7,9 L13,1" fill="none" stroke="${yarnDark}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M1,1 L7,9 L13,1" fill="none" stroke="${yarnHi}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,-1)"/></pattern>`;
    art += `<g filter="url(#${id}-wool)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-knit)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.22"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${yarnDark}" stroke-width="3.6" stroke-dasharray="4 3" stroke-linecap="round"/>`;
    art += `</g>`;
    art += orn('#fffaf0', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#efe9dd"/>`;
    }
  } else if (style === 'bordado') {
    const sheen = mixColor(c.accent, '#ffffff', 0.48);
    const deep = mixColor(c.shadow, '#1a1410', 0.25);
    defs += `<pattern id="${id}-satin" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><rect width="8" height="8" fill="${c.body}"/><line x1="0" y1="2" x2="8" y2="2" stroke="${sheen}" stroke-width="2.1" opacity="0.58"/><line x1="0" y1="6" x2="8" y2="6" stroke="${c.shadow}" stroke-width="1.5" opacity="0.45"/></pattern>`;
    defs += texF(id + '-emb', { f: 0.8, ss: 0.85, disp: 0.8, dx: 1.2, dy: 2.0, sd: 1.0, op: 0.26, seed: 12 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-satin)" filter="url(#${id}-emb)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.22"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${deep}" stroke-width="4.4" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${sheen}" stroke-width="3.2" stroke-dasharray="6 2.5" stroke-linecap="round"/>`;
    art += orn('#fff8eb', true);
    if (bg) {
      defs += grainF(id + '-g', '0.75', 0.5);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4eee2" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'madeira') {
    const woodBase = mixColor(c.body, '#8c5327', 0.65);
    const woodDark = '#4a260d';
    const woodLight = mixColor(c.accent, '#deb075', 0.62);
    defs += `<pattern id="${id}-woodg" width="72" height="32" patternUnits="userSpaceOnUse"><rect width="72" height="32" fill="${woodBase}"/><path d="M0,7 Q18,2 36,7 T72,7 M0,16 Q22,22 44,16 T72,16 M0,26 Q18,21 38,26 T72,26" fill="none" stroke="${woodDark}" stroke-width="2.2" opacity="0.48"/><ellipse cx="42" cy="16" rx="9" ry="3.6" fill="none" stroke="${woodDark}" stroke-width="1.6" opacity="0.42"/><path d="M0,11 Q20,6 40,11 T72,11" fill="none" stroke="${woodLight}" stroke-width="1.3" opacity="0.38"/></pattern>`;
    defs += texF(id + '-carve', { f: 0.45, ss: 1.25, disp: 0, dx: 2.2, dy: 3.4, sd: 1.5, op: 0.34, seed: 3 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-woodg)" filter="url(#${id}-carve)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="${woodLight}" stroke-width="7" opacity="0.52" transform="translate(2.5,2.5)"/><path d="${m.path}"${fillRule} fill="none" stroke="${woodDark}" stroke-width="8" opacity="0.6" transform="translate(-2.5,-2.5)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${woodDark}" stroke-width="3.2" stroke-linejoin="round"/>`;
    art += orn('#f6d7a7', false);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#eee3d0"/>`;
    }
  } else if (style === 'ceramica') {
    const glazeHi = mixColor(c.accent, '#ffffff', 0.58);
    defs += `<linearGradient id="${id}-cer" x1="15%" y1="0%" x2="85%" y2="100%"><stop offset="0%" stop-color="${glazeHi}"/><stop offset="45%" stop-color="${c.body}"/><stop offset="100%" stop-color="${c.shadow}"/></linearGradient>`;
    defs += `<pattern id="${id}-crackle" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M0,18 L14,12 L24,24 L36,16 M18,0 L14,12 M24,24 L20,36" fill="none" stroke="#ffffff" stroke-width="0.9" opacity="0.32"/></pattern>`;
    defs += `<filter id="${id}-cerg" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.5" dy="3" stdDeviation="2.2" flood-color="#2c241e" flood-opacity="0.28"/></filter>`;
    art += `<g filter="url(#${id}-cerg)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-cer)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-crackle)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="8" opacity="0.45" transform="translate(-4,-5)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#d9b391" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4efe8"/>`;
    }
  } else if (style === 'vitral') {
    const lead = '#191d22';
    const g1 = mixColor(c.body, '#ffffff', 0.25);
    const g2 = mixColor(c.accent, '#fde047', 0.45);
    const g3 = mixColor(c.body, '#38bdf8', 0.42);
    defs += `<pattern id="${id}-vit" width="52" height="52" patternUnits="userSpaceOnUse"><polygon points="0,0 26,8 18,32 0,24" fill="${c.body}" stroke="${lead}" stroke-width="2.4"/><polygon points="26,8 52,0 52,26 30,28" fill="${g2}" stroke="${lead}" stroke-width="2.4"/><polygon points="0,24 18,32 10,52 0,52" fill="${g3}" stroke="${lead}" stroke-width="2.4"/><polygon points="18,32 30,28 52,26 42,52 10,52" fill="${g1}" stroke="${lead}" stroke-width="2.4"/><polygon points="26,8 30,28 18,32" fill="${c.shadow}" stroke="${lead}" stroke-width="2.4"/></pattern>`;
    defs += `<radialGradient id="${id}-vitglow" cx="50%" cy="42%" r="60%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.38"/><stop offset="100%" stop-color="#000000" stop-opacity="0.18"/></radialGradient>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-vit)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-vitglow)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${lead}" stroke-width="4.6" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#1f2530"/>`;
    }
  } else if (style === 'mosaico') {
    const grout = '#ebe6dc';
    const tileLight = mixColor(c.accent, '#ffffff', 0.45);
    defs += `<pattern id="${id}-mos" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="${grout}"/><rect x="1.5" y="1.5" width="11.5" height="11.5" rx="1.5" fill="${c.body}"/><rect x="15" y="1.5" width="11.5" height="11.5" rx="1.5" fill="${c.accent}"/><rect x="1.5" y="15" width="11.5" height="11.5" rx="1.5" fill="${tileLight}"/><rect x="15" y="15" width="11.5" height="11.5" rx="1.5" fill="${c.shadow}"/></pattern>`;
    defs += `<filter id="${id}-mosf" x="-6%" y="-6%" width="112%" height="112%"><feDropShadow dx="1.5" dy="2.5" stdDeviation="1.5" flood-color="#1a1410" flood-opacity="0.28"/></filter>`;
    art += `<g filter="url(#${id}-mosf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-mos)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#1c211f', 0.32)}" stroke-width="3.2" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4f0e8"/>`;
    }
  } else if (style === 'azulejo') {
    const cobalt = mixColor('#1e40af', c.body, 0.24);
    const cobaltLight = mixColor('#60a5fa', c.accent, 0.28);
    defs += `<pattern id="${id}-az" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#f8fbff"/><rect x="1" y="1" width="42" height="42" fill="none" stroke="${cobaltLight}" stroke-width="1" opacity="0.65"/><circle cx="22" cy="22" r="5" fill="${cobalt}"/><ellipse cx="22" cy="11" rx="3.4" ry="6.2" fill="${cobalt}" opacity="0.88"/><ellipse cx="22" cy="33" rx="3.4" ry="6.2" fill="${cobalt}" opacity="0.88"/><ellipse cx="11" cy="22" rx="6.2" ry="3.4" fill="${cobalt}" opacity="0.88"/><ellipse cx="33" cy="22" rx="6.2" ry="3.4" fill="${cobalt}" opacity="0.88"/><circle cx="0" cy="0" r="6" fill="none" stroke="${cobaltLight}" stroke-width="2.2"/><circle cx="44" cy="0" r="6" fill="none" stroke="${cobaltLight}" stroke-width="2.2"/><circle cx="0" cy="44" r="6" fill="none" stroke="${cobaltLight}" stroke-width="2.2"/><circle cx="44" cy="44" r="6" fill="none" stroke="${cobaltLight}" stroke-width="2.2"/></pattern>`;
    defs += `<filter id="${id}-azs" x="-8%" y="-8%" width="116%" height="116%"><feDropShadow dx="1.5" dy="2.8" stdDeviation="1.8" flood-color="#1e293b" flood-opacity="0.24"/></filter>`;
    art += `<g filter="url(#${id}-azs)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-az)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="7" opacity="0.55" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${cobalt}" stroke-width="3.6" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn(cobalt, true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#eef4fb"/>`;
    }
  } else if (style === 'marmore') {
    const stone = mixColor(c.body, '#f7f4ee', 0.72);
    const veinA = mixColor(c.shadow, '#64748b', 0.45);
    const veinB = mixColor(c.body, '#d4af37', 0.55);
    defs += `<pattern id="${id}-marb" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="${stone}"/><path d="M-10,28 Q26,12 58,42 T130,30" fill="none" stroke="${veinA}" stroke-width="2.6" opacity="0.45"/><path d="M-10,78 Q38,52 72,88 T130,74" fill="none" stroke="${veinA}" stroke-width="1.8" opacity="0.38"/><path d="M18,-10 Q48,40 24,84 T52,130" fill="none" stroke="${veinB}" stroke-width="1.3" opacity="0.52"/><path d="M74,-10 Q96,36 68,78 T98,130" fill="none" stroke="${veinA}" stroke-width="1.1" opacity="0.3"/></pattern>`;
    defs += `<filter id="${id}-marbf" x="-8%" y="-8%" width="116%" height="116%"><feDropShadow dx="1.5" dy="2.8" stdDeviation="2.0" flood-color="#1e2421" flood-opacity="0.22"/></filter>`;
    art += `<g filter="url(#${id}-marbf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-marb)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="8" opacity="0.52" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#94a3b8', 0.5)}" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn(veinB, true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#efece6"/>`;
    }
  } else if (style === 'cristal') {
    const cHi = mixColor(c.accent, '#ffffff', 0.72);
    const cMid = mixColor(c.body, '#e0f2fe', 0.25);
    const cDeep = mixColor(c.shadow, '#0f172a', 0.15);
    defs += `<pattern id="${id}-crys" width="48" height="48" patternUnits="userSpaceOnUse"><polygon points="0,0 24,0 14,22" fill="${cHi}" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.78"/><polygon points="24,0 48,0 32,24 14,22" fill="${cMid}" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.78"/><polygon points="48,0 48,26 32,24" fill="${c.accent}" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.78"/><polygon points="0,0 14,22 0,48" fill="${c.body}" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.78"/><polygon points="14,22 32,24 22,48 0,48" fill="${cDeep}" opacity="0.82" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.78"/><polygon points="32,24 48,26 48,48 22,48" fill="${cHi}" opacity="0.85" stroke="#ffffff" stroke-width="0.9" stroke-opacity="0.78"/></pattern>`;
    defs += `<filter id="${id}-crysg" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="${c.body}" flood-opacity="0.38"/></filter>`;
    art += `<g filter="url(#${id}-crysg)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-crys)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M62,48 L65,56 L73,59 L65,62 L62,70 L59,62 L51,59 L59,56 Z" fill="#ffffff" opacity="0.9"/><path d="M164,120 L166,126 L172,128 L166,130 L164,136 L162,130 L156,128 L162,126 Z" fill="#ffffff" opacity="0.85"/></g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#edf6fc"/>`;
    }
  } else if (style === 'dourado') {
    defs += `<linearGradient id="${id}-gold" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff8cc"/><stop offset="22%" stop-color="#f7cf46"/><stop offset="48%" stop-color="#b9770e"/><stop offset="72%" stop-color="#ffe782"/><stop offset="100%" stop-color="#8a5205"/></linearGradient>`;
    defs += `<linearGradient id="${id}-goldrim" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#7c4704"/><stop offset="50%" stop-color="#fff6bf"/><stop offset="100%" stop-color="#d49b24"/></linearGradient>`;
    defs += `<filter id="${id}-goldf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.5" dy="3" stdDeviation="2.2" flood-color="#452702" flood-opacity="0.34"/></filter>`;
    art += `<g filter="url(#${id}-goldf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-gold)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#fffbe0" stroke-width="7" opacity="0.58" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="url(#${id}-goldrim)" stroke-width="3.4" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#fffbe0', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f7f2e4"/>`;
    }
  } else if (style === 'cromado') {
    const tintTop = mixColor('#e2e8f0', c.accent, 0.16);
    const tintBot = mixColor('#64748b', c.body, 0.22);
    defs += `<linearGradient id="${id}-chrm" x1="0%" y1="0%" x2="12%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="28%" stop-color="${tintTop}"/><stop offset="48%" stop-color="#334155"/><stop offset="53%" stop-color="#0f172a"/><stop offset="72%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="${tintBot}"/></linearGradient>`;
    defs += `<filter id="${id}-chrmf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.5" dy="3" stdDeviation="2.2" flood-color="#0f172a" flood-opacity="0.34"/></filter>`;
    art += `<g filter="url(#${id}-chrmf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-chrm)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="6.5" opacity="0.65" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#e8edf2"/>`;
    }
  } else if (style === 'balao') {
    const balHi = mixColor(c.accent, '#ffffff', 0.68);
    const balDeep = mixColor(c.shadow, '#111111', 0.18);
    defs += `<radialGradient id="${id}-balg" cx="34%" cy="28%" r="72%"><stop offset="0%" stop-color="${balHi}"/><stop offset="48%" stop-color="${c.body}"/><stop offset="100%" stop-color="${balDeep}"/></radialGradient>`;
    defs += `<filter id="${id}-balf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="2" dy="4" stdDeviation="2.6" flood-color="#1a1410" flood-opacity="0.28"/></filter>`;
    art += `<g filter="url(#${id}-balf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-balg)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="11" opacity="0.54" transform="translate(-5,-6)"/><path d="${m.path}"${fillRule} fill="none" stroke="${balDeep}" stroke-width="9" opacity="0.38" transform="translate(5,6)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${balDeep}" stroke-width="1.8" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.body, '#ffffff', 0.86)}"/>`;
    }
  } else if (style === 'pelucia') {
    const furHi = mixColor(c.accent, '#ffffff', 0.42);
    defs += `<filter id="${id}-fur" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.62" numOctaves="3" seed="25" result="fn"/><feDisplacementMap in="SourceGraphic" in2="fn" scale="4.8" result="fd"/><feDiffuseLighting in="fn" lighting-color="#fff" surfaceScale="1.2" result="fl"><feDistantLight azimuth="45" elevation="60"/></feDiffuseLighting><feComposite in="fd" in2="fl" operator="arithmetic" k1="1.15" k2="0.1" k3="0" k4="0" result="ft"/><feComposite in="ft" in2="fd" operator="in" result="ftt"/><feDropShadow in="ftt" dx="1" dy="2.5" stdDeviation="1.8" flood-color="#1a1410" flood-opacity="0.28"/></filter>`;
    defs += `<radialGradient id="${id}-plushg" cx="45%" cy="38%" r="65%"><stop offset="0%" stop-color="${furHi}"/><stop offset="55%" stop-color="${c.body}"/><stop offset="100%" stop-color="${c.shadow}"/></radialGradient>`;
    art += `<g filter="url(#${id}-fur)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-plushg)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${furHi}" fill-opacity="0.28"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${c.shadow}" stroke-width="3.2" stroke-dasharray="2 3" stroke-linecap="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4efe8"/>`;
    }
  } else if (style === 'jeans') {
    const denimBase = mixColor(c.body, '#1e3a5f', 0.7);
    const denimThread = mixColor(denimBase, '#93c5fd', 0.35);
    const denimDark = '#172554';
    defs += `<pattern id="${id}-twill" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="${denimBase}"/><line x1="0" y1="2" x2="8" y2="2" stroke="${denimThread}" stroke-width="1.3" opacity="0.48"/><line x1="0" y1="6" x2="8" y2="6" stroke="${denimDark}" stroke-width="1.3" opacity="0.4"/></pattern>`;
    defs += `<radialGradient id="${id}-wash" cx="50%" cy="46%" r="55%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.2"/><stop offset="100%" stop-color="#0f172a" stop-opacity="0.22"/></radialGradient>`;
    defs += texF(id + '-jtex', { f: 0.9, ss: 0.7, disp: 0.7, dx: 1.2, dy: 2.2, sd: 1.1, op: 0.28, seed: 19 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-twill)" filter="url(#${id}-jtex)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-wash)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="5 3.2" stroke-linecap="round" clip-path="url(#${id}-c)"/>`;
    art += orn('#fbbf24', false);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#e8edf4"/>`;
    }
  } else if (style === 'glitter') {
    const glitHi = mixColor(c.accent, '#ffffff', 0.55);
    defs += `<linearGradient id="${id}-glbg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c.accent}"/><stop offset="50%" stop-color="${c.body}"/><stop offset="100%" stop-color="${c.shadow}"/></linearGradient>`;
    defs += `<pattern id="${id}-glit" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r="1.7" fill="#ffffff" opacity="0.9"/><circle cx="15" cy="4" r="1.4" fill="#fef08a" opacity="0.88"/><circle cx="21" cy="11" r="1.8" fill="${glitHi}" opacity="0.92"/><circle cx="8" cy="14" r="1.5" fill="${c.shadow}" opacity="0.6"/><circle cx="14" cy="19" r="1.9" fill="#ffffff" opacity="0.9"/><circle cx="3" cy="21" r="1.2" fill="#fef08a" opacity="0.85"/><polygon points="20,17 22,20 20,23 18,20" fill="#ffffff" opacity="0.88"/><polygon points="10,7 12,9 10,11 8,9" fill="#fef08a" opacity="0.85"/></pattern>`;
    defs += `<filter id="${id}-glf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1" dy="2.5" stdDeviation="2.2" flood-color="${c.shadow}" flood-opacity="0.35"/></filter>`;
    art += `<g filter="url(#${id}-glf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-glbg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-glit)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M68,46 L71,54 L79,57 L71,60 L68,68 L65,60 L57,57 L65,54 Z" fill="#ffffff"/><path d="M168,128 L170,134 L176,136 L170,138 L168,144 L166,138 L160,136 L166,134 Z" fill="#fef08a"/></g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.body, '#ffffff', 0.86)}"/>`;
    }
  } else if (style === 'holografico') {
    defs += `<linearGradient id="${id}-holo" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff85c0"/><stop offset="22%" stop-color="#ffe066"/><stop offset="45%" stop-color="#6ee7b7"/><stop offset="68%" stop-color="#60a5fa"/><stop offset="88%" stop-color="#c084fc"/><stop offset="100%" stop-color="#ff85c0"/></linearGradient>`;
    defs += `<linearGradient id="${id}-holosheen" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0"/><stop offset="44%" stop-color="#ffffff" stop-opacity="0.52"/><stop offset="56%" stop-color="#ffffff" stop-opacity="0.08"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.4"/></linearGradient>`;
    defs += `<filter id="${id}-holof" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="2.8" flood-color="#8b5cf6" flood-opacity="0.32"/></filter>`;
    art += `<g filter="url(#${id}-holof)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-holo)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-holosheen)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="3.0" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f1eefb"/>`;
    }
  } else if (style === 'adesivo') {
    defs += `<filter id="${id}-stkf" x="-14%" y="-14%" width="128%" height="128%"><feDropShadow dx="1.5" dy="3.5" stdDeviation="2.4" flood-color="#1a1f24" flood-opacity="0.28"/></filter>`;
    defs += `<linearGradient id="${id}-stkgloss" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/><stop offset="45%" stop-color="#ffffff" stop-opacity="0.06"/><stop offset="100%" stop-color="#000000" stop-opacity="0.1"/></linearGradient>`;
    art += `<g filter="url(#${id}-stkf)">`;
    art += `<path d="${m.path}"${fillRule} fill="#ffffff" stroke="#ffffff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.45"/><path d="${m.path}"${fillRule} fill="url(#${id}-stkgloss)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#1c211f', 0.35)}" stroke-width="2.2" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#edf1f5"/>`;
    }
  } else if (style === 'voxel') {
    const vLight = mixColor(c.accent, '#ffffff', 0.45);
    const vMid = c.body;
    const vDeep = mixColor(c.shadow, '#0f172a', 0.25);
    defs += `<pattern id="${id}-vox" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="${vMid}"/><polyline points="0,20 0,0 20,0" fill="none" stroke="${vLight}" stroke-width="1.8"/><polyline points="20,0 20,20 0,20" fill="none" stroke="${vDeep}" stroke-width="1.8"/><circle cx="10" cy="10" r="3.2" fill="${vLight}" opacity="0.48"/></pattern>`;
    art += `<g transform="translate(6,6)"><path d="${m.path}"${fillRule} fill="${vDeep}" stroke="${vDeep}" stroke-width="1.5" stroke-linejoin="round"/></g>`;
    art += `<g transform="translate(3,3)"><path d="${m.path}"${fillRule} fill="${c.shadow}"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-vox)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${vDeep}" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += orn(vLight, true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#eaf1f6"/>`;
    }
  } else if (style === 'rubberhose') {
    const hoseInk = '#181715';
    const vintageFill = mixColor(c.body, '#fff3d6', 0.58);
    const vintageShadow = mixColor(c.shadow, '#2e261f', 0.38);
    defs += `<pattern id="${id}-rhdots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="${vintageShadow}" opacity="0.2"/></pattern>`;
    art += `<g transform="translate(4,5)"><path d="${m.path}"${fillRule} fill="${hoseInk}" opacity="0.32"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="${vintageFill}"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-rhdots)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.body}" fill-opacity="0.28"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${hoseInk}" stroke-width="6.0" stroke-linejoin="round" stroke-linecap="round"/>`;
    art += orn('#fff8e6', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4ebd8"/><circle cx="120" cy="100" r="88" fill="#fbf6e8" opacity="0.72"/>`;
    }
  } else if (style === 'kawaii') {
    const kawBase = mixColor(c.body, '#ffffff', 0.42);
    const kawTop = mixColor(c.accent, '#ffffff', 0.64);
    const kawBorder = '#5c3d38';
    defs += `<linearGradient id="${id}-kawg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${kawTop}"/><stop offset="100%" stop-color="${kawBase}"/></linearGradient>`;
    defs += `<pattern id="${id}-kawpat" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="8" cy="10" r="2.2" fill="#ffffff" opacity="0.58"/><path d="M22,20 C22,18 25,18 25,20 C25,18 28,18 28,20 C28,23 25,25 25,25 C25,25 22,23 22,20 Z" fill="#ffffff" opacity="0.52"/></pattern>`;
    defs += `<filter id="${id}-kawf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#b5838d" flood-opacity="0.28"/></filter>`;
    art += `<g filter="url(#${id}-kawf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-kawg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-kawpat)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="8" opacity="0.55" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${kawBorder}" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fff4f7"/>`;
    }
  } else if (style === 'quadrinhos') {
    const inkBlack = '#111111';
    defs += `<pattern id="${id}-comic" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="5" cy="5" r="2.4" fill="${c.shadow}" opacity="0.45"/></pattern>`;
    defs += `<pattern id="${id}-hatchc" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="8" stroke="${inkBlack}" stroke-width="1.3" opacity="0.22"/></pattern>`;
    art += `<g transform="translate(7,7)"><path d="${m.path}"${fillRule} fill="${inkBlack}"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-comic)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.42"/><path d="${m.accentBand}" fill="url(#${id}-hatchc)"/><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="9" opacity="0.48" transform="translate(-4,-5)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${inkBlack}" stroke-width="5.0" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#eef5fc"/>`;
    }
  } else if (style === 'cordel') {
    const paper = '#f5ead2';
    const woodInk = '#1a1715';
    defs += `<filter id="${id}-xilo" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency="0.16" numOctaves="2" seed="31" result="xn"/><feDisplacementMap in="SourceGraphic" in2="xn" scale="2.8"/></filter>`;
    defs += `<pattern id="${id}-gouge" width="24" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><rect width="24" height="16" fill="${woodInk}"/><path d="M1,4 L18,4 M4,9 L23,9 M0,14 L14,14" stroke="${paper}" stroke-width="1.8" stroke-linecap="round" opacity="0.82"/></pattern>`;
    art += `<g filter="url(#${id}-xilo)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-gouge)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.body}" fill-opacity="0.32"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${woodInk}" stroke-width="3.6" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn(paper, false);
    if (bg) {
      defs += grainF(id + '-g', '0.85', 0.5);
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${paper}" filter="url(#${id}-g)"/>`;
    }
  } else if (style === 'grafite') {
    const sprayEdge = mixColor(c.accent, '#ffffff', 0.35);
    defs += `<linearGradient id="${id}-grf" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c.accent}"/><stop offset="52%" stop-color="${c.body}"/><stop offset="100%" stop-color="${c.shadow}"/></linearGradient>`;
    defs += `<filter id="${id}-spray" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="15" result="sn"/><feDisplacementMap in="SourceGraphic" in2="sn" scale="4.5"/></filter>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${c.accent}" stroke-width="12" opacity="0.35" filter="url(#${id}-spray)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-grf)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M58,150 Q62,175 66,150 M115,156 Q120,185 125,156 M162,148 Q166,174 170,148" fill="${c.accent}" opacity="0.65"/><path d="${m.path}"${fillRule} fill="none" stroke="${sprayEdge}" stroke-width="6" opacity="0.55" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#111315" stroke-width="5.2" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="18 10" opacity="0.82"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#e5e7eb"/>`;
    }
  } else if (style === 'colagem') {
    const newsprint = '#f4efe2';
    defs += `<filter id="${id}-torn" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="3" seed="22" result="cn"/><feDisplacementMap in="SourceGraphic" in2="cn" scale="3.6" result="cd"/><feDropShadow in="cd" dx="1.8" dy="3.0" stdDeviation="1.8" flood-color="#1a1410" flood-opacity="0.28"/></filter>`;
    defs += `<pattern id="${id}-news" width="44" height="22" patternUnits="userSpaceOnUse"><rect width="44" height="22" fill="${newsprint}"/><line x1="3" y1="5" x2="38" y2="5" stroke="#9ca3af" stroke-width="2" opacity="0.55"/><line x1="3" y1="11" x2="30" y2="11" stroke="#9ca3af" stroke-width="2" opacity="0.45"/><line x1="3" y1="17" x2="40" y2="17" stroke="#9ca3af" stroke-width="2" opacity="0.55"/></pattern>`;
    art += `<g filter="url(#${id}-torn)">`;
    art += `<g transform="rotate(-3.5 120 100) translate(-4,3)"><path d="${m.path}"${fillRule} fill="${c.accent}"/></g>`;
    art += `<g transform="rotate(2.8 120 100) translate(4,4)"><path d="${m.path}"${fillRule} fill="url(#${id}-news)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="url(#${id}-news)" fill-opacity="0.88"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="10 4" opacity="0.82"/>`;
    art += `</g>`;
    art += orn(c.shadow, true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#ede8dd"/>`;
    }
  } else if (style === 'blueprint') {
    const bpDeep = '#134074';
    const bpMid = '#1b5599';
    const bpGrid = '#60a5fa';
    defs += `<radialGradient id="${id}-bpg" cx="50%" cy="50%" r="68%"><stop offset="0%" stop-color="${bpMid}"/><stop offset="100%" stop-color="${bpDeep}"/></radialGradient>`;
    defs += `<pattern id="${id}-bgrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20,0 L0,0 0,20" fill="none" stroke="${bpGrid}" stroke-width="0.8" opacity="0.45"/><circle cx="0" cy="0" r="1.1" fill="#ffffff" opacity="0.55"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-bpg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-bgrid)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#93c5fd" stroke-width="5.2" stroke-dasharray="6 4" opacity="0.45"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round"/>`;
    art += orn('#ffffff', false);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#0f3460"/><rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="url(#${id}-bgrid)"/>`;
    }
  } else if (style === 'circuito') {
    const pcbBase = mixColor(c.body, '#0c2720', 0.65);
    const trace = '#34d399';
    const goldPad = '#fbbf24';
    defs += `<pattern id="${id}-pcb" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${pcbBase}"/><path d="M0,10 L14,10 L20,16 L32,16 M12,40 L12,26 L24,26 L30,20 L40,20 M28,0 L28,10" fill="none" stroke="${trace}" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/><circle cx="32" cy="16" r="2.6" fill="${goldPad}"/><circle cx="12" cy="26" r="2.4" fill="${goldPad}"/><circle cx="28" cy="10" r="2.2" fill="#38bdf8"/></pattern>`;
    defs += `<filter id="${id}-pcbf" x="-8%" y="-8%" width="116%" height="116%"><feDropShadow dx="1.5" dy="3" stdDeviation="2" flood-color="#051310" flood-opacity="0.38"/></filter>`;
    art += `<g filter="url(#${id}-pcbf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-pcb)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#94a3b8" stroke-width="4.4" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${goldPad}" stroke-width="2.2" stroke-dasharray="1 13" stroke-linecap="round" clip-path="url(#${id}-c)"/>`;
    art += `</g>`;
    art += orn('#38bdf8', false);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#0e1b18"/>`;
    }
  } else if (style === 'tiedye') {
    defs += `<radialGradient id="${id}-tdg" cx="48%" cy="46%" r="65%"><stop offset="0%" stop-color="#fff59d"/><stop offset="18%" stop-color="#ff6b9d"/><stop offset="36%" stop-color="#ffd166"/><stop offset="54%" stop-color="#34d399"/><stop offset="72%" stop-color="#38bdf8"/><stop offset="90%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ff5d8f"/></radialGradient>`;
    defs += `<filter id="${id}-tdf" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="27" result="tn"/><feDisplacementMap in="SourceGraphic" in2="tn" scale="6.5" result="td"/><feDropShadow in="td" dx="1" dy="2.5" stdDeviation="1.8" flood-color="#1a1410" flood-opacity="0.22"/></filter>`;
    art += `<g filter="url(#${id}-tdf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-tdg)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M120,100 Q150,55 190,45 M120,100 Q70,60 45,40 M120,100 Q165,130 195,165 M120,100 Q75,140 45,170" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" opacity="0.48"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#1c211f', 0.28)}" stroke-width="2.2" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f8f5fb"/>`;
    }
  } else if (style === 'poa_xadrez') {
    const stripeCol = mixColor(c.accent, '#ffffff', 0.35);
    defs += `<pattern id="${id}-polka" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="${c.body}"/><circle cx="5" cy="5" r="3.4" fill="#ffffff" opacity="0.88"/><circle cx="15" cy="15" r="3.4" fill="#ffffff" opacity="0.88"/></pattern>`;
    defs += `<pattern id="${id}-plaid" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#ffffff"/><rect x="0" y="0" width="11" height="22" fill="${c.accent}" fill-opacity="0.45"/><rect x="0" y="0" width="22" height="11" fill="${c.body}" fill-opacity="0.45"/><line x1="5.5" y1="0" x2="5.5" y2="22" stroke="${c.shadow}" stroke-width="1" opacity="0.4"/><line x1="0" y1="5.5" x2="22" y2="5.5" stroke="${c.shadow}" stroke-width="1" opacity="0.4"/></pattern>`;
    defs += `<pattern id="${id}-candystr" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="${c.shadow}"/><rect width="6" height="12" fill="${stripeCol}"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-polka)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="url(#${id}-plaid)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="url(#${id}-candystr)" stroke-width="5.2" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#1c211f', 0.3)}" stroke-width="1.8" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.body, '#ffffff', 0.86)}"/>`;
    }
  } else if (style === 'massinha_digitais') {
    const clayHi = mixColor(c.accent, '#ffffff', 0.48);
    const printCol = mixColor(c.shadow, '#1c1410', 0.3);
    defs += texF(id + '-cdig', { f: 0.34, ss: 1.5, disp: 1.5, dx: 2.0, dy: 3.6, sd: 1.8, op: 0.28, seed: 13 });
    defs += `<pattern id="${id}-fp" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx="23" cy="23" r="4" fill="none" stroke="${printCol}" stroke-width="1.2" opacity="0.34"/><circle cx="23" cy="23" r="8.5" fill="none" stroke="${printCol}" stroke-width="1.15" stroke-dasharray="16 3" opacity="0.32"/><circle cx="23" cy="23" r="13" fill="none" stroke="${printCol}" stroke-width="1.1" stroke-dasharray="22 4" opacity="0.28"/><circle cx="23" cy="23" r="17.5" fill="none" stroke="${printCol}" stroke-width="1.0" stroke-dasharray="18 5" opacity="0.24"/></pattern>`;
    art += `<g filter="url(#${id}-cdig)">`;
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-fp)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="${clayHi}" stroke-width="10" opacity="0.52" transform="translate(3,4)"/></g>`;
    art += `</g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${printCol}" stroke-width="1.8" stroke-linejoin="round"/>`;
    art += orn(clayHi, true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4efe5"/>`;
    }
  } else if (style === 'gelo') {
    const iceTop = '#f0f9ff';
    const iceMid = mixColor('#7dd3fc', c.accent, 0.22);
    const iceDeep = mixColor('#0284c7', c.body, 0.24);
    defs += `<linearGradient id="${id}-iceg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${iceTop}"/><stop offset="48%" stop-color="${iceMid}"/><stop offset="100%" stop-color="${iceDeep}"/></linearGradient>`;
    defs += `<pattern id="${id}-frost" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M8,10 L18,18 L12,28 M28,6 L24,18 L38,24 M14,36 L26,32 L34,42" fill="none" stroke="#ffffff" stroke-width="1.3" opacity="0.55"/><circle cx="34" cy="12" r="2.2" fill="#ffffff" opacity="0.52"/><circle cx="16" cy="22" r="1.5" fill="#ffffff" opacity="0.6"/></pattern>`;
    defs += `<filter id="${id}-icef" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1" dy="3" stdDeviation="2.6" flood-color="#0369a1" flood-opacity="0.3"/></filter>`;
    art += `<g filter="url(#${id}-icef)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-iceg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-frost)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="9" opacity="0.65" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#bae6fd" stroke-width="3.0" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#e6f5fd"/>`;
    }
  } else if (style === 'mel') {
    defs += `<linearGradient id="${id}-hon" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fef08a"/><stop offset="38%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>`;
    defs += `<filter id="${id}-honf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1" dy="3" stdDeviation="2.2" flood-color="#78350f" flood-opacity="0.32"/></filter>`;
    art += `<g filter="url(#${id}-honf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-hon)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M-8,18 L248,18 L248,54 Q212,76 196,46 Q178,94 158,50 Q138,88 120,48 Q98,96 80,52 Q56,82 38,48 Q16,78 -8,50 Z" fill="#fde047" opacity="0.88"/><path d="${m.path}"${fillRule} fill="none" stroke="#fffbeb" stroke-width="8" opacity="0.48" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#92400e" stroke-width="2.4" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += `<circle cx="72" cy="184" r="5" fill="#f59e0b" stroke="#92400e" stroke-width="1.2"/><circle cx="168" cy="186" r="4" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/>`;
    art += orn('#fffbeb', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fff8e1"/>`;
    }
  } else if (style === 'aquario') {
    defs += `<linearGradient id="${id}-aqg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#bae6fd"/><stop offset="45%" stop-color="#06b6d4"/><stop offset="100%" stop-color="#0e7490"/></linearGradient>`;
    defs += `<pattern id="${id}-fish" width="60" height="54" patternUnits="userSpaceOnUse"><circle cx="14" cy="12" r="2.2" fill="#ffffff" opacity="0.58"/><circle cx="48" cy="10" r="1.7" fill="#ffffff" opacity="0.55"/><circle cx="32" cy="44" r="2.0" fill="#ffffff" opacity="0.5"/><g transform="translate(26,24)"><ellipse cx="0" cy="0" rx="8" ry="4.8" fill="#fb923c"/><polygon points="-7,0 -13,-4 -13,4" fill="#f97316"/><circle cx="4" cy="-1" r="1.2" fill="#1c211f"/></g><g transform="translate(48,38) scale(-0.85,0.85)"><ellipse cx="0" cy="0" rx="8" ry="4.8" fill="#fde047"/><polygon points="-7,0 -13,-4 -13,4" fill="#eab308"/><circle cx="4" cy="-1" r="1.2" fill="#1c211f"/></g></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-aqg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-fish)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M10,162 Q120,150 230,162 L230,200 L10,200 Z" fill="#f6d58e" opacity="0.78"/><path d="M52,175 Q44,148 56,128 M182,175 Q192,150 178,125" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#e0f2fe" stroke-width="3.6" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#e0f7fa"/>`;
    }
  } else if (style === 'jardim_brotando') {
    const leafGreen = mixColor('#22c55e', c.body, 0.2);
    const deepGreen = '#15803d';
    defs += `<pattern id="${id}-jpat" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${leafGreen}"/><ellipse cx="10" cy="14" rx="5" ry="2.6" transform="rotate(-35 10 14)" fill="#86efac" opacity="0.72"/><ellipse cx="30" cy="28" rx="5" ry="2.6" transform="rotate(35 30 28)" fill="#16a34a" opacity="0.65"/><circle cx="26" cy="12" r="3.4" fill="#fef08a"/><circle cx="26" cy="12" r="1.5" fill="#f97316"/><circle cx="11" cy="31" r="3.4" fill="#fbcfe8"/><circle cx="11" cy="31" r="1.5" fill="#ec4899"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-jpat)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M20,154 Q120,138 220,154 L220,200 L20,200 Z" fill="${deepGreen}" opacity="0.58"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${deepGreen}" stroke-width="3.4" stroke-linejoin="round"/>`;
    art += `<circle cx="72" cy="34" r="5" fill="#f472b6"/><circle cx="72" cy="34" r="2.2" fill="#fde047"/><circle cx="166" cy="36" r="4.5" fill="#fb923c"/><circle cx="166" cy="36" r="2" fill="#ffffff"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#edf9ec"/>`;
    }
  } else if (style === 'ima') {
    const magHi = mixColor(c.accent, '#ffffff', 0.6);
    const magDeep = mixColor(c.shadow, '#111827', 0.25);
    defs += `<linearGradient id="${id}-mag" x1="20%" y1="0%" x2="80%" y2="100%"><stop offset="0%" stop-color="${magHi}"/><stop offset="42%" stop-color="${c.body}"/><stop offset="100%" stop-color="${c.shadow}"/></linearGradient>`;
    defs += `<filter id="${id}-magf" x="-12%" y="-12%" width="124%" height="124%"><feDropShadow dx="2.5" dy="5.0" stdDeviation="2.2" flood-color="#1e293b" flood-opacity="0.34"/></filter>`;
    art += `<g transform="translate(2.5,4.5)"><path d="${m.path}"${fillRule} fill="#374151"/></g>`;
    art += `<g filter="url(#${id}-magf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-mag)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="10" opacity="0.56" transform="translate(-4,-5)"/><path d="${m.path}"${fillRule} fill="none" stroke="${magDeep}" stroke-width="6" opacity="0.32" transform="translate(3,4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${magDeep}" stroke-width="2.0" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f1f5f9"/>`;
    }
  } else if (style === 'biscoito') {
    const doughTop = '#f6d196';
    const doughMid = '#dfa154';
    const crustEdge = '#9a581c';
    defs += `<linearGradient id="${id}-bisc" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${doughTop}"/><stop offset="55%" stop-color="${doughMid}"/><stop offset="100%" stop-color="#c37b31"/></linearGradient>`;
    defs += `<pattern id="${id}-chips" width="38" height="38" patternUnits="userSpaceOnUse"><circle cx="9" cy="11" r="3.2" fill="#4a2511"/><circle cx="27" cy="9" r="2.6" fill="#4a2511"/><circle cx="19" cy="28" r="3.4" fill="#4a2511"/><circle cx="32" cy="29" r="1.4" fill="#b45309" opacity="0.45"/><circle cx="6" cy="27" r="1.3" fill="#b45309" opacity="0.45"/></pattern>`;
    defs += texF(id + '-btex', { f: 0.65, ss: 0.9, disp: 1.4, dx: 1.5, dy: 3.0, sd: 1.5, op: 0.3, seed: 8 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-bisc)" filter="url(#${id}-btex)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-chips)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${crustEdge}" stroke-width="4.2" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#fff7ed" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round" clip-path="url(#${id}-c)"/>`;
    art += orn('#fff7ed', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fdf5e8"/>`;
    }
  } else if (style === 'slime') {
    const slHi = mixColor(c.accent, '#ffffff', 0.56);
    defs += `<linearGradient id="${id}-slg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${slHi}"/><stop offset="45%" stop-color="${c.body}"/><stop offset="100%" stop-color="${c.shadow}"/></linearGradient>`;
    defs += `<pattern id="${id}-slbub" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="10" cy="12" r="3.2" fill="#ffffff" opacity="0.42"/><circle cx="28" cy="24" r="2.2" fill="#ffffff" opacity="0.48"/><circle cx="18" cy="28" r="1.4" fill="#ffffff" opacity="0.52"/></pattern>`;
    defs += `<filter id="${id}-slf" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="19" result="sn"/><feDisplacementMap in="SourceGraphic" in2="sn" scale="3.4" result="sd"/><feDropShadow in="sd" dx="1.5" dy="3.5" stdDeviation="2.0" flood-color="${c.shadow}" flood-opacity="0.34"/></filter>`;
    art += `<g filter="url(#${id}-slf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-slg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-slbub)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="9" opacity="0.54" transform="translate(-4,-5)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${c.shadow}" stroke-width="2.4" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += `<ellipse cx="86" cy="183" rx="7" ry="4" fill="${c.body}"/><ellipse cx="152" cy="185" rx="5.5" ry="3.5" fill="${c.accent}"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.body, '#ffffff', 0.87)}"/>`;
    }
  } else if (style === 'arcoiris') {
    defs += `<linearGradient id="${id}-rbow" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ff595e"/><stop offset="18%" stop-color="#ff595e"/><stop offset="18%" stop-color="#ff924c"/><stop offset="36%" stop-color="#ff924c"/><stop offset="36%" stop-color="#ffca3a"/><stop offset="54%" stop-color="#ffca3a"/><stop offset="54%" stop-color="#8ac926"/><stop offset="72%" stop-color="#8ac926"/><stop offset="72%" stop-color="#1982c4"/><stop offset="86%" stop-color="#1982c4"/><stop offset="86%" stop-color="#6a4c93"/><stop offset="100%" stop-color="#6a4c93"/></linearGradient>`;
    defs += `<filter id="${id}-rbf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.5" dy="3.2" stdDeviation="2.2" flood-color="#1e293b" flood-opacity="0.25"/></filter>`;
    art += `<g filter="url(#${id}-rbf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-rbow)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="7" opacity="0.45" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#eff6ff"/>`;
    }
  } else if (style === 'lousa') {
    defs += `<filter id="${id}-chalk" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="10" result="cn"/><feDisplacementMap in="SourceGraphic" in2="cn" scale="2.2"/></filter>`;
    art += `<path d="${m.path}"${fillRule} fill="#1f3b2c"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#d97706" stroke-width="6.5" stroke-linejoin="round" opacity="0.7"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#f8fafc" stroke-width="3.2" stroke-dasharray="14 4" opacity="0.88" filter="url(#${id}-chalk)"/>`;
    art += orn('#fef08a', false);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#193024"/>`;
    }
  } else if (style === 'chocolate') {
    defs += `<linearGradient id="${id}-choc" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#7c4727"/><stop offset="50%" stop-color="#4e2914"/><stop offset="100%" stop-color="#2e1508"/></linearGradient>`;
    defs += `<pattern id="${id}-sprink" width="34" height="34" patternUnits="userSpaceOnUse"><rect x="6" y="7" width="7" height="2.6" rx="1.3" transform="rotate(30 9 8)" fill="#f472b6"/><rect x="21" y="10" width="7" height="2.6" rx="1.3" transform="rotate(-35 24 11)" fill="#38bdf8"/><rect x="12" y="24" width="7" height="2.6" rx="1.3" transform="rotate(15 15 25)" fill="#fde047"/><rect x="24" y="26" width="7" height="2.6" rx="1.3" transform="rotate(-55 27 27)" fill="#ffffff"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-choc)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-sprink)" clip-path="url(#${id}-c)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#b47b56" stroke-width="7" opacity="0.45" transform="translate(-3,-4)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#2e1508" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += orn('#fde68a', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f6ece4"/>`;
    }
  } else if (style === 'algodao_doce') {
    defs += `<linearGradient id="${id}-ccg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f9a8d4"/><stop offset="50%" stop-color="#fbcfe8"/><stop offset="100%" stop-color="#bae6fd"/></linearGradient>`;
    defs += `<filter id="${id}-ccf" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency="0.24" numOctaves="3" seed="16" result="cn"/><feDisplacementMap in="SourceGraphic" in2="cn" scale="5.5" result="cd"/><feDropShadow in="cd" dx="1" dy="3" stdDeviation="2" flood-color="#ec4899" flood-opacity="0.22"/></filter>`;
    art += `<g filter="url(#${id}-ccf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-ccg)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="10" opacity="0.58" transform="translate(-3,-4)"/></g>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fff5fa"/>`;
    }
  } else if (style === 'nuvem_fofa') {
    defs += `<linearGradient id="${id}-cldg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient>`;
    defs += `<filter id="${id}-cldf" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.0" result="d"/><feDropShadow in="d" dx="0" dy="4" stdDeviation="2.5" flood-color="#60a5fa" flood-opacity="0.3"/></filter>`;
    art += `<g filter="url(#${id}-cldf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-cldg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#93c5fd" stroke-width="3.0" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#60a5fa', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#bae6fd"/>`;
    }
  } else if (style === 'galaxia') {
    defs += `<radialGradient id="${id}-galg" cx="35%" cy="35%" r="75%"><stop offset="0%" stop-color="#c084fc"/><stop offset="42%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#0f172a"/></radialGradient>`;
    defs += `<pattern id="${id}-stars" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="7" cy="8" r="1.4" fill="#ffffff" opacity="0.9"/><circle cx="24" cy="6" r="1.0" fill="#fde047" opacity="0.85"/><circle cx="16" cy="24" r="1.7" fill="#a5f3fc" opacity="0.85"/><circle cx="30" cy="28" r="1.1" fill="#ffffff" opacity="0.75"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-galg)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-stars)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#e879f9" stroke-width="2.8" stroke-linejoin="round"/>`;
    art += orn('#fde047', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#0b1026"/>`;
    }
  } else if (style === 'confete') {
    defs += `<pattern id="${id}-conf" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#fffdf7"/><rect x="4" y="5" width="7" height="3.5" transform="rotate(25 7 7)" fill="#f43f5e"/><rect x="19" y="6" width="7" height="3.5" transform="rotate(-30 22 8)" fill="#3b82f6"/><circle cx="11" cy="21" r="2.6" fill="#eab308"/><rect x="20" y="21" width="7" height="3.5" transform="rotate(50 23 23)" fill="#10b981"/><circle cx="29" cy="15" r="2.2" fill="#a855f7"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-conf)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${c.body}" stroke-width="3.6" stroke-linejoin="round"/>`;
    art += orn(c.body, true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4f1ea"/>`;
    }
  } else if (style === 'melancia') {
    defs += `<pattern id="${id}-seeds" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#fb4d5c"/><ellipse cx="9" cy="9" rx="1.6" ry="3.2" transform="rotate(20 9 9)" fill="#1c211f"/><ellipse cx="21" cy="20" rx="1.6" ry="3.2" transform="rotate(-20 21 20)" fill="#1c211f"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-seeds)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#dcfce7" stroke-width="7.2" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#15803d" stroke-width="4.2" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fff1f2"/>`;
    }
  } else if (style === 'queijo') {
    defs += `<pattern id="${id}-holes" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#fbbf24"/><circle cx="12" cy="14" r="5.5" fill="#d97706" opacity="0.65"/><circle cx="13" cy="15" r="4.2" fill="#fde68a"/><circle cx="32" cy="30" r="4.5" fill="#d97706" opacity="0.65"/><circle cx="33" cy="31" r="3.4" fill="#fde68a"/><circle cx="33" cy="10" r="2.8" fill="#d97706" opacity="0.6"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-holes)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#b45309" stroke-width="2.8" stroke-linejoin="round"/>`;
    art += orn('#fffbeb', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fef9c3"/>`;
    }
  } else if (style === 'washitape') {
    defs += `<pattern id="${id}-washi" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><rect x="0" y="0" width="48" height="16" fill="#fda4af" opacity="0.88"/><circle cx="10" cy="8" r="2.2" fill="#ffffff"/><circle cx="28" cy="8" r="2.2" fill="#ffffff"/><rect x="0" y="16" width="48" height="16" fill="#93c5fd" opacity="0.88"/><line x1="0" y1="24" x2="48" y2="24" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 4"/><rect x="0" y="32" width="48" height="16" fill="#fde047" opacity="0.88"/><path d="M0,40 L8,35 L16,45 L24,35 L32,45 L40,35 L48,40" fill="none" stroke="#ffffff" stroke-width="1.8"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-washi)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#64748b" stroke-width="2.2" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f8fafc"/>`;
    }
  } else if (style === 'pelicula_bolhas') {
    const bubBg = mixColor(c.body, '#e0f2fe', 0.45);
    defs += `<pattern id="${id}-sbub" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${bubBg}"/><circle cx="14" cy="14" r="9" fill="#ffffff" fill-opacity="0.22" stroke="#ffffff" stroke-width="1.4"/><circle cx="11" cy="11" r="2.2" fill="#ffffff" opacity="0.85"/><circle cx="31" cy="29" r="7" fill="#fbcfe8" fill-opacity="0.28" stroke="#ffffff" stroke-width="1.2"/><circle cx="29" cy="27" r="1.8" fill="#ffffff" opacity="0.85"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-sbub)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linejoin="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#eff8ff"/>`;
    }
  } else if (style === 'folha_outono') {
    const f1 = mixColor('#ea580c', c.body, 0.25);
    const f2 = mixColor('#eab308', c.accent, 0.25);
    const f3 = '#15803d';
    defs += `<pattern id="${id}-fpat" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#fef3c7"/><ellipse cx="14" cy="14" rx="9" ry="4.5" transform="rotate(-30 14 14)" fill="${f1}"/><ellipse cx="32" cy="14" rx="8" ry="4" transform="rotate(35 32 14)" fill="${f2}"/><ellipse cx="22" cy="32" rx="10" ry="4.8" transform="rotate(10 22 32)" fill="${f3}"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-fpat)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#7c2d12" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += orn('#fffbeb', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#fef9ee"/>`;
    }
  } else if (style === 'croche') {
    const yarnLight = mixColor(c.accent, '#ffffff', 0.42);
    const yarnDark = mixColor(c.shadow, '#000000', 0.18);
    defs += `<pattern id="${id}-cro" width="22" height="18" patternUnits="userSpaceOnUse"><rect width="22" height="18" fill="${c.body}"/><path d="M0,9 Q5.5,2 11,9 Q16.5,16 22,9" fill="none" stroke="${yarnLight}" stroke-width="3.2" stroke-linecap="round"/><path d="M0,9 Q5.5,16 11,9 Q16.5,2 22,9" fill="none" stroke="${yarnDark}" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/></pattern>`;
    defs += texF(id + '-crof', { f: 1.3, ss: 1.05, disp: 1.2, dx: 1.2, dy: 2.4, sd: 1.2, op: 0.28, seed: 11 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-cro)" filter="url(#${id}-crof)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${yarnLight}" stroke-width="4.2" stroke-dasharray="3.5 4.5" stroke-linecap="round"/>`;
    art += orn('#fffbeb', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#faf5eb"/>`;
    }
  } else if (style === 'kirigami') {
    const kLight = mixColor(c.body, '#ffffff', 0.34);
    const kMid = c.body;
    const kShade = mixColor(c.shadow, '#1e293b', 0.15);
    defs += `<pattern id="${id}-kiri" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${kMid}"/><polygon points="20,4 28,20 20,36 12,20" fill="#ffffff" opacity="0.28"/><polygon points="4,20 20,12 36,20 20,28" fill="${kLight}" opacity="0.35"/></pattern>`;
    defs += `<filter id="${id}-kirif" x="-12%" y="-12%" width="124%" height="124%"><feDropShadow dx="3" dy="4" stdDeviation="2.5" flood-color="#1e293b" flood-opacity="0.28"/></filter>`;
    art += `<g filter="url(#${id}-kirif)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-kiri)"/>`;
    art += `<g clip-path="url(#${id}-c)"><polygon points="120,0 250,0 250,210 120,210" fill="${kShade}" opacity="0.18"/><line x1="120" y1="0" x2="120" y2="210" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 4"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="3.0" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f1f5f9"/>`;
    }
  } else if (style === 'natal') {
    defs += `<pattern id="${id}-xmas" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="16" height="32" fill="#dc2626"/><rect x="16" y="0" width="8" height="32" fill="#15803d"/><rect x="24" y="0" width="8" height="32" fill="#ffffff"/></pattern>`;
    defs += `<filter id="${id}-xmasf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="1.5" dy="3.5" stdDeviation="2.4" flood-color="#064e3b" flood-opacity="0.34"/></filter>`;
    art += `<g filter="url(#${id}-xmasf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-xmas)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="M0,0 L256,0 L256,48 Q192,62 128,46 Q64,62 0,48 Z" fill="#ffffff" opacity="0.92"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#facc15" stroke-width="3.8" stroke-linejoin="round"/>`;
    art += `</g>`;
    // Holly berries ornament
    art += `<g transform="translate(${ox},${oy})"><ellipse cx="-8" cy="0" rx="7" ry="3.5" transform="rotate(-25 -8 0)" fill="#16a34a"/><ellipse cx="8" cy="0" rx="7" ry="3.5" transform="rotate(25 8 0)" fill="#16a34a"/><circle cx="0" cy="2" r="3.4" fill="#ef4444"/><circle cx="-4" cy="-2" r="3.0" fill="#dc2626"/><circle cx="4" cy="-2" r="3.0" fill="#dc2626"/></g>`;
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#ecfdf5"/>`;
    }
  } else if (style === 'massinha_3d') {
    const clayTop = mixColor(c.accent, '#ffffff', 0.48);
    const clayBot = mixColor(c.shadow, '#111827', 0.16);
    defs += `<linearGradient id="${id}-clay3" x1="15%" y1="0%" x2="85%" y2="100%"><stop offset="0%" stop-color="${clayTop}"/><stop offset="48%" stop-color="${c.body}"/><stop offset="100%" stop-color="${clayBot}"/></linearGradient>`;
    defs += `<filter id="${id}-clay3f" x="-12%" y="-12%" width="124%" height="124%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/><feSpecularLighting in="blur" surfaceScale="5" specularConstant="0.7" specularExponent="22" lighting-color="#ffffff" result="spec"><fePointLight x="70" y="30" z="140"/></feSpecularLighting><feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn"/><feComposite in="SourceGraphic" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.65" k4="0" result="lit"/><feDropShadow in="lit" dx="2" dy="4.5" stdDeviation="2.4" flood-color="#1e293b" flood-opacity="0.3"/></filter>`;
    art += `<g filter="url(#${id}-clay3f)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-clay3)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.38"/><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="8" opacity="0.45" transform="translate(-3,-4)"/></g>`;
    art += `</g>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.body, '#ffffff', 0.88)}"/>`;
    }
  } else if (style === 'madeira_marchetaria') {
    const w1 = mixColor('#d99b52', c.body, 0.18);
    const w2 = mixColor('#a86531', c.shadow, 0.22);
    const w3 = '#f0c68c';
    defs += `<pattern id="${id}-marq" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${w1}"/><rect x="22" y="0" width="22" height="22" fill="${w2}"/><rect x="0" y="22" width="22" height="22" fill="${w3}"/><rect x="22" y="22" width="22" height="22" fill="${w1}"/><line x1="0" y1="22" x2="44" y2="22" stroke="#6b3e1b" stroke-width="1.4"/><line x1="22" y1="0" x2="22" y2="44" stroke="#6b3e1b" stroke-width="1.4"/><path d="M2,8 Q11,5 20,8 M24,33 Q33,30 42,33" fill="none" stroke="#5c3415" stroke-width="1" opacity="0.45"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-marq)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#5c3415" stroke-width="3.6" stroke-linejoin="round"/>`;
    art += orn('#fef3c7', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f5ede0"/>`;
    }
  } else if (style === 'graffiti_urbano') {
    defs += `<linearGradient id="${id}-graf" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c.accent}"/><stop offset="50%" stop-color="${c.body}"/><stop offset="100%" stop-color="#a855f7"/></linearGradient>`;
    defs += `<pattern id="${id}-gdot" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.8" fill="#fef08a" opacity="0.5"/><circle cx="12" cy="12" r="1.5" fill="#22d3ee" opacity="0.5"/></pattern>`;
    art += `<g transform="translate(5,5)"><path d="${m.path}"${fillRule} fill="#111827"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-graf)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-gdot)" clip-path="url(#${id}-c)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="5.2" stroke-linejoin="round"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#111827" stroke-width="2.6" stroke-linejoin="round"/>`;
    // Spray paint drips
    art += `<path d="M84,174 L84,192 M116,175 L116,196 M160,174 L160,188" stroke="${c.body}" stroke-width="4.5" stroke-linecap="round"/>`;
    art += orn('#fef08a', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#1e293b"/>`;
    }
  } else if (style === 'boia_verao') {
    defs += `<pattern id="${id}-boia" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="20" height="40" fill="${c.body}"/><rect x="20" y="0" width="20" height="40" fill="#ffffff"/></pattern>`;
    defs += `<filter id="${id}-boiaf" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="2" dy="4" stdDeviation="2.5" flood-color="#0284c7" flood-opacity="0.3"/></filter>`;
    art += `<g filter="url(#${id}-boiaf)">`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-boia)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.path}"${fillRule} fill="none" stroke="#ffffff" stroke-width="11" opacity="0.62" transform="translate(-4,-5)"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#0369a1', 0.3)}" stroke-width="2.8" stroke-linejoin="round"/>`;
    art += `</g>`;
    art += orn('#fde047', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#bae6fd"/>`;
    }
  } else if (style === 'veludo') {
    const velDeep = mixColor(c.shadow, '#111827', 0.35);
    const velHi = mixColor(c.accent, '#ffffff', 0.25);
    defs += `<linearGradient id="${id}-vel" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${velHi}"/><stop offset="45%" stop-color="${c.body}"/><stop offset="100%" stop-color="${velDeep}"/></linearGradient>`;
    defs += texF(id + '-velt', { f: 1.6, ss: 1.35, disp: 0.5, dx: 1.5, dy: 2.8, sd: 1.6, op: 0.35, seed: 22 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-vel)" filter="url(#${id}-velt)"/>`;
    art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${velDeep}" fill-opacity="0.28"/></g>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.accent, '#fef08a', 0.4)}" stroke-width="2.6" stroke-linejoin="round"/>`;
    art += orn('#fef3c7', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f3eef5"/>`;
    }
  } else if (style === 'areia_praia') {
    defs += `<pattern id="${id}-sand" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#f5d59c"/><circle cx="6" cy="7" r="1.1" fill="#c7954b" opacity="0.65"/><circle cx="18" cy="11" r="1.3" fill="#fff7ed" opacity="0.8"/><circle cx="27" cy="21" r="1.1" fill="#b47a32" opacity="0.6"/><circle cx="11" cy="25" r="1.4" fill="#d97706" opacity="0.4"/><circle cx="24" cy="6" r="2.2" fill="#fb7185" opacity="0.65"/></pattern>`;
    defs += texF(id + '-sandf', { f: 1.45, ss: 0.9, disp: 1.3, dx: 1.5, dy: 2.8, sd: 1.4, op: 0.25, seed: 13 });
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-sand)" filter="url(#${id}-sandf)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#c28e46" stroke-width="3.0" stroke-linejoin="round"/>`;
    art += orn('#f43f5e', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#e0f2fe"/>`;
    }
  } else if (style === 'patchwork') {
    const p1 = c.body;
    const p2 = mixColor(c.accent, '#fde047', 0.35);
    const p3 = mixColor(c.shadow, '#38bdf8', 0.4);
    defs += `<pattern id="${id}-pw" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="${p1}"/><circle cx="12" cy="12" r="3" fill="#ffffff" opacity="0.55"/><rect x="24" y="0" width="24" height="24" fill="${p2}"/><line x1="24" y1="8" x2="48" y2="8" stroke="#ffffff" stroke-width="2" opacity="0.55"/><line x1="24" y1="16" x2="48" y2="16" stroke="#ffffff" stroke-width="2" opacity="0.55"/><rect x="0" y="24" width="24" height="24" fill="${p3}"/><rect x="6" y="30" width="12" height="12" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.5"/><rect x="24" y="24" width="24" height="24" fill="${p1}"/><path d="M24,24 L48,48 M48,24 L24,48" stroke="#ffffff" stroke-width="1.5" opacity="0.4"/><path d="M0,24 L48,24 M24,0 L24,48" stroke="#1e293b" stroke-width="1.6" stroke-dasharray="3 2.5"/></pattern>`;
    art += `<path d="${m.path}"${fillRule} fill="url(#${id}-pw)"/>`;
    art += `<path d="${m.path}"${fillRule} fill="none" stroke="#fffdf7" stroke-width="3.2" stroke-dasharray="5 3" stroke-linecap="round"/>`;
    art += orn('#ffffff', true);
    if (bg) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="#f4f1ea"/>`;
    }
  } else {
    // Vector flat / sample mode for ponto-cruz & pixel art
    art += `<path d="${m.path}"${fillRule} fill="${c.body}"/>`;
    if (!opts.sample) {
      art += `<g clip-path="url(#${id}-c)"><path d="${m.accentBand}" fill="${c.accent}" fill-opacity="0.38"/></g>`;
      art += `<path d="${m.path}"${fillRule} fill="none" stroke="${mixColor(c.shadow, '#1c211f', 0.35)}" stroke-width="2.4"/>`;
    }
    art += orn(thread, true);
    if (bg && !opts.sample) {
      back = `<rect x="${VB[0]}" y="${VB[1]}" width="${VB[2]}" height="${VB[3]}" fill="${mixColor(c.body, '#ffffff', 0.87)}"/><circle cx="120" cy="100" r="96" fill="${mixColor(c.body, '#ffffff', 0.7)}"/>`;
    }
  }

  const face = buildFaceSVG(m, c, style, !!opts.sample);
  const dim = opts.px
    ? ` width="${opts.px}" height="${Math.round((opts.px * VB[3]) / VB[2])}"`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB.join(' ')}"${dim} role="img" aria-label="${m.nome} (${m.exemplo})"><defs>${defs}</defs>${back}${art}${face}</svg>`;
}

const COLS = 80;
const ROWS = Math.round((COLS * VB[3]) / VB[2]);

function sampleLetterCanvas(
  img: HTMLImageElement,
  c: LetterConfig,
  style: 'ponto' | 'pixel',
  cell: number,
  transparentBg: boolean
): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = COLS;
  off.height = ROWS;
  const x = off.getContext('2d', { willReadFrequently: true });
  if (!x) return off;
  x.imageSmoothingQuality = 'high';
  x.drawImage(img, 0, 0, COLS, ROWS);
  const d = x.getImageData(0, 0, COLS, ROWS).data;
  const thread = mixColor(c.accent, '#ffffff', 0.55);
  const pal = [
    c.body,
    c.accent,
    c.shadow,
    c.cheek,
    c.mouth,
    thread,
    '#ffffff',
    '#1c211f',
    '#ff6b8b',
  ];
  const rgb = pal.map(h2r);
  const g = new Int16Array(COLS * ROWS);
  for (let i = 0; i < COLS * ROWS; i++) {
    if (d[i * 4 + 3] < 110) {
      g[i] = -1;
      continue;
    }
    let b = 0;
    let bd = 1e9;
    for (let k = 0; k < rgb.length; k++) {
      const dr = d[i * 4] - rgb[k][0];
      const dg = d[i * 4 + 1] - rgb[k][1];
      const db = d[i * 4 + 2] - rgb[k][2];
      const s = dr * dr + dg * dg + db * db;
      if (s < bd) {
        bd = s;
        b = k;
      }
    }
    g[i] = b;
  }

  const cv = document.createElement('canvas');
  cv.width = COLS * cell;
  cv.height = ROWS * cell;
  const t = cv.getContext('2d');
  if (!t) return cv;

  const at = (i: number, j: number) =>
    i < 0 || j < 0 || i >= COLS || j >= ROWS ? -1 : g[j * COLS + i];

  if (style === 'ponto') {
    if (!transparentBg) {
      t.fillStyle = '#ece3cf';
      t.fillRect(0, 0, cv.width, cv.height);
      t.fillStyle = 'rgba(70,50,30,.2)';
      t.beginPath();
      for (let j = 0; j <= ROWS; j++) {
        for (let i = 0; i <= COLS; i++) {
          t.moveTo(i * cell + 1, j * cell);
          t.arc(i * cell, j * cell, 1, 0, 7);
        }
      }
      t.fill();
    } else {
      t.fillStyle = 'rgba(244, 236, 220, 0.72)';
      for (let j = 0; j < ROWS; j++) {
        for (let i = 0; i < COLS; i++) {
          if (g[j * COLS + i] >= 0) {
            t.fillRect(i * cell, j * cell, cell, cell);
          }
        }
      }
    }

    const buckets: number[][] = pal.map(() => []);
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        const k = g[j * COLS + i];
        if (k >= 0) buckets[k].push(i, j);
      }
    }

    t.lineCap = 'round';
    const p = Math.max(0.8, cell * 0.13);

    for (let k = 0; k < pal.length; k++) {
      const coords = buckets[k];
      if (!coords.length) continue;
      const col = pal[k];

      t.strokeStyle = mixColor(col, '#000000', 0.28);
      t.lineWidth = cell * 0.36;
      t.beginPath();
      for (let idx = 0; idx < coords.length; idx += 2) {
        const x0 = coords[idx] * cell;
        const y0 = coords[idx + 1] * cell;
        t.moveTo(x0 + p, y0 + cell - p);
        t.lineTo(x0 + cell - p, y0 + p);
      }
      t.stroke();

      t.strokeStyle = col;
      t.beginPath();
      for (let idx = 0; idx < coords.length; idx += 2) {
        const x0 = coords[idx] * cell;
        const y0 = coords[idx + 1] * cell;
        t.moveTo(x0 + p, y0 + p);
        t.lineTo(x0 + cell - p, y0 + cell - p);
      }
      t.stroke();

      t.strokeStyle = mixColor(col, '#ffffff', 0.35);
      t.lineWidth = cell * 0.1;
      t.beginPath();
      for (let idx = 0; idx < coords.length; idx += 2) {
        const x0 = coords[idx] * cell;
        const y0 = coords[idx + 1] * cell;
        t.moveTo(x0 + p + 0.8, y0 + p - 0.4);
        t.lineTo(x0 + cell - p - 0.8, y0 + cell - p - 1.2);
      }
      t.stroke();
    }
  } else {
    if (!transparentBg) {
      for (let j = 0; j < ROWS; j++) {
        for (let i = 0; i < COLS; i++) {
          t.fillStyle = (i + j) % 2 ? '#e4e8e2' : '#eceee9';
          t.fillRect(i * cell, j * cell, cell, cell);
        }
      }
    }
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        const k = g[j * COLS + i];
        if (k < 0) continue;
        const edge =
          at(i - 1, j) < 0 ||
          at(i + 1, j) < 0 ||
          at(i, j - 1) < 0 ||
          at(i, j + 1) < 0;
        t.fillStyle = edge ? mixColor(pal[k], '#000000', 0.34) : pal[k];
        t.fillRect(i * cell, j * cell, cell, cell);
      }
    }
  }

  return cv;
}

const MAX_CACHE_SIZE = 450;
const bitmapCache = new Map<string, HTMLCanvasElement>();
const pendingCache = new Map<string, Promise<HTMLCanvasElement>>();

function setCacheEntry(key: string, value: HTMLCanvasElement) {
  if (bitmapCache.has(key)) {
    bitmapCache.delete(key);
  } else if (bitmapCache.size >= MAX_CACHE_SIZE) {
    const oldestKey = bitmapCache.keys().next().value;
    if (oldestKey !== undefined) bitmapCache.delete(oldestKey);
  }
  bitmapCache.set(key, value);
}

interface RasterJob {
  run: () => Promise<void>;
}

const rasterQueue: RasterJob[] = [];
let activeRasterJobs = 0;
const MAX_CONCURRENT_RASTER = 3;

function pumpRasterQueue() {
  while (activeRasterJobs < MAX_CONCURRENT_RASTER && rasterQueue.length > 0) {
    const job = rasterQueue.shift();
    if (!job) break;
    activeRasterJobs++;
    void job.run().finally(() => {
      activeRasterJobs--;
      if (rasterQueue.length > 0) {
        setTimeout(pumpRasterQueue, 0);
      }
    });
  }
}

export function getLetterCacheKey(c: LetterConfig, px: number, bg: boolean): string {
  return [
    c.letter,
    c.style,
    c.body,
    c.accent,
    c.shadow,
    c.cheek,
    c.mouth,
    c.expression,
    c.orn,
    c.stitch ? 1 : 0,
    px,
    bg ? 1 : 0,
  ].join('|');
}

export function getCachedLetterCanvas(
  c: LetterConfig,
  px = 760,
  bg = false
): HTMLCanvasElement | undefined {
  const key = getLetterCacheKey(c, px, bg);
  const hit = bitmapCache.get(key);
  if (hit) {
    bitmapCache.delete(key);
    bitmapCache.set(key, hit);
  }
  return hit;
}

export function renderLetterToCanvas(
  c: LetterConfig,
  px = 760,
  bg = false,
  priority = false
): Promise<HTMLCanvasElement> {
  const key = getLetterCacheKey(c, px, bg);
  const cached = getCachedLetterCanvas(c, px, bg);
  if (cached) return Promise.resolve(cached);

  const inFlight = pendingCache.get(key);
  if (inFlight) return inFlight;

  const promise = new Promise<HTMLCanvasElement>((resolve) => {
    const execute = () =>
      new Promise<void>((done) => {
        if (c.style === 'ponto' || c.style === 'pixel') {
          const svg = buildLetterSVG(c, 'flat', { bg: false, sample: true, px: 512 });
          const img = new Image();
          img.onload = () => {
            const cell = Math.max(3, Math.round(px / COLS));
            const cv = sampleLetterCanvas(img, c, c.style as 'ponto' | 'pixel', cell, !bg);
            setCacheEntry(key, cv);
            pendingCache.delete(key);
            resolve(cv);
            done();
          };
          img.onerror = () => {
            const fallback = document.createElement('canvas');
            fallback.width = px;
            fallback.height = Math.round((px * VB[3]) / VB[2]);
            pendingCache.delete(key);
            resolve(fallback);
            done();
          };
          img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
          return;
        }

        const svg = buildLetterSVG(c, c.style, { bg, px });
        const img = new Image();
        img.onload = () => {
          const cv = document.createElement('canvas');
          cv.width = px;
          cv.height = Math.round((px * VB[3]) / VB[2]);
          const ctx = cv.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, cv.width, cv.height);
          }
          setCacheEntry(key, cv);
          pendingCache.delete(key);
          resolve(cv);
          done();
        };
        img.onerror = () => {
          const fallback = document.createElement('canvas');
          fallback.width = px;
          fallback.height = Math.round((px * VB[3]) / VB[2]);
          pendingCache.delete(key);
          resolve(fallback);
          done();
        };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      });

    if (priority) {
      rasterQueue.unshift({ run: execute });
    } else {
      rasterQueue.push({ run: execute });
    }
    pumpRasterQueue();
  });

  pendingCache.set(key, promise);
  return promise;
}

export function createRandomLetterConfig(
  enabledLetters: LetterId[],
  enabledStyles: LetterStyleId[],
  options: { varyExpressions: boolean; includeStitch: boolean },
  forcedLetter?: LetterId,
  preferredPalIndex?: number
): LetterConfig {
  const letters = enabledLetters.length ? enabledLetters : LETTER_IDS;
  const styles = enabledStyles.length
    ? enabledStyles
    : (STYLES.map((s) => s.id) as LetterStyleId[]);

  const letter =
    forcedLetter ?? letters[Math.floor(Math.random() * letters.length)];
  const style = styles[Math.floor(Math.random() * styles.length)];
  const palIndex =
    preferredPalIndex !== undefined
      ? preferredPalIndex % PALS.length
      : Math.floor(Math.random() * PALS.length);
  const pal = PALS[palIndex];
  const orn = ORNS[Math.floor(Math.random() * ORNS.length)].id;
  const expression = options.varyExpressions
    ? EXPRESSIONS[Math.floor(Math.random() * EXPRESSIONS.length)].id
    : 'feliz';

  return {
    letter,
    style,
    palIndex,
    paletteName: pal.n,
    body: pal.body,
    accent: pal.accent,
    shadow: pal.shadow,
    cheek: pal.cheek,
    mouth: pal.mouth,
    expression,
    orn,
    stitch: options.includeStitch,
  };
}

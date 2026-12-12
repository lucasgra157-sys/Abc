import type {
  FaceExpression,
  LetterConfig,
  LetterId,
  LetterPalette,
  LetterStyleId,
  OrnamentId,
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
  const ink = '#1c211f';
  const sclera = '#ffffff';
  const strokeW = style === 'linha' ? 1.8 : 1.6;
  const eyeFilter = style === 'feltro' || style === 'papel' ? ` stroke="${ink}" stroke-width="${strokeW}"` : ` stroke="${ink}" stroke-width="${strokeW}"`;

  const drawOpenEye = (cx: number, cy: number, lookY = 0) => {
    const pr = er * 0.56;
    const hr = er * 0.24;
    return (
      `<circle cx="${cx}" cy="${cy}" r="${er}" fill="${sclera}"${eyeFilter}/>` +
      `<circle cx="${cx + 0.6}" cy="${cy + lookY}" r="${pr}" fill="${ink}"/>` +
      (sample
        ? ''
        : `<circle cx="${cx - er * 0.25}" cy="${cy - er * 0.28 + lookY}" r="${hr}" fill="#ffffff"/>`)
    );
  };

  const drawWinkEye = (cx: number, cy: number) =>
    `<path d="M${cx - er * 0.85},${cy + 1.5} Q${cx},${cy - er * 0.95} ${cx + er * 0.85},${cy + 1.5}" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`;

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
    `<ellipse cx="${(ex1 - er * 0.65).toFixed(1)}" cy="${(ey1 + er * 1.15).toFixed(1)}" rx="${(cheekR * 1.25).toFixed(1)}" ry="${(cheekR * 0.78).toFixed(1)}" fill="${c.cheek}" opacity="${sample ? '0.85' : '0.72'}"/>` +
    `<ellipse cx="${(ex2 + er * 0.65).toFixed(1)}" cy="${(ey2 + er * 1.15).toFixed(1)}" rx="${(cheekR * 1.25).toFixed(1)}" ry="${(cheekR * 0.78).toFixed(1)}" fill="${c.cheek}" opacity="${sample ? '0.85' : '0.72'}"/>`;

  // Cute mouth
  let mouthSvg = '';
  const half = mw * 0.5;
  if (c.expression === 'cantando') {
    // Cheerful open O / singing oval mouth with tongue
    const rx = half * 0.58;
    const ry = half * 0.68;
    mouthSvg =
      `<ellipse cx="${mx}" cy="${my + 1}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="${c.mouth}" stroke="${ink}" stroke-width="1.6"/>` +
      `<ellipse cx="${mx}" cy="${(my + ry * 0.52).toFixed(1)}" rx="${(rx * 0.62).toFixed(1)}" ry="${(ry * 0.36).toFixed(1)}" fill="#ff6b8b"/>`;
  } else if (c.expression === 'sorriso') {
    // Sweet closed smile arc
    mouthSvg = `<path d="M${mx - half * 0.85},${my - 2} Q${mx},${my + half * 0.8} ${mx + half * 0.85},${my - 2}" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`;
  } else {
    // 'feliz' or 'piscando': wide joyful open D-smile with cute pink tongue
    const topY = my - 4;
    const botY = my + half * 0.95;
    mouthSvg =
      `<path d="M${mx - half},${topY} Q${mx},${topY + 2} ${mx + half},${topY} Q${mx + half * 0.88},${botY} ${mx},${botY} Q${mx - half * 0.88},${botY} ${mx - half},${topY} Z" fill="${c.mouth}" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>` +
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

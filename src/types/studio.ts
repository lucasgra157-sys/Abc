export type LetterId =
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H'
  | 'I'
  | 'J'
  | 'K'
  | 'L'
  | 'M'
  | 'N'
  | 'O'
  | 'P'
  | 'Q'
  | 'R'
  | 'S'
  | 'T'
  | 'U'
  | 'V'
  | 'W'
  | 'X'
  | 'Y'
  | 'Z';

export type LetterStyleId =
  | 'feltro'
  | 'aquarela'
  | 'papel'
  | 'ponto'
  | 'pixel'
  | 'linha'
  | 'flat'
  | 'neon'
  | 'steampunk'
  | 'aurora'
  | 'shabby'
  | 'cartoon'
  | 'synthwave'
  | 'artepop';

export type OrnamentId = 'estrelas' | 'flores' | 'listras' | 'nenhum';

export type FaceExpression = 'feliz' | 'cantando' | 'sorriso' | 'piscando';

export type BackdropTheme =
  | 'auto'
  | 'jardim'
  | 'bosque'
  | 'nuvens'
  | 'atelie'
  | 'neon'
  | 'steampunk'
  | 'aurora'
  | 'shabby'
  | 'cartoon'
  | 'synthwave'
  | 'artepop';

export type TransitionStyle = 'pulo' | 'deslize' | 'nuvem';

export type LetterAnimationStyle = 'alegre' | 'passeio' | 'suave';

export type SequenceOrderMode = 'az' | 'aleatorio';

export interface LetterPalette {
  n: string;
  body: string;
  accent: string;
  shadow: string;
  cheek: string;
  mouth: string;
}

export interface LetterConfig {
  letter: LetterId;
  style: LetterStyleId;
  palIndex: number;
  paletteName: string;
  body: string;
  accent: string;
  shadow: string;
  cheek: string;
  mouth: string;
  expression: FaceExpression;
  orn: OrnamentId;
  stitch: boolean;
}

export interface SceneItem {
  id: string;
  letter: LetterConfig;
  durationSec: number;
  backdrop: Exclude<BackdropTheme, 'auto'>;
  animation: LetterAnimationStyle;
  yOffset: number;
  scaleFactor: number;
}

export interface SequenceSettings {
  orderMode: SequenceOrderMode;
  totalDurationSec: number;
  sceneDurationSec: number;
  enabledLetters: LetterId[];
  enabledStyles: LetterStyleId[];
  backdropTheme: BackdropTheme;
  transitionStyle: TransitionStyle;
  showLabels: boolean;
  showProgressBar: boolean;
  enableAudio: boolean;
  varyExpressions: boolean;
  includeStitch: boolean;
}

export type ThumbnailLayout = 'destaque' | 'trio' | 'dupla';
export type ThumbnailBackdrop =
  | 'arcoiris'
  | 'jardim'
  | 'noite'
  | 'atelie'
  | 'neon'
  | 'steampunk'
  | 'aurora'
  | 'shabby'
  | 'cartoon'
  | 'synthwave'
  | 'artepop';

export interface ThumbnailConfig {
  layout: ThumbnailLayout;
  backdrop: ThumbnailBackdrop;
  headline: string;
  subheadline: string;
  accentColor: string;
  showSunburst: boolean;
  showBadge: boolean;
  badgeText: string;
  letters: LetterConfig[];
}

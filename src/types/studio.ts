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
  | 'artepop'
  | 'massinha'
  | 'giz_cera'
  | 'lapis_cor'
  | 'guache'
  | 'trico'
  | 'bordado'
  | 'madeira'
  | 'ceramica'
  | 'vitral'
  | 'mosaico'
  | 'azulejo'
  | 'marmore'
  | 'cristal'
  | 'dourado'
  | 'cromado'
  | 'balao'
  | 'pelucia'
  | 'jeans'
  | 'glitter'
  | 'holografico'
  | 'adesivo'
  | 'voxel'
  | 'rubberhose'
  | 'kawaii'
  | 'quadrinhos'
  | 'cordel'
  | 'grafite'
  | 'colagem'
  | 'blueprint'
  | 'circuito'
  | 'tiedye'
  | 'poa_xadrez'
  | 'massinha_digitais'
  | 'gelo'
  | 'mel'
  | 'aquario'
  | 'jardim_brotando'
  | 'ima'
  | 'biscoito'
  | 'slime'
  | 'arcoiris'
  | 'lousa'
  | 'chocolate'
  | 'algodao_doce'
  | 'nuvem_fofa'
  | 'galaxia'
  | 'confete'
  | 'melancia'
  | 'queijo'
  | 'washitape'
  | 'pelicula_bolhas'
  | 'folha_outono'
  | 'croche'
  | 'kirigami'
  | 'natal'
  | 'massinha_3d'
  | 'madeira_marchetaria'
  | 'graffiti_urbano'
  | 'boia_verao'
  | 'veludo'
  | 'areia_praia'
  | 'patchwork';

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

export type EntranceAnimId =
  | 'pulo_squash'
  | 'desenho'
  | 'montagem'
  | 'balao_infla'
  | 'carimbo'
  | 'origami';

export type IdleAnimId =
  | 'respiracao'
  | 'rede'
  | 'flutuacao'
  | 'olhinhos'
  | 'piscadinha'
  | 'brilho'
  | 'gelatina'
  | 'pulo_continuo'
  | 'confete_letras'
  | 'danca_musical'
  | 'giro_alegre'
  | 'soletrando_letras';

export type ExitAnimId = 'baloes' | 'estrelas' | 'sorvete' | 'portinha';

export type SequenceOrderMode =
  | 'az'
  | 'aleatorio'
  | 'soletrando'
  | 'qual_letra'
  | 'so_vogais'
  | 'abc_cantado'
  | 'abc_animais';

export interface WordOption {
  word: string;
  isAnimal?: boolean;
  isBrazilianAnimal?: boolean;
}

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
  word: string;
  durationSec: number;
  backdrop: Exclude<BackdropTheme, 'auto'>;
  entrance: EntranceAnimId;
  animation: IdleAnimId;
  exit: ExitAnimId;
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
  entranceMode: 'auto' | EntranceAnimId;
  idleMode: 'auto' | IdleAnimId;
  exitMode: 'auto' | ExitAnimId;
  focusChoreography: boolean;
  showWordCards: boolean;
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

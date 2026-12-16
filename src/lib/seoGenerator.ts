import { LETTERS, STYLES } from './letterEngine';
import { formatTimecode } from './videoRenderer';
import type { SceneItem, SequenceOrderMode } from '../types/studio';

export type SeoGoal = 'educativo' | 'cores' | 'sons' | 'calma';

export interface SeoPackage {
  titleOptions: string[];
  description: string;
  tagsList: string[];
  tagsString: string;
  hashtags: string[];
  lettersSummary: string[];
  stylesSummary: string[];
}

export function generateYoutubeSeoPackage(
  scenes: SceneItem[],
  goal: SeoGoal,
  focusKeyword: string,
  orderMode: SequenceOrderMode = 'az'
): SeoPackage {
  const uniqueLetters: string[] = [];
  const uniqueStyles: string[] = [];
  const featuredWords: string[] = [];

  for (const sc of scenes) {
    const lId = LETTERS[sc.letter.letter].id;
    if (!uniqueLetters.includes(lId)) uniqueLetters.push(lId);
    const sName = STYLES.find((s) => s.id === sc.letter.style)?.n ?? sc.letter.style;
    if (!uniqueStyles.includes(sName)) uniqueStyles.push(sName);
    const word = sc.word || LETTERS[sc.letter.letter].exemplo;
    if (!featuredWords.includes(word)) featuredWords.push(word);
  }

  const totalSec = scenes.reduce((acc, s) => acc + s.durationSec, 0);
  const durationText =
    totalSec >= 60
      ? `${Math.round(totalSec / 60)} Minuto${Math.round(totalSec / 60) > 1 ? 's' : ''}`
      : `${totalSec} Segundos`;

  const rangeLabel =
    orderMode === 'so_vogais'
      ? 'A · E · I · O · U'
      : uniqueLetters.length >= 26
        ? 'A a Z'
        : `${uniqueLetters[0] || 'A'} até ${uniqueLetters[uniqueLetters.length - 1] || 'Z'}`;

  const focus = focusKeyword.trim();
  const focusPrefix = focus ? `${focus} — ` : '';

  let titleOptions: string[] = [];
  if (orderMode === 'so_vogais') {
    titleOptions = [
      `${focusPrefix}Aprenda as Vogais A E I O U para Crianças (${durationText})`,
      `Vogais Divertidas com Olhos e Boca · A E I O U Infantil`,
      `${focusPrefix}Brincando com as 5 Vogais | Alfabetização Infantil`,
    ];
  } else if (orderMode === 'abc_animais') {
    titleOptions = [
      `${focusPrefix}ABC dos Animais Brasileiros: Capivara, Onça, Tucano e Jacaré`,
      `Alfabeto dos Animais de A a Z para Crianças (${durationText})`,
      `${focusPrefix}Aprenda o ABC com Bichinhos Brasileiros | Vídeo Infantil`,
    ];
  } else if (orderMode === 'abc_cantado') {
    titleOptions = [
      `${focusPrefix}ABC Cantado de A a Z com Letrinhas Animadas (${durationText})`,
      `Música do Alfabeto Infantil · Cante o ABC Completo com A Gente`,
      `${focusPrefix}Alfabeto Musical para Bebês e Crianças | YouTube Kids`,
    ];
  } else if (orderMode === 'qual_letra') {
    titleOptions = [
      `${focusPrefix}Qual é a Letra? Jogo Educativo do Alfabeto A–Z para Crianças`,
      `Adivinhe a Letra de ${rangeLabel}! Quiz Infantil Interativo`,
      `${focusPrefix}Desafio das Letras: Descubra Qual Letra Aparece`,
    ];
  } else if (orderMode === 'soletrando') {
    titleOptions = [
      `${focusPrefix}Soletrando Palavras de A a Z para Crianças (${durationText})`,
      `Aprenda a Soletrar Letra por Letra · Alfabetização Divertida`,
      `${focusPrefix}Soletrando Animais e Objetos do ABC Infantil`,
    ];
  } else if (goal === 'educativo') {
    titleOptions = [
      `${focusPrefix}Aprenda o Alfabeto de ${rangeLabel} com Letrinhas Divertidas (${uniqueLetters.length} Letras)`,
      `${focusPrefix}ABC Infantil: Letras de ${rangeLabel} com Olhos e Boca | Vídeo Educativo`,
      `Alfabeto Completo de A a Z para Crianças · ${scenes.length} Cenas Animadas`,
    ];
  } else if (goal === 'cores') {
    titleOptions = [
      `${focusPrefix}Aprenda as Cores e o Alfabeto de ${rangeLabel} (${durationText})`,
      `Letrinhas Coloridas de A a Z para Crianças · Desenho Infantil Educativo`,
      `${focusPrefix}Cores e Letras em ${uniqueStyles[0] || 'Feltro'} | ABC Kids`,
    ];
  } else if (goal === 'sons') {
    titleOptions = [
      `${focusPrefix}Alfabeto Musical de ${rangeLabel} para Crianças · ABC com Música`,
      `Letras de A a Z Cantando com Música Infantil Suave (${durationText})`,
      `${focusPrefix}ABC Alegre com Letrinhas Animadas | Vídeo para Bebês e Kids`,
    ];
  } else {
    titleOptions = [
      `${focusPrefix}Alfabeto Calmo de ${rangeLabel} com Música de Ninar (${durationText})`,
      `Vídeo Relaxante para Bebês com Letras de A a Z · ABC Infantil`,
      `${focusPrefix}Hora de Aprender com Letras em ${uniqueStyles[0] || 'Aquarela'}`,
    ];
  }

  let cursor = 0;
  const chapterLines = scenes.map((sc) => {
    const tc = formatTimecode(cursor);
    cursor += sc.durationSec;
    const def = LETTERS[sc.letter.letter];
    const word = sc.word || def.exemplo;
    const sName = STYLES.find((s) => s.id === sc.letter.style)?.n ?? sc.letter.style;
    return `${tc} - ${def.id} de ${word} · ${sc.letter.paletteName} (${sName})`;
  });

  const hashtags =
    orderMode === 'so_vogais'
      ? ['#Vogais', '#AEIOU', '#AlfabetizacaoInfantil', '#AprenderAsVogais', '#YouTubeKids']
      : orderMode === 'abc_animais'
        ? ['#ABCDosAnimais', '#AnimaisBrasileiros', '#Capivara', '#AlfabetoInfantil', '#YouTubeKids']
        : ['#AlfabetoInfantil', '#DeAaZ', '#AprenderAsLetras', '#ABCInfantil', '#YouTubeKids'];

  const introByGoal: Record<SeoGoal, string> = {
    educativo:
      'Vídeo educativo infantil em Full HD (1920×1080) criado para ensinar todas as letras do alfabeto de A a Z com personagens expressivos e palavras ilustradas.',
    cores:
      'Desenho animado em 1920×1080 para crianças aprenderem as letras de A a Z, cores vibrantes e texturas artesanais com música suave.',
    sons:
      'Sequência animada do alfabeto A–Z com melodia infantil em marimba e sininhos musicais para estimular a percepção auditiva e visual.',
    calma:
      'Sequência tranquila em Full HD com letras artesanais de A a Z e trilha musical suave para momentos de aprendizado calmo.',
  };

  const modeExtraTags: Record<SequenceOrderMode, string[]> = {
    az: ['alfabeto de a a z', 'aprender o alfabeto'],
    aleatorio: ['alfabeto divertido', 'letras animadas'],
    soletrando: ['soletrando infantil', 'soletrar palavras', 'leitura inicial'],
    qual_letra: ['qual e a letra', 'quiz infantil letras', 'adivinhe a letra'],
    so_vogais: ['vogais para criancas', 'aprender as vogais a e i o u', 'video das vogais'],
    abc_cantado: ['abc cantado', 'musica do alfabeto', 'alfabeto musical'],
    abc_animais: ['abc dos animais', 'animais brasileiros', 'capivara', 'tucano', 'lobo guara', 'onca'],
  };

  const description = [
    introByGoal[goal],
    focus ? `Tema principal: ${focus}.` : '',
    '',
    `Letras neste vídeo (${uniqueLetters.length}): ${uniqueLetters.join(', ')}.`,
    `Palavras ilustradas: ${featuredWords.slice(0, 12).join(', ')}.`,
    `Estilos visuais: ${uniqueStyles.join(', ')}.`,
    '',
    'Capítulos do alfabeto:',
    ...chapterLines,
    '',
    hashtags.join(' '),
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  const rawTags = [
    focus,
    ...modeExtraTags[orderMode],
    'letras para crianças',
    'abc infantil',
    'desenho educativo infantil',
    'vídeo para bebês',
    'alfabetização infantil',
    'letras com rostinho',
    ...uniqueStyles.map((s) => `alfabeto ${s.toLowerCase()}`),
    'aprender cores e letras',
    'alfabeto em português',
  ].filter(Boolean);

  const deduped: string[] = [];
  const seen = new Set<string>();
  for (const tag of rawTags) {
    const clean = tag.trim();
    const key = clean.toLowerCase();
    if (clean && !seen.has(key)) {
      seen.add(key);
      deduped.push(clean);
    }
  }

  const tagsList: string[] = [];
  let charCount = 0;
  for (const tag of deduped) {
    const added = (tagsList.length > 0 ? 2 : 0) + tag.length;
    if (charCount + added <= 495) {
      tagsList.push(tag);
      charCount += added;
    }
  }

  return {
    titleOptions,
    description,
    tagsList,
    tagsString: tagsList.join(', '),
    hashtags,
    lettersSummary: uniqueLetters,
    stylesSummary: uniqueStyles,
  };
}

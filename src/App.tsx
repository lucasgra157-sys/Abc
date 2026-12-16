import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { LetterCatalogSection } from './components/LetterCatalogSection';
import { SceneEditorModal } from './components/SceneEditorModal';
import { ThumbnailSeoStudio } from './components/ThumbnailSeoStudio';
import { TimelineStrip } from './components/TimelineStrip';
import { TopBar } from './components/TopBar';
import { VideoStage } from './components/VideoStage';
import { KidsAudioEngine } from './lib/audioEngine';
import {
  LETTER_IDS,
  PALS,
  STYLES,
  createRandomLetterConfig,
  getCachedLetterCanvas,
  pickWordForLetter,
  renderLetterToCanvas,
} from './lib/letterEngine';
import {
  ENTRANCE_ANIMS,
  EXIT_ANIMS,
  IDLE_ANIMS,
  exportSequenceToVideo,
  formatTimecode,
  renderFrameToCanvas,
  type ExportResult,
} from './lib/videoRenderer';
import type {
  BackdropTheme,
  EntranceAnimId,
  ExitAnimId,
  IdleAnimId,
  LetterId,
  SceneItem,
  SequenceSettings,
} from './types/studio';

const BACKDROP_POOL: Exclude<BackdropTheme, 'auto'>[] = [
  'jardim',
  'bosque',
  'nuvens',
  'atelie',
  'neon',
  'steampunk',
  'aurora',
  'shabby',
  'cartoon',
  'synthwave',
  'artepop',
];

const ENTRANCE_POOL: EntranceAnimId[] = ENTRANCE_ANIMS.map((a) => a.id);
const IDLE_POOL: IdleAnimId[] = IDLE_ANIMS.map((a) => a.id);
const EXIT_POOL: ExitAnimId[] = EXIT_ANIMS.map((a) => a.id);

let sceneCounter = 0;
const nextSceneId = () => `scene-${Date.now()}-${++sceneCounter}`;

function pickBackdrop(theme: BackdropTheme): Exclude<BackdropTheme, 'auto'> {
  if (theme !== 'auto') return theme;
  return BACKDROP_POOL[Math.floor(Math.random() * BACKDROP_POOL.length)];
}

function pickEntrance(mode: SequenceSettings['entranceMode']): EntranceAnimId {
  if (mode !== 'auto') return mode;
  return ENTRANCE_POOL[Math.floor(Math.random() * ENTRANCE_POOL.length)];
}

function pickIdle(mode: SequenceSettings['idleMode']): IdleAnimId {
  if (mode !== 'auto') return mode;
  return IDLE_POOL[Math.floor(Math.random() * IDLE_POOL.length)];
}

function pickExit(mode: SequenceSettings['exitMode']): ExitAnimId {
  if (mode !== 'auto') return mode;
  return EXIT_POOL[Math.floor(Math.random() * EXIT_POOL.length)];
}

function buildSceneDurations(totalSec: number, perSceneSec: number): number[] {
  const safeTotal = Math.max(2, Math.round(totalSec));
  const safeStep = Math.max(2, Math.round(perSceneSec));

  if (safeTotal <= safeStep) {
    return [safeTotal];
  }

  const count = Math.floor(safeTotal / safeStep);
  const remainder = safeTotal % safeStep;
  const durations = Array.from({ length: count }, () => safeStep);

  if (remainder >= 2) {
    durations.push(remainder);
  } else if (remainder === 1 && durations.length > 0) {
    durations[durations.length - 1] += 1;
  }

  return durations;
}

function createSceneItem(
  settings: SequenceSettings,
  durationSec: number,
  forcedLetter?: LetterId,
  preferredPalIndex?: number
): SceneItem {
  const letter = createRandomLetterConfig(
    forcedLetter ? [forcedLetter] : settings.enabledLetters,
    settings.enabledStyles,
    {
      varyExpressions: settings.varyExpressions,
      includeStitch: settings.includeStitch,
    },
    forcedLetter,
    preferredPalIndex
  );
  if (settings.orderMode === 'abc_cantado') {
    letter.expression = 'cantando';
  }
  const word = pickWordForLetter(
    letter.letter,
    settings.orderMode === 'abc_animais'
  );
  const animation: IdleAnimId =
    settings.idleMode !== 'auto'
      ? settings.idleMode
      : settings.orderMode === 'soletrando'
        ? 'soletrando_letras'
        : settings.orderMode === 'abc_cantado' && Math.random() < 0.6
          ? 'danca_musical'
          : pickIdle('auto');

  return {
    id: nextSceneId(),
    letter,
    word,
    durationSec,
    backdrop: pickBackdrop(settings.backdropTheme),
    entrance: pickEntrance(settings.entranceMode),
    animation,
    exit: pickExit(settings.exitMode),
    yOffset: Math.round((Math.random() - 0.5) * 26),
    scaleFactor: 0.95 + Math.random() * 0.1,
  };
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const VOWEL_IDS: LetterId[] = ['A', 'E', 'I', 'O', 'U'];

function generateSequence(settings: SequenceSettings): SceneItem[] {
  const lettersPool = settings.enabledLetters.length
    ? settings.enabledLetters
    : LETTER_IDS;

  // Vowels-only mode: guaranteed A -> E -> I -> O -> U
  if (settings.orderMode === 'so_vogais') {
    const selectedVowels = VOWEL_IDS.filter((v) => lettersPool.includes(v));
    const pool = selectedVowels.length ? selectedVowels : VOWEL_IDS;
    const palOffset = Math.floor(Math.random() * PALS.length);
    return pool.map((letterId, idx) =>
      createSceneItem(
        settings,
        settings.sceneDurationSec,
        letterId,
        (idx + palOffset) % PALS.length
      )
    );
  }

  // Quiz mode: shuffled traversal of all selected letters
  if (settings.orderMode === 'qual_letra') {
    const shuffled = shuffleArray(lettersPool);
    const palOffset = Math.floor(Math.random() * PALS.length);
    return shuffled.map((letterId, idx) =>
      createSceneItem(
        settings,
        settings.sceneDurationSec,
        letterId,
        (idx + palOffset) % PALS.length
      )
    );
  }

  // Ordered educational modes (A->Z, Soletrando, ABC Cantado, ABC dos Animais)
  if (
    settings.orderMode === 'az' ||
    settings.orderMode === 'soletrando' ||
    settings.orderMode === 'abc_cantado' ||
    settings.orderMode === 'abc_animais'
  ) {
    const palOffset = Math.floor(Math.random() * PALS.length);
    return lettersPool.map((letterId, idx) =>
      createSceneItem(
        settings,
        settings.sceneDurationSec,
        letterId,
        (idx + palOffset) % PALS.length
      )
    );
  }

  // Random mode
  const durations = buildSceneDurations(
    settings.totalDurationSec,
    settings.sceneDurationSec
  );
  let letterBag = shuffleArray(lettersPool);
  const list: SceneItem[] = [];

  for (let i = 0; i < durations.length; i++) {
    if (letterBag.length === 0) {
      letterBag = shuffleArray(lettersPool);
      if (
        lettersPool.length > 1 &&
        list.length > 0 &&
        letterBag[0] === list[list.length - 1].letter.letter
      ) {
        const swapIdx = letterBag.findIndex(
          (l) => l !== list[list.length - 1].letter.letter
        );
        if (swapIdx > 0) {
          [letterBag[0], letterBag[swapIdx]] = [letterBag[swapIdx], letterBag[0]];
        }
      }
    }

    const pickedLetter = letterBag.shift();
    list.push(createSceneItem(settings, durations[i], pickedLetter));
  }

  return list;
}

function getSceneIndexAtTime(scenes: SceneItem[], timeSec: number): number {
  let accum = 0;
  for (let i = 0; i < scenes.length; i++) {
    if (timeSec < accum + scenes[i].durationSec || i === scenes.length - 1) {
      return i;
    }
    accum += scenes[i].durationSec;
  }
  return 0;
}

const DEFAULT_SETTINGS: SequenceSettings = {
  orderMode: 'az',
  totalDurationSec: 104,
  sceneDurationSec: 4,
  enabledLetters: [...LETTER_IDS],
  enabledStyles: STYLES.map((s) => s.id),
  backdropTheme: 'auto',
  entranceMode: 'auto',
  idleMode: 'auto',
  exitMode: 'auto',
  focusChoreography: true,
  showWordCards: true,
  showLabels: true,
  showProgressBar: true,
  enableAudio: true,
  varyExpressions: true,
  includeStitch: true,
};

export default function App() {
  const [settings, setSettings] = useState<SequenceSettings>(DEFAULT_SETTINGS);
  const [scenes, setScenes] = useState<SceneItem[]>(() =>
    generateSequence(DEFAULT_SETTINGS)
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoadingAssets, setIsLoadingAssets] = useState(true);
  const [editingScene, setEditingScene] = useState<SceneItem | null>(null);

  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState({ elapsed: 0, total: 0 });
  const [exportResult, setExportResult] = useState<ExportResult | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrubberRef = useRef<HTMLInputElement | null>(null);
  const timecodeRef = useRef<HTMLSpanElement | null>(null);
  const bitmapMapRef = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const audioRef = useRef<KidsAudioEngine | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);

  const currentTimeRef = useRef(0);
  const activeSceneIndexRef = useRef(0);
  const lastBeatRef = useRef(-1);
  const lastSceneChimeRef = useRef(-1);
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  if (!audioRef.current) {
    audioRef.current = new KidsAudioEngine();
  }

  const totalDuration = useMemo(
    () => scenes.reduce((sum, item) => sum + item.durationSec, 0),
    [scenes]
  );

  const syncDomTimeControls = useCallback(
    (timeSec: number, totalSec: number) => {
      if (scrubberRef.current) {
        scrubberRef.current.value = String(Math.min(timeSec, totalSec));
      }
      if (timecodeRef.current) {
        timecodeRef.current.textContent = `${formatTimecode(timeSec)} / ${formatTimecode(totalSec)}`;
      }
    },
    []
  );

  // Progressive background rasterization for all 26 A-Z scenes
  useEffect(() => {
    let cancelled = false;
    const prevMap = bitmapMapRef.current;
    const nextMap = new Map<string, HTMLCanvasElement>();

    const missingScenes: SceneItem[] = [];
    for (const sc of scenes) {
      const existing =
        prevMap.get(sc.id) ?? getCachedLetterCanvas(sc.letter, 760, false);
      if (existing) {
        nextMap.set(sc.id, existing);
      } else {
        missingScenes.push(sc);
      }
    }
    bitmapMapRef.current = nextMap;

    const initialBatch = missingScenes.slice(0, 4);
    const backgroundBatch = missingScenes.slice(4);

    if (initialBatch.length > 0) {
      setIsLoadingAssets(true);
    } else {
      setIsLoadingAssets(false);
    }

    const loadProgressive = async () => {
      if (initialBatch.length > 0) {
        await Promise.all(
          initialBatch.map(async (scene) => {
            const cv = await renderLetterToCanvas(scene.letter, 760, false, true);
            if (!cancelled) {
              bitmapMapRef.current.set(scene.id, cv);
            }
          })
        );
      }

      if (cancelled) return;
      setIsLoadingAssets(false);

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        renderFrameToCanvas(
          ctx,
          scenes,
          bitmapMapRef.current,
          currentTimeRef.current,
          settingsRef.current
        );
      }

      for (let i = 0; i < backgroundBatch.length; i += 3) {
        if (cancelled) return;
        const slice = backgroundBatch.slice(i, i + 3);
        await Promise.all(
          slice.map(async (scene) => {
            const cv = await renderLetterToCanvas(scene.letter, 760, false, false);
            if (!cancelled) {
              bitmapMapRef.current.set(scene.id, cv);
            }
          })
        );
        await new Promise((r) => setTimeout(r, 16));
      }
    };

    void loadProgressive();
    return () => {
      cancelled = true;
    };
  }, [scenes]);

  // Prioritize current + upcoming 2 scenes whenever activeSceneIndex changes
  useEffect(() => {
    const lookahead = scenes.slice(activeSceneIndex, activeSceneIndex + 3);
    for (const sc of lookahead) {
      if (!bitmapMapRef.current.has(sc.id)) {
        void renderLetterToCanvas(sc.letter, 760, false, true).then((cv) => {
          bitmapMapRef.current.set(sc.id, cv);
        });
      }
    }
  }, [activeSceneIndex, scenes]);

  // Draw paused frame when overlay/transition settings or seek time change
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && !isPlaying) {
      renderFrameToCanvas(
        ctx,
        scenes,
        bitmapMapRef.current,
        currentTimeRef.current,
        settings
      );
      syncDomTimeControls(currentTimeRef.current, totalDuration);
    }
  }, [currentTime, scenes, settings, isPlaying, totalDuration, syncDomTimeControls]);

  useEffect(() => {
    audioRef.current?.setMuted(isMuted || !settings.enableAudio);
  }, [isMuted, settings.enableAudio]);

  useEffect(() => {
    return () => {
      audioRef.current?.dispose();
    };
  }, []);

  // 60fps playback animation loop
  useEffect(() => {
    if (!isPlaying || !scenes.length || isExporting) return;

    let rafId = 0;
    let lastMs = performance.now();
    lastBeatRef.current = -1;
    lastSceneChimeRef.current = -1;

    const step = (nowMs: number) => {
      const dt = Math.min(0.1, (nowMs - lastMs) / 1000);
      lastMs = nowMs;

      let nextTime = currentTimeRef.current + dt;
      if (nextTime >= totalDuration) {
        nextTime = 0;
        lastBeatRef.current = -1;
        lastSceneChimeRef.current = -1;
      }

      currentTimeRef.current = nextTime;
      syncDomTimeControls(nextTime, totalDuration);

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        renderFrameToCanvas(
          ctx,
          scenes,
          bitmapMapRef.current,
          nextTime,
          settingsRef.current
        );
      }

      const idx = getSceneIndexAtTime(scenes, nextTime);
      if (idx !== activeSceneIndexRef.current) {
        activeSceneIndexRef.current = idx;
        setActiveSceneIndex(idx);
      }

      if (settingsRef.current.enableAudio && !isMuted && audioRef.current) {
        const beat = Math.floor(nextTime * 2);
        if (beat !== lastBeatRef.current) {
          lastBeatRef.current = beat;
          audioRef.current.playMarimbaStep(beat);
        }

        if (idx !== lastSceneChimeRef.current) {
          lastSceneChimeRef.current = idx;
          audioRef.current.playLetterChime(scenes[idx].letter.letter);
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, scenes, totalDuration, isMuted, isExporting, syncDomTimeControls]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (prev) {
        setCurrentTime(currentTimeRef.current);
      }
      return !prev;
    });
  }, []);

  const handleSeek = useCallback(
    (timeSec: number) => {
      const clamped = Math.max(0, Math.min(timeSec, totalDuration));
      currentTimeRef.current = clamped;
      setCurrentTime(clamped);
      const idx = getSceneIndexAtTime(scenes, clamped);
      activeSceneIndexRef.current = idx;
      setActiveSceneIndex(idx);
      syncDomTimeControls(clamped, totalDuration);
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        renderFrameToCanvas(ctx, scenes, bitmapMapRef.current, clamped, settingsRef.current);
      }
    },
    [scenes, totalDuration, syncDomTimeControls]
  );

  const handleChangeSettings = useCallback(
    (patch: Partial<SequenceSettings>) => {
      const prevMode = settingsRef.current.orderMode;
      const next = { ...settingsRef.current, ...patch };
      if (patch.orderMode === 'so_vogais' && patch.enabledLetters === undefined) {
        next.enabledLetters = [...VOWEL_IDS];
      } else if (
        patch.orderMode !== undefined &&
        patch.orderMode !== 'so_vogais' &&
        prevMode === 'so_vogais' &&
        patch.enabledLetters === undefined &&
        next.enabledLetters.length === VOWEL_IDS.length
      ) {
        next.enabledLetters = [...LETTER_IDS];
      }
      setSettings(next);

      if (
        patch.orderMode !== undefined ||
        patch.totalDurationSec !== undefined ||
        patch.sceneDurationSec !== undefined ||
        patch.enabledLetters !== undefined
      ) {
        const generated = generateSequence(next);
        setScenes(generated);
        currentTimeRef.current = 0;
        activeSceneIndexRef.current = 0;
        setCurrentTime(0);
        setActiveSceneIndex(0);
        setIsPlaying(false);
      } else if (
        patch.backdropTheme !== undefined ||
        patch.entranceMode !== undefined ||
        patch.idleMode !== undefined ||
        patch.exitMode !== undefined
      ) {
        setScenes((curr) =>
          curr.map((item) => ({
            ...item,
            backdrop:
              patch.backdropTheme !== undefined
                ? pickBackdrop(patch.backdropTheme)
                : item.backdrop,
            entrance:
              patch.entranceMode !== undefined
                ? pickEntrance(patch.entranceMode)
                : item.entrance,
            animation:
              patch.idleMode !== undefined
                ? pickIdle(patch.idleMode)
                : item.animation,
            exit:
              patch.exitMode !== undefined ? pickExit(patch.exitMode) : item.exit,
          }))
        );
      }
    },
    []
  );

  const handleGenerateSequence = useCallback(() => {
    const generated = generateSequence(settingsRef.current);
    setScenes(generated);
    currentTimeRef.current = 0;
    activeSceneIndexRef.current = 0;
    setCurrentTime(0);
    setActiveSceneIndex(0);
  }, []);

  const jumpToScene = useCallback(
    (index: number) => {
      let accum = 0;
      for (let i = 0; i < index && i < scenes.length; i++) {
        accum += scenes[i].durationSec;
      }
      currentTimeRef.current = accum;
      activeSceneIndexRef.current = index;
      setCurrentTime(accum);
      setActiveSceneIndex(index);
      syncDomTimeControls(accum, totalDuration);
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (ctx) {
        renderFrameToCanvas(ctx, scenes, bitmapMapRef.current, accum, settingsRef.current);
      }
    },
    [scenes, totalDuration, syncDomTimeControls]
  );

  const handlePrevScene = useCallback(() => {
    const prevIdx =
      activeSceneIndexRef.current > 0
        ? activeSceneIndexRef.current - 1
        : scenes.length - 1;
    jumpToScene(prevIdx);
  }, [scenes.length, jumpToScene]);

  const handleNextScene = useCallback(() => {
    const nextIdx =
      activeSceneIndexRef.current < scenes.length - 1
        ? activeSceneIndexRef.current + 1
        : 0;
    jumpToScene(nextIdx);
  }, [scenes.length, jumpToScene]);

  const handleRestart = useCallback(() => {
    jumpToScene(0);
  }, [jumpToScene]);

  const handleRerollScene = useCallback((id: string) => {
    setScenes((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        // Keep the same letter in A-Z order, reroll style/palette/expression
        return createSceneItem(
          settingsRef.current,
          item.durationSec,
          item.letter.letter
        );
      })
    );
  }, []);

  const handleSaveEditedScene = useCallback((updated: SceneItem) => {
    bitmapMapRef.current.delete(updated.id);
    setScenes((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
    setEditingScene(null);
  }, []);

  const handleRemoveScene = useCallback((id: string) => {
    setScenes((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const handleAddScene = useCallback((forcedLetter?: LetterId) => {
    const newScene = createSceneItem(
      settingsRef.current,
      settingsRef.current.sceneDurationSec,
      forcedLetter
    );
    setScenes((prev) => [...prev, newScene]);
  }, []);

  const handleStartExport = useCallback(async () => {
    if (!scenes.length || isExporting || !audioRef.current) return;

    setIsPlaying(false);
    setExportError(null);
    setExportResult(null);
    setIsExporting(true);
    setExportProgress({ elapsed: 0, total: totalDuration });

    const controller = new AbortController();
    exportAbortRef.current = controller;

    try {
      audioRef.current.setMuted(!settings.enableAudio);
      const result = await exportSequenceToVideo({
        scenes,
        bitmapMap: bitmapMapRef.current,
        settings,
        audioEngine: audioRef.current,
        onProgress: (elapsed, total) => setExportProgress({ elapsed, total }),
        signal: controller.signal,
      });
      setExportResult(result);
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) {
        setExportError(
          err instanceof Error
            ? err.message
            : 'Erro inesperado ao exportar o vídeo.'
        );
      }
    } finally {
      setIsExporting(false);
      audioRef.current.setMuted(isMuted || !settings.enableAudio);
    }
  }, [scenes, isExporting, totalDuration, settings, isMuted]);

  const handleCancelExport = useCallback(() => {
    exportAbortRef.current?.abort();
  }, []);

  const handleDownloadExport = useCallback(() => {
    if (!exportResult) return;
    const url = URL.createObjectURL(exportResult.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `alfabeto-az-kids-1920x1080.${exportResult.extension}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [exportResult]);

  return (
    <div className="min-h-screen bg-[#f3f5f1] text-[#1d2421]">
      <TopBar
        onExport={handleStartExport}
        isExporting={isExporting}
        hasScenes={scenes.length > 0}
      />

      <main className="mx-auto flex max-w-[1400px] flex-col gap-10 px-6 py-7">
        {/* Hero Title */}
        <section className="flex flex-col gap-1.5">
          <h1
            className="font-display text-3xl font-bold tracking-tight text-[#1d2421] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Gerador de vídeos infantis 1920×1080 com alfabeto de A a Z
          </h1>
          <p className="max-w-3xl text-sm text-[#56645e] sm:text-base">
            Crie vídeos animados percorrendo o alfabeto de A a Z com olhos,
            boca, 78 palavras ilustradas (com animais brasileiros), {IDLE_ANIMS.length}{' '}
            animações contínuas e {STYLES.length} estilos artesanais em Full HD.
          </p>
        </section>

        {/* Main Studio 2-Column Split */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(340px,1fr)]">
          <VideoStage
            canvasRef={canvasRef}
            scrubberRef={scrubberRef}
            timecodeRef={timecodeRef}
            scenes={scenes}
            currentTime={currentTime}
            totalDuration={totalDuration}
            activeSceneIndex={activeSceneIndex}
            showWordCards={settings.showWordCards}
            isPlaying={isPlaying}
            isMuted={isMuted}
            isLoadingAssets={isLoadingAssets}
            isExporting={isExporting}
            exportProgress={exportProgress}
            exportResult={exportResult}
            exportError={exportError}
            onTogglePlay={handleTogglePlay}
            onSeek={handleSeek}
            onPrevScene={handlePrevScene}
            onNextScene={handleNextScene}
            onRestart={handleRestart}
            onToggleMute={() => setIsMuted((m) => !m)}
            onCancelExport={handleCancelExport}
            onCloseExportResult={() => {
              setExportResult(null);
              setExportError(null);
            }}
            onDownloadExport={handleDownloadExport}
          />

          <ControlPanel
            settings={settings}
            sceneCount={scenes.length}
            actualTotalSec={totalDuration}
            onChangeSettings={handleChangeSettings}
            onGenerateSequence={handleGenerateSequence}
          />
        </div>

        {/* Full Sequence Timeline */}
        <TimelineStrip
          scenes={scenes}
          activeSceneIndex={activeSceneIndex}
          totalDuration={totalDuration}
          orderMode={settings.orderMode}
          showWordCards={settings.showWordCards}
          onSelectScene={jumpToScene}
          onRerollScene={handleRerollScene}
          onEditScene={setEditingScene}
          onRemoveScene={handleRemoveScene}
          onAddScene={() => handleAddScene()}
        />

        {/* Alphabet A-Z Catalog */}
        <LetterCatalogSection
          showWordCards={settings.showWordCards}
          onAddLetterToSequence={handleAddScene}
        />

        {/* YouTube Thumbnail & SEO Studio */}
        <ThumbnailSeoStudio scenes={scenes} orderMode={settings.orderMode} />
      </main>

      {editingScene && (
        <SceneEditorModal
          scene={editingScene}
          showWordCards={settings.showWordCards}
          onClose={() => setEditingScene(null)}
          onSave={handleSaveEditedScene}
        />
      )}
    </div>
  );
}

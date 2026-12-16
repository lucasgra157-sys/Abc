import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pencil, Plus, RefreshCw, Trash2 } from 'lucide-react';
import {
  LETTERS,
  STYLES,
  getCachedLetterCanvas,
  renderLetterToCanvas,
} from '../lib/letterEngine';
import { formatTimecode } from '../lib/videoRenderer';
import type { LetterConfig, SceneItem, SequenceOrderMode } from '../types/studio';

interface LetterThumbProps {
  letterCfg: LetterConfig;
}

const PAGE_SIZE = 26;

export const LetterThumb = memo(function LetterThumb({ letterCfg }: LetterThumbProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let active = true;
    const el = hostRef.current;
    if (!el) return;

    const mountCanvas = (cv: HTMLCanvasElement) => {
      if (!active || !hostRef.current) return;
      const copy = document.createElement('canvas');
      copy.width = cv.width;
      copy.height = cv.height;
      const ctx = copy.getContext('2d');
      if (ctx) ctx.drawImage(cv, 0, 0);
      copy.className = 'w-full h-full object-contain block';
      hostRef.current.replaceChildren(copy);
    };

    const cached = getCachedLetterCanvas(letterCfg, 220, true);
    if (cached) {
      mountCanvas(cached);
      return;
    }

    void renderLetterToCanvas(letterCfg, 220, true, false).then(mountCanvas);

    return () => {
      active = false;
    };
  }, [
    isVisible,
    letterCfg.letter,
    letterCfg.style,
    letterCfg.body,
    letterCfg.accent,
    letterCfg.shadow,
    letterCfg.cheek,
    letterCfg.mouth,
    letterCfg.expression,
    letterCfg.orn,
    letterCfg.stitch,
  ]);

  return (
    <div
      ref={hostRef}
      className="aspect-[256/212] w-full overflow-hidden rounded-lg bg-[#eceee9]"
    />
  );
});

interface TimelineStripProps {
  scenes: SceneItem[];
  activeSceneIndex: number;
  totalDuration: number;
  orderMode: SequenceOrderMode;
  showWordCards: boolean;
  onSelectScene: (index: number) => void;
  onRerollScene: (id: string) => void;
  onEditScene: (scene: SceneItem) => void;
  onRemoveScene: (id: string) => void;
  onAddScene: () => void;
}

const MODE_SUBTITLE: Record<SequenceOrderMode, string> = {
  az: 'em ordem alfabética A → Z',
  aleatorio: 'em ordem aleatória',
  soletrando: 'no modo Soletrando',
  qual_letra: 'no desafio Qual é a letra?',
  so_vogais: 'no modo Só vogais',
  abc_cantado: 'no modo ABC cantado',
  abc_animais: 'no ABC dos animais',
};

export const TimelineStrip = memo(function TimelineStrip({
  scenes,
  activeSceneIndex,
  totalDuration,
  orderMode,
  showWordCards,
  onSelectScene,
  onRerollScene,
  onEditScene,
  onRemoveScene,
  onAddScene,
}: TimelineStripProps) {
  const totalPages = Math.max(1, Math.ceil(scenes.length / PAGE_SIZE));
  const [page, setPage] = useState(0);

  useEffect(() => {
    const targetPage = Math.floor(activeSceneIndex / PAGE_SIZE);
    setPage((prev) => (prev === targetPage ? prev : targetPage));
  }, [activeSceneIndex]);

  const safePage = Math.min(page, totalPages - 1);

  const sceneStartTimes = useMemo(() => {
    const starts: number[] = [];
    let accum = 0;
    for (let i = 0; i < scenes.length; i++) {
      starts.push(accum);
      accum += scenes[i].durationSec;
    }
    return starts;
  }, [scenes]);

  const startIdx = safePage * PAGE_SIZE;
  const visibleScenes = scenes.slice(startIdx, startIdx + PAGE_SIZE);

  return (
    <section id="sequencia" className="flex flex-col gap-4 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1d2421]">
            Sequência de cenas
          </h2>
          <p className="mt-0.5 text-sm text-[#56645e]">
            {scenes.length} {scenes.length === 1 ? 'cena' : 'cenas'} {MODE_SUBTITLE[orderMode]} · Duração total{' '}
            <span className="font-mono-nums font-semibold text-[#1d2421]">
              {formatTimecode(totalDuration)}
            </span>{' '}
            · Clique em uma letra para visualizar
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {totalPages > 1 && (
            <div className="flex items-center gap-1 rounded-xl border border-[#d6dcd4] bg-white px-2 py-1">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={safePage === 0}
                aria-label="Página anterior de cenas"
                className="cursor-pointer rounded-lg p-1 text-[#56645e] hover:bg-[#f3f5f1] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono-nums px-1.5 text-xs font-medium text-[#1d2421]">
                {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, scenes.length)} de{' '}
                {scenes.length}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={safePage >= totalPages - 1}
                aria-label="Próxima página de cenas"
                className="cursor-pointer rounded-lg p-1 text-[#56645e] hover:bg-[#f3f5f1] disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onAddScene}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#d6dcd4] bg-white px-3.5 py-2 text-sm font-semibold text-[#1d2421] transition-colors hover:bg-[#f8faf7]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Adicionar cena</span>
          </button>
        </div>
      </div>

      {scenes.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#cfd6cc] bg-white px-6 py-12 text-center">
          <p className="text-sm text-[#56645e]">
            Nenhuma cena na sequência ainda. Adicione uma letra para começar.
          </p>
          <button
            type="button"
            onClick={onAddScene}
            className="cursor-pointer rounded-xl bg-[#2c7a73] px-4 py-2 text-sm font-semibold text-white hover:bg-[#23635d]"
          >
            Adicionar primeira letra
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {visibleScenes.map((scene, offset) => {
            const idx = startIdx + offset;
            const start = sceneStartTimes[idx] ?? 0;
            const isActive = idx === activeSceneIndex;
            const def = LETTERS[scene.letter.letter];
            const styleName =
              STYLES.find((s) => s.id === scene.letter.style)?.n ?? scene.letter.style;

            return (
              <div
                key={scene.id}
                className={`group flex flex-col gap-2 rounded-xl border p-2.5 transition-colors ${
                  isActive
                    ? 'border-[#2c7a73] bg-[#f4faf8] ring-1 ring-[#2c7a73]'
                    : 'border-[#d6dcd4] bg-white hover:border-[#9fb3ac]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectScene(idx)}
                  className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c7a73]"
                >
                  <LetterThumb letterCfg={scene.letter} />
                  <div className="mt-2 flex items-baseline justify-between gap-1">
                    <span className="truncate text-sm font-semibold text-[#1d2421]">
                      {showWordCards ? `${def.id} · ${scene.word || def.exemplo}` : def.nome}
                    </span>
                    <span className="font-mono-nums shrink-0 text-[11px] text-[#56645e]">
                      {formatTimecode(start)}
                    </span>
                  </div>
                  <p className="truncate text-xs text-[#56645e]">
                    {scene.letter.paletteName} · {styleName} · {scene.durationSec}s
                  </p>
                </button>

                <div className="flex items-center justify-between gap-1 border-t border-[#ecefe9] pt-2">
                  <span className="font-mono-nums text-[11px] font-medium text-[#707d77]">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onRerollScene(scene.id)}
                      title="Sortear estilo e expressão"
                      aria-label={`Sortear estilo da letra ${def.id} na cena ${idx + 1}`}
                      className="cursor-pointer rounded-md p-1.5 text-[#56645e] transition-colors hover:bg-[#eef1ec] hover:text-[#1d2421]"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditScene(scene)}
                      title="Editar letra"
                      aria-label={`Editar letra da cena ${idx + 1}`}
                      className="cursor-pointer rounded-md p-1.5 text-[#56645e] transition-colors hover:bg-[#eef1ec] hover:text-[#1d2421]"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveScene(scene.id)}
                      disabled={scenes.length <= 1}
                      title="Remover cena"
                      aria-label={`Remover cena ${idx + 1}`}
                      className="cursor-pointer rounded-md p-1.5 text-[#56645e] transition-colors hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
});

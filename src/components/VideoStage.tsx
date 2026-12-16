import type { RefObject } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Download,
  X,
} from 'lucide-react';
import { EXPRESSIONS, LETTERS, STYLES } from '../lib/letterEngine';
import { formatTimecode, type ExportResult } from '../lib/videoRenderer';
import type { SceneItem } from '../types/studio';

interface VideoStageProps {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  scrubberRef: RefObject<HTMLInputElement | null>;
  timecodeRef: RefObject<HTMLSpanElement | null>;
  scenes: SceneItem[];
  currentTime: number;
  totalDuration: number;
  activeSceneIndex: number;
  showWordCards: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  isLoadingAssets: boolean;
  isExporting: boolean;
  exportProgress: { elapsed: number; total: number };
  exportResult: ExportResult | null;
  exportError: string | null;
  onTogglePlay: () => void;
  onSeek: (timeSec: number) => void;
  onPrevScene: () => void;
  onNextScene: () => void;
  onRestart: () => void;
  onToggleMute: () => void;
  onCancelExport: () => void;
  onCloseExportResult: () => void;
  onDownloadExport: () => void;
}

export function VideoStage({
  canvasRef,
  scrubberRef,
  timecodeRef,
  scenes,
  currentTime,
  totalDuration,
  activeSceneIndex,
  showWordCards,
  isPlaying,
  isMuted,
  isLoadingAssets,
  isExporting,
  exportProgress,
  exportResult,
  exportError,
  onTogglePlay,
  onSeek,
  onPrevScene,
  onNextScene,
  onRestart,
  onToggleMute,
  onCancelExport,
  onCloseExportResult,
  onDownloadExport,
}: VideoStageProps) {
  const activeScene = scenes[activeSceneIndex];
  const activeLetterDef = activeScene ? LETTERS[activeScene.letter.letter] : null;
  const activeStyleName = activeScene
    ? STYLES.find((s) => s.id === activeScene.letter.style)?.n ?? activeScene.letter.style
    : '';
  const activeExpressionName = activeScene
    ? EXPRESSIONS.find((e) => e.id === activeScene.letter.expression)?.n ?? ''
    : '';

  const exportPct =
    exportProgress.total > 0
      ? Math.min(100, Math.round((exportProgress.elapsed / exportProgress.total) * 100))
      : 0;

  return (
    <section
      id="estudio"
      aria-label="Prévia do vídeo 1920 por 1080"
      className="flex flex-col gap-3 rounded-2xl border border-[#d6dcd4] bg-white p-4"
    >
      {/* Caption bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-baseline gap-2">
          <h2 className="font-display text-lg font-bold text-[#1d2421]">
            {activeLetterDef && activeScene
              ? showWordCards
                ? `${activeLetterDef.nome} · ${activeScene.word || activeLetterDef.exemplo}`
                : activeLetterDef.nome
              : 'Sem cena'}
          </h2>
          {activeScene && (
            <span className="text-sm text-[#56645e]">
              {activeScene.letter.paletteName} · {activeStyleName} · {activeExpressionName}
            </span>
          )}
        </div>
        <div className="font-mono-nums flex items-center gap-2 text-xs font-medium text-[#56645e]">
          <span>1920×1080</span>
          <span aria-hidden="true">·</span>
          <span>30 fps</span>
          <span aria-hidden="true">·</span>
          <span ref={timecodeRef} className="text-[#1d2421]">
            {formatTimecode(currentTime)} / {formatTimecode(totalDuration)}
          </span>
        </div>
      </div>

      {/* 16:9 1920x1080 Video Canvas */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#e3e7e0] bg-[#e9ebe7]">
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          onClick={onTogglePlay}
          className="h-full w-full cursor-pointer object-contain"
        />

        {isLoadingAssets && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#f3f5f1]/80 backdrop-blur-[2px]">
            <p className="text-sm font-medium text-[#1d2421]">
              Preparando letras do alfabeto A–Z...
            </p>
          </div>
        )}

        {/* Export Progress Overlay */}
        {(isExporting || exportResult || exportError) && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Exportação de vídeo 1920×1080"
            className="absolute inset-0 flex items-center justify-center bg-[#141a18]/75 p-6 backdrop-blur-sm"
          >
            <div className="w-full max-w-md rounded-2xl border border-[#d6dcd4] bg-white p-6 text-[#1d2421] shadow-lg">
              {isExporting && (
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        Gravando vídeo Full HD
                      </h3>
                      <p className="mt-1 text-sm text-[#56645e]">
                        Renderizando 1920×1080 em tempo real com áudio.
                      </p>
                    </div>
                    <span className="font-mono-nums text-lg font-bold text-[#2c7a73]">
                      {exportPct}%
                    </span>
                  </div>

                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#e6ebe4]">
                    <div
                      className="h-full bg-[#2c7a73] transition-[width] duration-150"
                      style={{ width: `${exportPct}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#56645e]">
                    <span className="font-mono-nums">
                      {formatTimecode(exportProgress.elapsed)} /{' '}
                      {formatTimecode(exportProgress.total)}
                    </span>
                    <button
                      type="button"
                      onClick={onCancelExport}
                      className="cursor-pointer rounded-lg border border-[#d6dcd4] px-3 py-1.5 font-semibold text-[#1d2421] transition-colors hover:bg-[#f3f5f1]"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}

              {!isExporting && exportResult && (
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        Vídeo 1920×1080 pronto
                      </h3>
                      <p className="mt-1 text-sm text-[#56645e]">
                        Arquivo .{exportResult.extension} ({(exportResult.blob.size / (1024 * 1024)).toFixed(1)} MB) pronto para enviar ao YouTube.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onCloseExportResult}
                      aria-label="Fechar"
                      className="cursor-pointer rounded-lg p-1.5 text-[#56645e] hover:bg-[#f3f5f1] hover:text-[#1d2421]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={onCloseExportResult}
                      className="cursor-pointer rounded-xl border border-[#d6dcd4] px-4 py-2 text-sm font-medium text-[#1d2421] hover:bg-[#f3f5f1]"
                    >
                      Voltar ao estúdio
                    </button>
                    <button
                      type="button"
                      onClick={onDownloadExport}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2c7a73] px-4 py-2 text-sm font-semibold text-white hover:bg-[#23635d]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Baixar vídeo</span>
                    </button>
                  </div>
                </div>
              )}

              {!isExporting && exportError && (
                <div className="flex flex-col gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-red-700">
                      Não foi possível exportar
                    </h3>
                    <p className="mt-1 text-sm text-[#56645e]">{exportError}</p>
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={onCloseExportResult}
                      className="cursor-pointer rounded-xl border border-[#d6dcd4] px-4 py-2 text-sm font-medium text-[#1d2421] hover:bg-[#f3f5f1]"
                    >
                      Fechar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Transport & Scrubber */}
      <div className="flex flex-col gap-2.5 px-1 pt-1">
        <input
          ref={scrubberRef}
          type="range"
          aria-label="Posição do vídeo"
          min={0}
          max={Math.max(0.1, totalDuration)}
          step={0.05}
          defaultValue={Math.min(currentTime, totalDuration)}
          onChange={(e) => onSeek(parseFloat(e.target.value))}
          className="h-2 w-full cursor-pointer accent-[#2c7a73]"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onTogglePlay}
              disabled={!scenes.length}
              aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-[#2c7a73] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#23635d] disabled:opacity-50"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pausar</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Reproduzir</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onPrevScene}
              disabled={!scenes.length}
              aria-label="Letra anterior"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421] transition-colors hover:bg-[#eef1ec] disabled:opacity-40"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onNextScene}
              disabled={!scenes.length}
              aria-label="Próxima letra"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421] transition-colors hover:bg-[#eef1ec] disabled:opacity-40"
            >
              <SkipForward className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onRestart}
              disabled={!scenes.length}
              aria-label="Reiniciar do começo"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421] transition-colors hover:bg-[#eef1ec] disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-nums text-xs text-[#56645e]">
              Cena {scenes.length ? activeSceneIndex + 1 : 0} de {scenes.length}
            </span>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted ? 'Ativar som' : 'Silenciar som'}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#d6dcd4] bg-[#f8faf7] px-3 text-xs font-medium text-[#1d2421] transition-colors hover:bg-[#eef1ec]"
            >
              {isMuted ? (
                <>
                  <VolumeX className="h-4 w-4 text-[#56645e]" />
                  <span>Sem som</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-[#2c7a73]" />
                  <span>Som ativo</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

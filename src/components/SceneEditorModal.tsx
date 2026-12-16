import { useState } from 'react';
import { X } from 'lucide-react';
import {
  EXPRESSIONS,
  LETTER_IDS,
  LETTERS,
  ORNS,
  PALS,
  STYLES,
  getWordOptions,
} from '../lib/letterEngine';
import {
  ENTRANCE_ANIMS,
  EXIT_ANIMS,
  IDLE_ANIMS,
} from '../lib/videoRenderer';
import { LetterThumb } from './TimelineStrip';
import type {
  BackdropTheme,
  EntranceAnimId,
  ExitAnimId,
  FaceExpression,
  IdleAnimId,
  SceneItem,
} from '../types/studio';

interface SceneEditorModalProps {
  scene: SceneItem;
  showWordCards: boolean;
  onClose: () => void;
  onSave: (updated: SceneItem) => void;
}

const BACKDROP_OPTIONS: { id: Exclude<BackdropTheme, 'auto'>; label: string }[] = [
  { id: 'jardim', label: 'Jardim Ensolarado' },
  { id: 'bosque', label: 'Bosque Mágico' },
  { id: 'nuvens', label: 'Nuvens do Amanhecer' },
  { id: 'atelie', label: 'Caderno de Ateliê' },
  { id: 'neon', label: 'Neon Noturno' },
  { id: 'steampunk', label: 'Oficina Steampunk' },
  { id: 'aurora', label: 'Céu Aurora Boreal' },
  { id: 'shabby', label: 'Shabby Chic Pastel' },
  { id: 'cartoon', label: 'Mundo Cartoon' },
  { id: 'synthwave', label: 'Horizonte Synthwave' },
  { id: 'artepop', label: 'Estúdio Arte Pop' },
];

export function SceneEditorModal({
  scene,
  showWordCards,
  onClose,
  onSave,
}: SceneEditorModalProps) {
  const [draft, setDraft] = useState<SceneItem>(() => ({
    ...scene,
    letter: { ...scene.letter },
  }));

  const updateLetter = (patch: Partial<SceneItem['letter']>) => {
    setDraft((prev) => {
      const nextLetter = { ...prev.letter, ...patch };
      const letterChanged = patch.letter && patch.letter !== prev.letter.letter;
      return {
        ...prev,
        letter: nextLetter,
        word: letterChanged ? getWordOptions(patch.letter!)[0].word : prev.word,
      };
    });
  };

  const selectPalette = (idx: number) => {
    const pal = PALS[idx];
    updateLetter({
      palIndex: idx,
      paletteName: pal.n,
      body: pal.body,
      accent: pal.accent,
      shadow: pal.shadow,
      cheek: pal.cheek,
      mouth: pal.mouth,
    });
  };

  const letterDef = LETTERS[draft.letter.letter];
  const wordOptions = getWordOptions(draft.letter.letter);
  const activeWord = draft.word || letterDef.exemplo;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Editar cena da letra"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141a18]/55 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#d6dcd4] bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-[#ecefe9] pb-4">
          <h2 className="font-display text-xl font-bold text-[#1d2421]">
            Editar letra da cena
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar editor"
            className="cursor-pointer rounded-lg p-1.5 text-[#56645e] hover:bg-[#f3f5f1] hover:text-[#1d2421]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">
          <div className="flex flex-col gap-3">
            <LetterThumb letterCfg={draft.letter} />
            <div className="text-center">
              <p className="font-display text-base font-bold text-[#1d2421]">
                {showWordCards ? `${letterDef.nome} · ${activeWord}` : letterDef.nome}
              </p>
              <p className="text-xs text-[#56645e]">
                {draft.letter.paletteName} ·{' '}
                {STYLES.find((s) => s.id === draft.letter.style)?.n}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Letter A-Z */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Letra (A–Z)
              </span>
              <div className="grid grid-cols-7 gap-1 sm:grid-cols-9">
                {LETTER_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => updateLetter({ letter: id })}
                    className={`font-display cursor-pointer rounded-lg border py-1.5 text-xs font-bold ${
                      draft.letter.letter === id
                        ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                        : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421]'
                    }`}
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>

            {showWordCards && (
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                  Palavra ilustrada ({draft.letter.letter})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {wordOptions.map((opt) => {
                    const selected = activeWord === opt.word;
                    return (
                      <button
                        key={opt.word}
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({ ...prev, word: opt.word }))
                        }
                        className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium ${
                          selected
                            ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                            : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421]'
                        }`}
                      >
                        {opt.word}
                        {opt.isBrazilianAnimal ? ' · Fauna BR' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Style */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Estilo artístico
              </span>
              <div className="flex max-h-36 flex-wrap gap-1.5 overflow-y-auto pr-1">
                {STYLES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => updateLetter({ style: st.id })}
                    className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      draft.letter.style === st.id
                        ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                        : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421]'
                    }`}
                  >
                    {st.n}
                  </button>
                ))}
              </div>
            </div>

            {/* Expression (eyes & mouth) */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Expressão (olhos e boca)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {EXPRESSIONS.map((ex) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => updateLetter({ expression: ex.id as FaceExpression })}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      draft.letter.expression === ex.id
                        ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                        : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421]'
                    }`}
                  >
                    {ex.n}
                  </button>
                ))}
              </div>
            </div>

            {/* Palette */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Paleta de cores
              </span>
              <div className="flex flex-wrap gap-2">
                {PALS.map((p, idx) => (
                  <button
                    key={p.n}
                    type="button"
                    title={p.n}
                    aria-label={p.n}
                    onClick={() => selectPalette(idx)}
                    className={`h-8 w-8 cursor-pointer rounded-full border-2 border-white ${
                      draft.letter.palIndex === idx
                        ? 'ring-2 ring-[#2c7a73]'
                        : 'ring-1 ring-[#cfd6cc]'
                    }`}
                    style={{
                      background: `conic-gradient(${p.body} 0 40%, ${p.accent} 0 75%, ${p.shadow} 0)`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Ornament & Backdrop */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                  Detalhe na letra
                </span>
                <select
                  value={draft.letter.orn}
                  onChange={(e) =>
                    updateLetter({ orn: e.target.value as SceneItem['letter']['orn'] })
                  }
                  className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-xs font-medium text-[#1d2421]"
                >
                  {ORNS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.n}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                  Cenário da cena
                </span>
                <select
                  value={draft.backdrop}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      backdrop: e.target.value as SceneItem['backdrop'],
                    }))
                  }
                  className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-xs font-medium text-[#1d2421]"
                >
                  {BACKDROP_OPTIONS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Scene Animations: Entrance / Idle / Exit */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                  Entrada
                </span>
                <select
                  value={draft.entrance}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      entrance: e.target.value as EntranceAnimId,
                    }))
                  }
                  className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-2 text-xs font-medium text-[#1d2421]"
                >
                  {ENTRANCE_ANIMS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                  Contínua
                </span>
                <select
                  value={draft.animation}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      animation: e.target.value as IdleAnimId,
                    }))
                  }
                  className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-2 text-xs font-medium text-[#1d2421]"
                >
                  {IDLE_ANIMS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                  Saída
                </span>
                <select
                  value={draft.exit}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      exit: e.target.value as ExitAnimId,
                    }))
                  }
                  className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-2 text-xs font-medium text-[#1d2421]"
                >
                  {EXIT_ANIMS.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Duration & Stitch */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <label className="flex items-center gap-2 text-xs font-medium text-[#1d2421]">
                <span>Duração (seg)</span>
                <input
                  type="number"
                  min={2}
                  max={20}
                  value={draft.durationSec}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      durationSec: Math.max(
                        2,
                        Math.min(20, parseInt(e.target.value, 10) || 3)
                      ),
                    }))
                  }
                  className="font-mono-nums w-16 rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2 py-1.5 text-center text-xs font-semibold"
                />
              </label>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#1d2421]">
                <input
                  type="checkbox"
                  checked={draft.letter.stitch}
                  onChange={(e) => updateLetter({ stitch: e.target.checked })}
                  className="h-4 w-4 accent-[#2c7a73]"
                />
                <span>Costura (feltro)</span>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#ecefe9] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl border border-[#d6dcd4] px-4 py-2 text-sm font-medium text-[#1d2421] hover:bg-[#f3f5f1]"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => onSave(draft)}
            className="cursor-pointer rounded-xl bg-[#2c7a73] px-5 py-2 text-sm font-semibold text-white hover:bg-[#23635d]"
          >
            Salvar alterações
          </button>
        </div>
      </div>
    </div>
  );
}

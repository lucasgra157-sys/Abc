import { memo } from 'react';
import { Plus } from 'lucide-react';
import {
  EXPRESSIONS,
  LETTER_IDS,
  LETTERS,
  PALS,
  STYLES,
  WORD_BANK,
} from '../lib/letterEngine';
import { LetterThumb } from './TimelineStrip';
import type { LetterConfig, LetterId } from '../types/studio';

interface LetterCatalogSectionProps {
  showWordCards: boolean;
  onAddLetterToSequence: (letterId: LetterId) => void;
}

export const LetterCatalogSection = memo(function LetterCatalogSection({
  showWordCards,
  onAddLetterToSequence,
}: LetterCatalogSectionProps) {
  return (
    <section id="modelos" className="flex flex-col gap-4 border-t border-[#dde2da] pt-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#1d2421]">
          Alfabeto completo de A a Z
        </h2>
        <p className="mt-0.5 text-sm text-[#56645e]">
          Todas as {LETTER_IDS.length} letras ilustradas com olhos, boca e 78 palavras (3 por letra com animais brasileiros) para a sequência do vídeo.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {LETTER_IDS.map((letterId, idx) => {
          const styleEntry = STYLES[idx % STYLES.length];
          const pal = PALS[idx % PALS.length];
          const expr = EXPRESSIONS[idx % EXPRESSIONS.length].id;
          const cfg: LetterConfig = {
            letter: letterId,
            style: styleEntry.id,
            palIndex: idx % PALS.length,
            paletteName: pal.n,
            body: pal.body,
            accent: pal.accent,
            shadow: pal.shadow,
            cheek: pal.cheek,
            mouth: pal.mouth,
            expression: expr,
            orn: idx % 3 === 0 ? 'estrelas' : idx % 3 === 1 ? 'flores' : 'nenhum',
            stitch: true,
          };

          const def = LETTERS[letterId];
          const words = WORD_BANK[letterId];

          return (
            <div
              key={letterId}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[#d6dcd4] bg-white p-3"
            >
              <div>
                <LetterThumb letterCfg={cfg} />
                <h3 className="font-display mt-2.5 text-base font-bold text-[#1d2421]">
                  {showWordCards ? `${def.id} · ${words[0].word}` : def.nome}
                </h3>
                {showWordCards && (
                  <p className="truncate text-xs font-medium text-[#2c7a73]">
                    {words.map((w) => w.word).join(' · ')}
                  </p>
                )}
                <p className="truncate text-xs text-[#56645e]">
                  {pal.n} · {styleEntry.n}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAddLetterToSequence(letterId)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-xs font-semibold text-[#1d2421] transition-colors hover:border-[#2c7a73] hover:bg-[#e9f4f2] hover:text-[#1d544f]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Incluir na sequência</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
});

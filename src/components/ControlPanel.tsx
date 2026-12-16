import { memo } from 'react';
import { Shuffle } from 'lucide-react';
import { LETTER_IDS, LETTERS, STYLES } from '../lib/letterEngine';
import {
  ENTRANCE_ANIMS,
  EXIT_ANIMS,
  IDLE_ANIMS,
  formatTimecode,
} from '../lib/videoRenderer';
import type {
  BackdropTheme,
  EntranceAnimId,
  ExitAnimId,
  IdleAnimId,
  LetterId,
  LetterStyleId,
  SequenceOrderMode,
  SequenceSettings,
} from '../types/studio';

interface ControlPanelProps {
  settings: SequenceSettings;
  sceneCount: number;
  actualTotalSec: number;
  onChangeSettings: (patch: Partial<SequenceSettings>) => void;
  onGenerateSequence: () => void;
}

const DURATION_PRESETS = [
  { label: '30s', sec: 30 },
  { label: '1 min', sec: 60 },
  { label: '2 min', sec: 120 },
  { label: '3 min', sec: 180 },
  { label: '5 min', sec: 300 },
];

const SCENE_DURATIONS = [2, 3, 4, 5, 6, 8, 10];

const BACKDROPS: { id: BackdropTheme; label: string }[] = [
  { id: 'auto', label: 'Aleatório' },
  { id: 'jardim', label: 'Jardim' },
  { id: 'bosque', label: 'Bosque' },
  { id: 'nuvens', label: 'Nuvens' },
  { id: 'atelie', label: 'Ateliê' },
  { id: 'neon', label: 'Neon' },
  { id: 'steampunk', label: 'Steampunk' },
  { id: 'aurora', label: 'Aurora' },
  { id: 'shabby', label: 'Shabby Chic' },
  { id: 'cartoon', label: 'Cartoon' },
  { id: 'synthwave', label: 'Synthwave' },
  { id: 'artepop', label: 'Arte Pop' },
];


const ORDER_MODES: { id: SequenceOrderMode; label: string }[] = [
  { id: 'az', label: 'Ordem A → Z' },
  { id: 'aleatorio', label: 'Aleatória' },
  { id: 'soletrando', label: 'Soletrando' },
  { id: 'qual_letra', label: 'Qual é a letra?' },
  { id: 'so_vogais', label: 'Só vogais' },
  { id: 'abc_cantado', label: 'ABC cantado' },
  { id: 'abc_animais', label: 'ABC dos animais' },
];

const MODE_DESCRIPTIONS: Record<Exclude<SequenceOrderMode, 'aleatorio'>, string> = {
  az: 'Percorre todas as letras selecionadas na ordem alfabética (A até Z).',
  soletrando: 'Soletra a palavra de cada letra passo a passo com bloquinhos animados.',
  qual_letra: 'Mostra o enigma "?" com pista visual antes de revelar a letra surpresa.',
  so_vogais: 'Foco especial nas 5 vogais (A, E, I, O, U) para alfabetização inicial.',
  abc_cantado: 'Letras cantando com barra musical A–Z no topo e notas musicais extras.',
  abc_animais: 'Prioriza bichos brasileiros e animais incríveis como Capivara, Onça, Tucano e Quati.',
};

export const ControlPanel = memo(function ControlPanel({
  settings,
  sceneCount,
  actualTotalSec,
  onChangeSettings,
  onGenerateSequence,
}: ControlPanelProps) {
  const mins = Math.floor(settings.totalDurationSec / 60);
  const secs = settings.totalDurationSec % 60;

  const updateMinutesSeconds = (newMins: number, newSecs: number) => {
    const m = Math.max(0, Math.min(20, Number.isFinite(newMins) ? newMins : 0));
    const s = Math.max(0, Math.min(59, Number.isFinite(newSecs) ? newSecs : 0));
    const total = Math.max(4, m * 60 + s);
    onChangeSettings({ totalDurationSec: total });
  };

  const toggleLetter = (id: LetterId) => {
    const exists = settings.enabledLetters.includes(id);
    if (exists && settings.enabledLetters.length === 1) return;
    const next = exists
      ? settings.enabledLetters.filter((l) => l !== id)
      : [...settings.enabledLetters, id].sort(
          (a, b) => LETTER_IDS.indexOf(a) - LETTER_IDS.indexOf(b)
        );
    onChangeSettings({ enabledLetters: next });
  };

  const toggleStyle = (id: LetterStyleId) => {
    const exists = settings.enabledStyles.includes(id);
    if (exists && settings.enabledStyles.length === 1) return;
    const next = exists
      ? settings.enabledStyles.filter((s) => s !== id)
      : [...settings.enabledStyles, id];
    onChangeSettings({ enabledStyles: next });
  };

  const vowelIds = LETTER_IDS.filter((id) => LETTERS[id].vowel);

  return (
    <aside
      aria-label="Configuração da sequência do alfabeto"
      className="flex flex-col gap-5 rounded-2xl border border-[#d6dcd4] bg-white p-5"
    >
      {/* 1. Order Mode + Total Duration */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
            Sequência e duração
          </h2>
          <span className="font-mono-nums text-xs text-[#56645e]">
            {sceneCount} cenas · {formatTimecode(actualTotalSec)}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ORDER_MODES.map((mode) => {
            const active = settings.orderMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onChangeSettings({ orderMode: mode.id })}
                aria-pressed={active}
                className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                    : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421] hover:bg-[#eef1ec]'
                }`}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        {settings.orderMode === 'aleatorio' ? (
          <>
            <div className="grid grid-cols-5 gap-1.5">
              {DURATION_PRESETS.map((p) => {
                const active = settings.totalDurationSec === p.sec;
                return (
                  <button
                    key={p.sec}
                    type="button"
                    onClick={() => onChangeSettings({ totalDurationSec: p.sec })}
                    aria-pressed={active}
                    className={`cursor-pointer whitespace-nowrap rounded-lg border px-2 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                        : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421] hover:bg-[#eef1ec]'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-0.5">
              <label className="flex items-center justify-between gap-2 rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-xs font-medium text-[#56645e]">
                <span>Minutos</span>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={mins}
                  onChange={(e) => updateMinutesSeconds(parseInt(e.target.value, 10), secs)}
                  className="font-mono-nums w-14 rounded bg-white px-2 py-1 text-right text-sm font-semibold text-[#1d2421] outline-1 outline-[#d6dcd4] focus:outline-[#2c7a73]"
                />
              </label>
              <label className="flex items-center justify-between gap-2 rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-xs font-medium text-[#56645e]">
                <span>Segundos</span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={secs}
                  onChange={(e) => updateMinutesSeconds(mins, parseInt(e.target.value, 10))}
                  className="font-mono-nums w-14 rounded bg-white px-2 py-1 text-right text-sm font-semibold text-[#1d2421] outline-1 outline-[#d6dcd4] focus:outline-[#2c7a73]"
                />
              </label>
            </div>
          </>
        ) : (
          <p className="rounded-lg border border-[#e3e7e0] bg-[#f8faf7] px-3 py-2 text-xs text-[#56645e]">
            {MODE_DESCRIPTIONS[settings.orderMode]}{' '}
            <span className="font-semibold text-[#1d2421]">
              ({settings.enabledLetters.length} letras)
            </span>
          </p>
        )}
      </div>

      <hr className="border-[#e6ebe4]" />

      {/* 2. Scene duration */}
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
            Tempo por letra
          </h2>
          <span className="font-mono-nums text-xs font-semibold text-[#1d2421]">
            {settings.sceneDurationSec}s por cena
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SCENE_DURATIONS.map((sec) => {
            const active = settings.sceneDurationSec === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => onChangeSettings({ sceneDurationSec: sec })}
                aria-pressed={active}
                className={`font-mono-nums cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                    : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421] hover:bg-[#eef1ec]'
                }`}
              >
                {sec}s
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-[#e6ebe4]" />

      {/* 3. Letters A-Z & Styles filter */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
            Letras A–Z ({settings.enabledLetters.length}/{LETTER_IDS.length})
          </h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onChangeSettings({ enabledLetters: vowelIds })}
              className="cursor-pointer text-xs font-semibold text-[#56645e] hover:text-[#1d2421] hover:underline"
            >
              Só vogais
            </button>
            {settings.enabledLetters.length < LETTER_IDS.length && (
              <button
                type="button"
                onClick={() => onChangeSettings({ enabledLetters: [...LETTER_IDS] })}
                className="cursor-pointer text-xs font-semibold text-[#2c7a73] hover:underline"
              >
                Todas A–Z
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 sm:grid-cols-9">
          {LETTER_IDS.map((id) => {
            const active = settings.enabledLetters.includes(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleLetter(id)}
                aria-pressed={active}
                className={`font-display cursor-pointer rounded-lg border py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'border-[#2c7a73] bg-[#e9f4f2] text-[#1d544f]'
                    : 'border-[#d6dcd4] bg-[#f8faf7] text-[#56645e] hover:text-[#1d2421]'
                }`}
              >
                {id}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
            Estilos artísticos ({settings.enabledStyles.length}/{STYLES.length})
          </h2>
          {settings.enabledStyles.length < STYLES.length && (
            <button
              type="button"
              onClick={() => onChangeSettings({ enabledStyles: STYLES.map((s) => s.id) })}
              className="cursor-pointer text-xs font-semibold text-[#2c7a73] hover:underline"
            >
              Selecionar todos
            </button>
          )}
        </div>
        <div className="flex max-h-44 flex-wrap gap-1.5 overflow-y-auto pr-1">
          {STYLES.map((st) => {
            const active = settings.enabledStyles.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => toggleStyle(st.id)}
                aria-pressed={active}
                className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[#2c7a73] bg-[#e9f4f2] text-[#1d544f]'
                    : 'border-[#d6dcd4] bg-[#f8faf7] text-[#56645e] hover:text-[#1d2421]'
                }`}
              >
                {st.n}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-[#e6ebe4]" />

      {/* 4. Backdrop & Animations */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
            Cenário 16:9
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {BACKDROPS.map((b) => {
              const active = settings.backdropTheme === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => onChangeSettings({ backdropTheme: b.id })}
                  aria-pressed={active}
                  className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                      : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421] hover:bg-[#eef1ec]'
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
              Entrada
            </span>
            <select
              value={settings.entranceMode}
              onChange={(e) =>
                onChangeSettings({
                  entranceMode: e.target.value as 'auto' | EntranceAnimId,
                })
              }
              className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-2 text-xs font-medium text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
            >
              <option value="auto">Aleatória (sorteada)</option>
              {ENTRANCE_ANIMS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
              Contínua
            </span>
            <select
              value={settings.idleMode}
              onChange={(e) =>
                onChangeSettings({
                  idleMode: e.target.value as 'auto' | IdleAnimId,
                })
              }
              className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-2 text-xs font-medium text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
            >
              <option value="auto">Aleatória (sorteada)</option>
              {IDLE_ANIMS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
              Saída
            </span>
            <select
              value={settings.exitMode}
              onChange={(e) =>
                onChangeSettings({
                  exitMode: e.target.value as 'auto' | ExitAnimId,
                })
              }
              className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-2 text-xs font-medium text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
            >
              <option value="auto">Aleatória (sorteada)</option>
              {EXIT_ANIMS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* 5. Kids Channel Overlays */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#1d2421] sm:col-span-2">
          <input
            type="checkbox"
            checked={settings.showWordCards}
            onChange={(e) =>
              onChangeSettings({ showWordCards: e.target.checked })
            }
            className="h-4 w-4 accent-[#2c7a73]"
          />
          <span>Exibir quadros com palavras da letra</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#1d2421] sm:col-span-2">
          <input
            type="checkbox"
            checked={settings.focusChoreography}
            onChange={(e) =>
              onChangeSettings({ focusChoreography: e.target.checked })
            }
            className="h-4 w-4 accent-[#2c7a73]"
          />
          <span>
            {settings.showWordCards
              ? 'Acender letra quando nomeada e encolher para o exemplo'
              : 'Acender letra quando nomeada'}
          </span>
        </label>

        <label
          className={`flex items-center gap-2.5 text-xs font-medium ${
            settings.showWordCards
              ? 'cursor-pointer text-[#1d2421]'
              : 'cursor-not-allowed text-[#94a09a]'
          }`}
        >
          <input
            type="checkbox"
            checked={settings.showWordCards && settings.showLabels}
            disabled={!settings.showWordCards}
            onChange={(e) => onChangeSettings({ showLabels: e.target.checked })}
            className="h-4 w-4 accent-[#2c7a73]"
          />
          <span>Cartão inferior (A de Abelha)</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#1d2421]">
          <input
            type="checkbox"
            checked={settings.showProgressBar}
            onChange={(e) => onChangeSettings({ showProgressBar: e.target.checked })}
            className="h-4 w-4 accent-[#2c7a73]"
          />
          <span>Contador e barra inferior</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#1d2421]">
          <input
            type="checkbox"
            checked={settings.enableAudio}
            onChange={(e) => onChangeSettings({ enableAudio: e.target.checked })}
            className="h-4 w-4 accent-[#2c7a73]"
          />
          <span>Melodia e sininhos musicais</span>
        </label>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#1d2421]">
          <input
            type="checkbox"
            checked={settings.varyExpressions}
            onChange={(e) => onChangeSettings({ varyExpressions: e.target.checked })}
            className="h-4 w-4 accent-[#2c7a73]"
          />
          <span>Variar expressões (olhos e boca)</span>
        </label>
      </div>

      {/* Generate CTA */}
      <button
        type="button"
        onClick={onGenerateSequence}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1d2421] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2d3833] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d2421]"
      >
        <Shuffle className="h-4 w-4" aria-hidden="true" />
        <span>
          {settings.orderMode === 'aleatorio'
            ? 'Gerar nova sequência aleatória'
            : 'Sortear estilos, cores e palavras'}
        </span>
      </button>
    </aside>
  );
});

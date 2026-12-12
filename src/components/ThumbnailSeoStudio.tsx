import { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  CircleAlert,
  Copy,
  Download,
  RefreshCw,
  Shuffle,
} from 'lucide-react';
import {
  LETTER_IDS,
  LETTERS,
  PALS,
  STYLES,
  createRandomLetterConfig,
} from '../lib/letterEngine';
import { generateYoutubeSeoPackage, type SeoGoal } from '../lib/seoGenerator';
import {
  THUMB_HEIGHT,
  THUMB_WIDTH,
  downloadThumbnailPng,
  renderThumbnailToCanvas,
} from '../lib/thumbnailRenderer';
import type {
  LetterConfig,
  LetterId,
  LetterStyleId,
  SceneItem,
  ThumbnailBackdrop,
  ThumbnailConfig,
  ThumbnailLayout,
} from '../types/studio';

interface ThumbnailSeoStudioProps {
  scenes: SceneItem[];
}

const LAYOUT_OPTIONS: { id: ThumbnailLayout; label: string }[] = [
  { id: 'trio', label: 'Trio A · B · C' },
  { id: 'dupla', label: 'Dupla' },
  { id: 'destaque', label: 'Destaque central' },
];

const BACKDROP_OPTIONS: { id: ThumbnailBackdrop; label: string }[] = [
  { id: 'arcoiris', label: 'Arco-íris' },
  { id: 'jardim', label: 'Jardim' },
  { id: 'noite', label: 'Noite estrelada' },
  { id: 'atelie', label: 'Ateliê' },
  { id: 'neon', label: 'Neon' },
  { id: 'steampunk', label: 'Steampunk' },
  { id: 'aurora', label: 'Aurora' },
  { id: 'shabby', label: 'Shabby Chic' },
  { id: 'cartoon', label: 'Cartoon' },
  { id: 'synthwave', label: 'Synthwave' },
  { id: 'artepop', label: 'Arte Pop' },
];

const ACCENT_COLORS = ['#1d2421', '#d23a2e', '#2c7a73', '#1d4ed8', '#9333ea'];

const SEO_GOALS: { id: SeoGoal; label: string }[] = [
  { id: 'educativo', label: 'Alfabeto A–Z' },
  { id: 'cores', label: 'Cores e letras' },
  { id: 'sons', label: 'Musical' },
  { id: 'calma', label: 'Calmo / Ninar' },
];

function pickInitialLettersFromScenes(scenes: SceneItem[]): LetterConfig[] {
  const picked: LetterConfig[] = [];
  const usedLetters = new Set<string>();
  for (const sc of scenes) {
    if (!usedLetters.has(sc.letter.letter)) {
      usedLetters.add(sc.letter.letter);
      picked.push({ ...sc.letter });
    }
    if (picked.length === 3) break;
  }
  const fallbackIds: LetterId[] = ['A', 'B', 'C'];
  while (picked.length < 3) {
    picked.push(
      createRandomLetterConfig(
        LETTER_IDS,
        ['feltro', 'aquarela', 'papel', 'flat'],
        { varyExpressions: true, includeStitch: true },
        fallbackIds[picked.length]
      )
    );
  }
  return picked;
}

export const ThumbnailSeoStudio = memo(function ThumbnailSeoStudio({
  scenes,
}: ThumbnailSeoStudioProps) {
  const thumbCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [thumbConfig, setThumbConfig] = useState<ThumbnailConfig>(() => ({
    layout: 'trio',
    backdrop: 'arcoiris',
    headline: 'ALFABETO DE A A Z!',
    subheadline: 'APRENDA AS LETRAS · DESENHO INFANTIL',
    accentColor: '#1d2421',
    showSunburst: true,
    showBadge: true,
    badgeText: 'FULL HD',
    letters: pickInitialLettersFromScenes(scenes),
  }));

  const [seoGoal, setSeoGoal] = useState<SeoGoal>('educativo');
  const [focusKeyword, setFocusKeyword] = useState('');
  const [selectedTitleIdx, setSelectedTitleIdx] = useState(0);
  const [customTitle, setCustomTitle] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [customTags, setCustomTags] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const generatedSeo = useMemo(
    () => generateYoutubeSeoPackage(scenes, seoGoal, focusKeyword),
    [scenes, seoGoal, focusKeyword]
  );

  useEffect(() => {
    setCustomTitle(generatedSeo.titleOptions[selectedTitleIdx] || generatedSeo.titleOptions[0]);
    setCustomDescription(generatedSeo.description);
    setCustomTags(generatedSeo.tagsString);
  }, [generatedSeo, selectedTitleIdx]);

  useEffect(() => {
    const canvas = thumbCanvasRef.current;
    if (!canvas) return;
    void renderThumbnailToCanvas(canvas, thumbConfig);
  }, [thumbConfig]);

  const handleUseSequenceLetters = () => {
    setThumbConfig((prev) => ({
      ...prev,
      letters: pickInitialLettersFromScenes(scenes),
    }));
  };

  const handleRandomizeThumb = () => {
    const styles: LetterStyleId[] = [
      'feltro',
      'aquarela',
      'papel',
      'flat',
      'neon',
      'steampunk',
      'aurora',
      'shabby',
      'cartoon',
      'synthwave',
      'artepop',
    ];
    const defaultLetters: LetterId[] = ['A', 'B', 'C'];
    const letters = [0, 1, 2].map((i) =>
      createRandomLetterConfig(
        LETTER_IDS,
        styles,
        { varyExpressions: true, includeStitch: true },
        defaultLetters[i]
      )
    );
    const backdrops: ThumbnailBackdrop[] = [
      'arcoiris',
      'jardim',
      'noite',
      'atelie',
      'neon',
      'steampunk',
      'aurora',
      'shabby',
      'cartoon',
      'synthwave',
      'artepop',
    ];
    setThumbConfig((prev) => ({
      ...prev,
      backdrop: backdrops[Math.floor(Math.random() * backdrops.length)],
      letters,
    }));
  };

  const updateThumbLetter = (
    slotIdx: number,
    patch: { letter?: LetterId; style?: LetterStyleId; palIndex?: number }
  ) => {
    setThumbConfig((prev) => {
      const nextLetters = prev.letters.map((item, i) => {
        if (i !== slotIdx) return item;
        const pal =
          patch.palIndex !== undefined ? PALS[patch.palIndex] : undefined;
        return {
          ...item,
          ...(patch.letter ? { letter: patch.letter } : {}),
          ...(patch.style ? { style: patch.style } : {}),
          ...(pal && patch.palIndex !== undefined
            ? {
                palIndex: patch.palIndex,
                paletteName: pal.n,
                body: pal.body,
                accent: pal.accent,
                shadow: pal.shadow,
                cheek: pal.cheek,
                mouth: pal.mouth,
              }
            : {}),
        };
      });
      return { ...prev, letters: nextLetters };
    });
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField((cur) => (cur === key ? null : cur)), 1800);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const titleLen = customTitle.trim().length;
  const tagsLen = customTags.trim().length;
  const titleLengthGood = titleLen >= 35 && titleLen <= 75;
  const hasChapters = customDescription.includes('00:00');
  const tagsWithinLimit = tagsLen > 40 && tagsLen <= 500;

  const visibleSlots =
    thumbConfig.layout === 'destaque'
      ? 1
      : thumbConfig.layout === 'dupla'
        ? 2
        : 3;

  return (
    <section
      id="thumbnail-seo"
      className="flex flex-col gap-5 border-t border-[#dde2da] pt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#1d2421]">
            Criador de Thumbnail e SEO para YouTube
          </h2>
          <p className="mt-0.5 text-sm text-[#56645e]">
            Gere a capa em 1280×720 e copie título, capítulos A–Z automáticos e tags otimizadas para o vídeo.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {/* Left: 1280x720 Thumbnail Creator */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[#d6dcd4] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-[#1d2421]">
              Thumbnail 1280×720
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUseSequenceLetters}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-1.5 text-xs font-medium text-[#1d2421] hover:bg-[#eef1ec]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Puxar da sequência</span>
              </button>
              <button
                type="button"
                onClick={handleRandomizeThumb}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-2.5 py-1.5 text-xs font-medium text-[#1d2421] hover:bg-[#eef1ec]"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sortear capa</span>
              </button>
            </div>
          </div>

          <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#e3e7e0] bg-[#e9ebe7]">
            <canvas
              ref={thumbCanvasRef}
              width={THUMB_WIDTH}
              height={THUMB_HEIGHT}
              className="h-full w-full object-contain"
            />
          </div>

          {/* Layout & Backdrop */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Composição
              </span>
              <div className="flex flex-wrap gap-1.5">
                {LAYOUT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setThumbConfig((prev) => ({ ...prev, layout: opt.id }))
                    }
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      thumbConfig.layout === opt.id
                        ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                        : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Fundo da capa
              </span>
              <div className="flex flex-wrap gap-1.5">
                {BACKDROP_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setThumbConfig((prev) => ({ ...prev, backdrop: opt.id }))
                    }
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      thumbConfig.backdrop === opt.id
                        ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                        : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Headline & Subheadline */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs font-medium text-[#56645e]">
              <span>Texto principal da capa</span>
              <input
                type="text"
                maxLength={32}
                value={thumbConfig.headline}
                onChange={(e) =>
                  setThumbConfig((prev) => ({ ...prev, headline: e.target.value }))
                }
                className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-sm font-semibold text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-medium text-[#56645e]">
              <span>Faixa complementar</span>
              <input
                type="text"
                maxLength={40}
                value={thumbConfig.subheadline}
                onChange={(e) =>
                  setThumbConfig((prev) => ({
                    ...prev,
                    subheadline: e.target.value,
                  }))
                }
                className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-sm text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
              />
            </label>
          </div>

          {/* Letter slots customization */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
              Letras na capa
            </span>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {thumbConfig.letters.slice(0, visibleSlots).map((letterCfg, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-1.5 rounded-xl border border-[#e3e7e0] bg-[#f8faf7] p-2.5"
                >
                  <span className="text-[11px] font-semibold text-[#56645e]">
                    Letra {idx + 1}
                  </span>
                  <select
                    aria-label={`Letra ${idx + 1} na capa`}
                    value={letterCfg.letter}
                    onChange={(e) =>
                      updateThumbLetter(idx, { letter: e.target.value as LetterId })
                    }
                    className="rounded-md border border-[#d6dcd4] bg-white px-2 py-1 text-xs font-medium text-[#1d2421]"
                  >
                    {LETTER_IDS.map((l) => (
                      <option key={l} value={l}>
                        {l} · {LETTERS[l].exemplo}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label={`Estilo da letra ${idx + 1} na capa`}
                    value={letterCfg.style}
                    onChange={(e) =>
                      updateThumbLetter(idx, { style: e.target.value as LetterStyleId })
                    }
                    className="rounded-md border border-[#d6dcd4] bg-white px-2 py-1 text-xs text-[#1d2421]"
                  >
                    {STYLES.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.n}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label={`Cor da letra ${idx + 1} na capa`}
                    value={letterCfg.palIndex}
                    onChange={(e) =>
                      updateThumbLetter(idx, { palIndex: parseInt(e.target.value, 10) })
                    }
                    className="rounded-md border border-[#d6dcd4] bg-white px-2 py-1 text-xs text-[#1d2421]"
                  >
                    {PALS.map((p, pIdx) => (
                      <option key={p.n} value={pIdx}>
                        {p.n}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* Options & Download */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ecefe9] pt-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                {ACCENT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Cor do título ${c}`}
                    onClick={() =>
                      setThumbConfig((prev) => ({ ...prev, accentColor: c }))
                    }
                    className={`h-6 w-6 cursor-pointer rounded-full border-2 border-white ${
                      thumbConfig.accentColor === c
                        ? 'ring-2 ring-[#2c7a73]'
                        : 'ring-1 ring-[#cfd6cc]'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>

              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#1d2421]">
                <input
                  type="checkbox"
                  checked={thumbConfig.showSunburst}
                  onChange={(e) =>
                    setThumbConfig((prev) => ({
                      ...prev,
                      showSunburst: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#2c7a73]"
                />
                <span>Raios de sol</span>
              </label>

              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#1d2421]">
                <input
                  type="checkbox"
                  checked={thumbConfig.showBadge}
                  onChange={(e) =>
                    setThumbConfig((prev) => ({
                      ...prev,
                      showBadge: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#2c7a73]"
                />
                <span>Selo</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => {
                if (thumbCanvasRef.current) {
                  downloadThumbnailPng(thumbCanvasRef.current);
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2c7a73] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#23635d]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Baixar PNG 1280×720</span>
            </button>
          </div>
        </div>

        {/* Right: YouTube Kids SEO Assistant */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[#d6dcd4] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold text-[#1d2421]">
              SEO para YouTube Kids
            </h3>
            <span className="text-xs text-[#56645e]">
              {generatedSeo.lettersSummary.length} letras na sequência
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Foco do vídeo
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SEO_GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSeoGoal(g.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      seoGoal === g.id
                        ? 'border-[#2c7a73] bg-[#2c7a73] text-white'
                        : 'border-[#d6dcd4] bg-[#f8faf7] text-[#1d2421]'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-1.5 text-xs font-bold tracking-wider text-[#56645e] uppercase">
              <span>Palavra-chave extra</span>
              <input
                type="text"
                placeholder="Ex.: ABC Divertido, Cores"
                value={focusKeyword}
                onChange={(e) => setFocusKeyword(e.target.value)}
                className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-sm font-normal tracking-normal normal-case text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
              />
            </label>
          </div>

          {/* Title suggestions + Editor */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Título sugerido
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono-nums text-xs font-medium ${
                    titleLengthGood ? 'text-[#2c7a73]' : 'text-amber-700'
                  }`}
                >
                  {titleLen} / 100
                </span>
                <button
                  type="button"
                  onClick={() => copyText('title', customTitle)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#d6dcd4] bg-[#f8faf7] px-2 py-1 text-xs font-medium text-[#1d2421] hover:bg-[#eef1ec]"
                >
                  {copiedField === 'title' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2c7a73]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {generatedSeo.titleOptions.map((_opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedTitleIdx(idx)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium ${
                    selectedTitleIdx === idx
                      ? 'border-[#2c7a73] bg-[#e9f4f2] text-[#1d544f]'
                      : 'border-[#d6dcd4] bg-[#f8faf7] text-[#56645e]'
                  }`}
                >
                  Opção {idx + 1}
                </button>
              ))}
            </div>

            <input
              type="text"
              aria-label="Título do vídeo para YouTube"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="rounded-lg border border-[#d6dcd4] bg-[#f8faf7] px-3 py-2 text-sm font-semibold text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
            />
          </div>

          {/* Description with auto chapters */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Descrição com capítulos A–Z
              </span>
              <button
                type="button"
                onClick={() => copyText('desc', customDescription)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#d6dcd4] bg-[#f8faf7] px-2 py-1 text-xs font-medium text-[#1d2421] hover:bg-[#eef1ec]"
              >
                {copiedField === 'desc' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2c7a73]" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
            <textarea
              rows={6}
              aria-label="Descrição do vídeo para YouTube"
              value={customDescription}
              onChange={(e) => setCustomDescription(e.target.value)}
              className="font-mono-nums w-full rounded-lg border border-[#d6dcd4] bg-[#f8faf7] p-3 text-xs leading-relaxed text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
            />
          </div>

          {/* Tags up to 500 chars */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-[#56645e] uppercase">
                Tags para YouTube Studio
              </span>
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono-nums text-xs font-medium ${
                    tagsWithinLimit ? 'text-[#2c7a73]' : 'text-amber-700'
                  }`}
                >
                  {tagsLen} / 500
                </span>
                <button
                  type="button"
                  onClick={() => copyText('tags', customTags)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#d6dcd4] bg-[#f8faf7] px-2 py-1 text-xs font-medium text-[#1d2421] hover:bg-[#eef1ec]"
                >
                  {copiedField === 'tags' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2c7a73]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            <textarea
              rows={3}
              aria-label="Tags para YouTube"
              value={customTags}
              onChange={(e) => setCustomTags(e.target.value)}
              className="w-full rounded-lg border border-[#d6dcd4] bg-[#f8faf7] p-3 text-xs leading-relaxed text-[#1d2421] focus:border-[#2c7a73] focus:outline-none"
            />
          </div>

          {/* SEO Checklist */}
          <div className="grid grid-cols-1 gap-2 border-t border-[#ecefe9] pt-3 sm:grid-cols-2">
            <div className="flex items-center gap-2 text-xs text-[#1d2421]">
              {titleLengthGood ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2c7a73]" />
              ) : (
                <CircleAlert className="h-4 w-4 shrink-0 text-amber-600" />
              )}
              <span>
                Título entre 35 e 75 caracteres ({titleLen})
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#1d2421]">
              {hasChapters ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2c7a73]" />
              ) : (
                <CircleAlert className="h-4 w-4 shrink-0 text-amber-600" />
              )}
              <span>Capítulos com minutagem na descrição</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#1d2421]">
              {tagsWithinLimit ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2c7a73]" />
              ) : (
                <CircleAlert className="h-4 w-4 shrink-0 text-amber-600" />
              )}
              <span>Tags dentro do limite de 500 caracteres</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#1d2421]">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2c7a73]" />
              <span>Letras A–Z da sequência listadas no SEO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

import { Download } from 'lucide-react';

interface TopBarProps {
  onExport: () => void;
  isExporting: boolean;
  hasScenes: boolean;
}

export function TopBar({ onExport, isExporting, hasScenes }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#d6dcd4] bg-[#f3f5f1]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-6 py-3.5">
        <a
          href="#estudio"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-tight text-[#1d2421]"
        >
          Ateliê Alfabeto
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 text-sm font-medium text-[#56645e] md:flex"
        >
          <a
            href="#estudio"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1d2421] hover:underline underline-offset-4"
          >
            Estúdio
          </a>
          <a
            href="#sequencia"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1d2421] hover:underline underline-offset-4"
          >
            Sequência A–Z
          </a>
          <a
            href="#modelos"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1d2421] hover:underline underline-offset-4"
          >
            Letras
          </a>
          <a
            href="#thumbnail-seo"
            className="shrink-0 whitespace-nowrap transition-colors hover:text-[#1d2421] hover:underline underline-offset-4"
          >
            Thumbnail e SEO
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onExport}
            disabled={isExporting || !hasScenes}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#2c7a73] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#23635d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c7a73] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{isExporting ? 'Exportando...' : 'Exportar 1920×1080'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

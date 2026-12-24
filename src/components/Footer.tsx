import type { PageView } from '../data/rekraftData';

interface FooterProps {
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenLogin: () => void;
}

export function Footer({ onNavigate, onOpenLogin }: FooterProps) {
  return (
    <footer className="w-[min(1160px,calc(100%-36px))] mx-auto pt-12 pb-8">
      <div className="flex flex-col sm:flex-row justify-between gap-8 pb-8 border-b border-line">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('home', 'home')}
            className="font-display font-extrabold text-[26px] tracking-[-1.5px] text-forest cursor-pointer hover:opacity-90 transition-opacity"
          >
            ReKraft<span className="text-terracotta">.</span>
          </button>
          <p className="text-[13px] leading-[1.65] text-muted max-w-[340px] mt-2.5">
            Giving unused materials a new purpose through creative ideas and
            skilled local hands.
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-medium text-muted"
          aria-label="Footer navigation"
        >
          <button
            type="button"
            onClick={() => onNavigate('studio')}
            className="hover:text-forest transition-colors cursor-pointer"
          >
            Create
          </button>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="hover:text-forest transition-colors cursor-pointer"
          >
            Explore creations
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'how')}
            className="hover:text-forest transition-colors cursor-pointer"
          >
            How it works
          </button>
          <button
            type="button"
            onClick={() => onNavigate('artisans')}
            className="hover:text-forest transition-colors cursor-pointer"
          >
            Artisans
          </button>
          <button
            type="button"
            onClick={onOpenLogin}
            className="hover:text-forest transition-colors cursor-pointer"
          >
            Log in
          </button>
        </nav>
      </div>

      <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#89928a]">
        <span>© 2026 ReKraft. A concept for a more creative tomorrow.</span>
        <span>Interactive frontend preview with sample analysis data</span>
      </div>
    </footer>
  );
}

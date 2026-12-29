import { useEffect, useState } from 'react';
import { ArrowUpRight, Bookmark, Menu, X } from 'lucide-react';
import type { PageView } from '../data/rekraftData';

interface NavbarProps {
  activeView: PageView;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onOpenLogin: () => void;
  onOpenArtisanDashboard: () => void;
  onOpenSaved: () => void;
  savedCount: number;
  notificationCount: number;
  userRole: string | null;
}

const NAV_ITEMS: { label: string; view: PageView; sectionId?: string }[] = [
  { label: 'Home', view: 'home', sectionId: 'home' },
  { label: 'Create', view: 'studio' },
  { label: 'Explore creations', view: 'explore' },
  { label: 'How it works', view: 'home', sectionId: 'how' },
  { label: 'Artisans', view: 'artisans' },
];

export function Navbar({
  activeView,
  onNavigate,
  onOpenLogin,
  onOpenArtisanDashboard,
  onOpenSaved,
  savedCount,
  notificationCount,
  userRole,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 20);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, (top / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeView]);

  const handleNavClick = (view: PageView, sectionId?: string) => {
    setMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-cream/92 backdrop-blur-md shadow-[0_6px_24px_rgba(35,55,43,0.06)] border-b border-line/80'
          : 'bg-cream/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* Subtle scroll progress bar */}
      <div
        className="h-[2px] bg-terracotta transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="w-[min(1160px,calc(100%-36px))] mx-auto h-[74px] sm:h-[82px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home', 'home')}
          className="font-display font-extrabold text-[25px] sm:text-[27px] tracking-[-1.5px] text-forest whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest rounded"
        >
          ReKraft<span className="text-terracotta">.</span>
        </button>

        {/* Desktop Links */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === item.view &&
              !(item.sectionId === 'how' && activeView === 'home');
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view, item.sectionId)}
                className={`group relative py-1 text-[14px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest rounded ${
                  isActive
                    ? 'text-forest'
                    : 'text-[#4d5b51] hover:text-forest'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-terracotta transition-transform duration-300 origin-left ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {savedCount > 0 && (
            <button
              type="button"
              onClick={onOpenSaved}
              aria-label={`View ${savedCount} saved ideas${
                notificationCount
                  ? ` and ${notificationCount} new artisan ${
                      notificationCount === 1 ? 'response' : 'responses'
                    }`
                  : ''
              }`}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-bold text-forest rounded-xl hover:bg-sage-soft transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="relative">
                <Bookmark className="w-4 h-4 text-terracotta fill-terracotta/20" />
                {notificationCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-terracotta px-1 text-[9px] font-extrabold leading-none text-white">
                    {notificationCount}
                  </span>
                )}
              </span>
              <span className="tabular-nums">{savedCount}</span>
            </button>
          )}
          {userRole === 'Artisan' && (
            <button
              type="button"
              onClick={onOpenArtisanDashboard}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-bold text-forest rounded-xl hover:bg-sage-soft transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Artisan dashboard
            </button>
          )}
          <button
            type="button"
            onClick={onOpenLogin}
            className="text-[13px] sm:text-[14px] font-bold text-forest px-2.5 sm:px-3.5 py-2.5 rounded-xl hover:bg-sage-soft/80 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-forest"
          >
            {userRole ? `${userRole}` : 'Log in'}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('studio')}
            className="inline-flex items-center gap-1.5 rounded-[12px] px-3.5 sm:px-5 py-2.5 sm:py-3 bg-terracotta text-white text-[12px] sm:text-[14px] font-extrabold shadow-[0_7px_18px_rgba(233,133,82,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_12px_24px_rgba(233,133,82,0.34)] active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Start creating
            <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-forest hover:bg-sage-soft transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu with smooth Tailwind transition */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-4 mb-4 p-3 rounded-2xl bg-white shadow-[0_18px_55px_rgba(35,55,43,0.12)] border border-line/70 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.view && !item.sectionId;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view, item.sectionId)}
                className={`w-full text-left px-4 py-3 rounded-xl text-[14px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-sage-soft text-forest'
                    : 'text-[#4d5b51] hover:bg-cream hover:text-forest'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          {savedCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenSaved();
              }}
              className="w-full text-left px-4 py-3 rounded-xl text-[14px] font-semibold text-forest hover:bg-cream flex items-center justify-between cursor-pointer"
            >
              <span>Saved ideas</span>
              <span className="tabular-nums text-terracotta font-extrabold">
                {savedCount}
              </span>
              {notificationCount > 0 && (
                <span className="rounded-full bg-terracotta-soft px-2 py-0.5 text-[10px] font-extrabold text-terracotta-dark">
                  {notificationCount} new
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

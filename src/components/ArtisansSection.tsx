import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Star, X } from 'lucide-react';
import {
  ARTISANS,
  type Artisan,
  type DesignIdea,
  type MaterialKey,
} from '../data/rekraftData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface ArtisansSectionProps {
  artisans?: Artisan[];
  onSelectArtisan: (artisan: Artisan) => void;
  onViewAll?: () => void;
  initialFilter?: MaterialKey | 'All';
  selectedDesign?: DesignIdea | null;
  onClearDesign?: () => void;
  standalone?: boolean;
}

const CRAFT_FILTERS: (MaterialKey | 'All')[] = [
  'All',
  'Wood',
  'Fabric',
  'Metal',
  'Plastic',
];

export function ArtisansSection({
  artisans = ARTISANS,
  onSelectArtisan,
  onViewAll,
  initialFilter = 'All',
  selectedDesign = null,
  onClearDesign,
  standalone = false,
}: ArtisansSectionProps) {
  const [filter, setFilter] = useState<MaterialKey | 'All'>(initialFilter);
  const [query, setQuery] = useState('');

  const makers = useMemo(() => {
    const base = standalone ? artisans : artisans.slice(0, 3);
    if (!standalone) return base;
    const q = query.trim().toLowerCase();
    return base.filter((m) => {
      const matchesCat = filter === 'All' || m.category === filter;
      const matchesQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.craftLabel.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.specialties.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [artisans, standalone, filter, query]);

  return (
    <section
      id="artisans"
      className={`bg-cream-dark ${standalone ? 'py-12 sm:py-16 min-h-[70vh]' : 'py-16 sm:py-20'}`}
    >
      <div className="w-[min(1160px,calc(100%-36px))] mx-auto">
        <Reveal immediate={standalone} className="text-center max-w-[650px] mx-auto mb-9">
          <span className="text-[12px] font-extrabold tracking-[1.5px] uppercase text-terracotta">
            The people behind the craft
          </span>
          <h2 className="font-display font-extrabold text-[clamp(30px,4vw,46px)] leading-[1.13] tracking-[-0.04em] text-ink mt-2.5 mb-3">
            Meet the <span className="text-terracotta">makers.</span>
          </h2>
          <p className="text-muted text-[15px] sm:text-[16px] leading-[1.7]">
            Discover the skills and creativity of independent artisans in your
            community.
          </p>
        </Reveal>

        {/* Active studio design handoff context */}
        {standalone && selectedDesign && (
          <div className="max-w-[780px] mx-auto mb-7 bg-white rounded-[16px] px-5 py-3.5 shadow-[0_8px_24px_rgba(35,55,43,0.06)] flex flex-wrap items-center justify-between gap-3 animate-page-enter">
            <div className="flex items-center gap-3">
              <SmartImage
                src={selectedDesign.img}
                alt={selectedDesign.name}
                className="w-11 h-11 rounded-[10px] shrink-0"
              />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                  Matching makers for your idea
                </p>
                <p className="text-[14px] font-extrabold text-ink">
                  {selectedDesign.name}{' '}
                  <span className="font-medium text-muted">
                    · {selectedDesign.material}
                  </span>
                </p>
              </div>
            </div>
            {onClearDesign && (
              <button
                type="button"
                onClick={onClearDesign}
                className="inline-flex items-center gap-1 text-[12px] font-bold text-muted hover:text-ink px-2.5 py-1.5 rounded-lg hover:bg-cream transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Clear
              </button>
            )}
          </div>
        )}

        {/* Filter & search controls (Standalone Artisans view) */}
        {standalone && (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-8">
            <div
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-[13px] bg-white/80"
              role="tablist"
              aria-label="Filter artisans by craft"
            >
              {CRAFT_FILTERS.map((opt) => {
                const active = filter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(opt)}
                    className={`px-3.5 py-2 rounded-[9px] text-[13px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-forest text-white shadow-sm'
                        : 'text-muted hover:text-forest'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <label className="relative flex items-center bg-white rounded-[12px] px-3.5 py-2.5 border border-line focus-within:border-forest transition-colors sm:w-[270px]">
              <Search className="w-4 h-4 text-muted mr-2 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search maker, town, or skill"
                className="w-full bg-transparent text-[13px] text-ink placeholder:text-muted/70 focus:outline-none"
              />
            </label>
          </div>
        )}

        {makers.length === 0 ? (
          <div className="text-center py-14 bg-white rounded-[20px]">
            <p className="font-display font-bold text-[17px] text-ink mb-2">
              No artisans match that filter
            </p>
            <p className="text-[13px] text-muted mb-4">
              Try clearing your search or choosing another material craft.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setQuery('');
              }}
              className="rounded-[10px] px-4 py-2 bg-forest text-white text-[13px] font-bold cursor-pointer hover:bg-forest-dark transition-colors"
            >
              Show all makers
            </button>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              standalone ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            } gap-4 sm:gap-5`}
          >
            {makers.map((artisan, idx) => {
              const isMatched =
                selectedDesign && artisan.category === selectedDesign.material;
              return (
                <Reveal key={artisan.id} immediate={standalone} delay={idx * 70}>
                  <article
                    className={`group bg-white rounded-[19px] p-4 flex items-center gap-4 border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(35,55,43,0.09)] ${
                      isMatched
                        ? 'border-terracotta/60 shadow-[0_10px_28px_rgba(233,133,82,0.12)]'
                        : 'border-transparent'
                    }`}
                  >
                    <SmartImage
                      src={artisan.img}
                      alt={artisan.name}
                      className="w-[84px] h-[84px] rounded-[14px] shrink-0 transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-extrabold text-[15px] text-ink truncate">
                          {artisan.name}
                        </h3>
                        {isMatched && (
                          <span className="text-[10px] font-extrabold text-terracotta whitespace-nowrap shrink-0">
                            Best match
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-muted mt-0.5 mb-1.5">
                        {artisan.craftLabel}
                      </p>
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#a66a27] tabular-nums mb-2.5">
                        <Star className="w-3 h-3 fill-[#d6913a] text-[#d6913a]" />
                        <span>{artisan.rating.toFixed(1)}</span>
                        <span className="text-muted font-semibold">
                          · {artisan.projects} projects
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectArtisan(artisan)}
                        className="inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1.5 rounded-[8px] border border-[#bdcbbd] text-forest transition-all duration-200 hover:bg-forest hover:text-white hover:border-forest cursor-pointer"
                      >
                        View portfolio
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        <div className="flex flex-col items-center gap-4 mt-7">
          {!standalone && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="inline-flex items-center gap-1.5 rounded-[12px] px-5 py-2.5 text-[13px] font-extrabold text-forest bg-white hover:bg-sage-soft border border-[#d6ddd1] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              Explore all makers
              <ArrowUpRight className="w-4 h-4" />
            </button>
          )}
          <p className="text-center text-[#79847b] text-[11px]">
            Illustrative artisan profiles and locations for this frontend preview.
          </p>
        </div>
      </div>
    </section>
  );
}

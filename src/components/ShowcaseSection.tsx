import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SHOWCASE_STORIES, type ShowcaseStory } from '../data/rekraftData';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface ShowcaseSectionProps {
  onSelectStory: (story: ShowcaseStory) => void;
  onViewAll?: () => void;
  standalone?: boolean;
}

const FILTER_OPTIONS = ['All', 'Wood', 'Objects', 'Fabric', 'Metal', 'Plastic'] as const;

export function ShowcaseSection({
  onSelectStory,
  onViewAll,
  standalone = false,
}: ShowcaseSectionProps) {
  const [filter, setFilter] = useState<(typeof FILTER_OPTIONS)[number]>('All');

  const stories = standalone
    ? SHOWCASE_STORIES.filter(
        (s) => filter === 'All' || s.category === filter
      )
    : SHOWCASE_STORIES.slice(0, 3);

  return (
    <section
      id="inspiration"
      className={`bg-white ${standalone ? 'py-12 sm:py-16 min-h-[70vh]' : 'py-16 sm:py-20'}`}
    >
      <div className="w-[min(1160px,calc(100%-36px))] mx-auto">
        <Reveal immediate={standalone} className="text-center max-w-[650px] mx-auto mb-10">
          <span className="text-[12px] font-extrabold tracking-[1.5px] uppercase text-terracotta">
            A little inspiration
          </span>
          <h2 className="font-display font-extrabold text-[clamp(30px,4vw,46px)] leading-[1.13] tracking-[-0.04em] text-ink mt-2.5 mb-3">
            Old things.{' '}
            <span className="text-terracotta">Unexpected stories.</span>
          </h2>
          <p className="text-muted text-[15px] sm:text-[16px] leading-[1.7]">
            Sometimes all it takes is a fresh idea and a pair of skilled hands.
            Select any transformation to compare before and after.
          </p>
        </Reveal>

        {standalone && (
          <div
            className="flex flex-wrap items-center justify-center gap-1.5 mb-10 p-1.5 rounded-[14px] bg-cream w-fit mx-auto"
            role="tablist"
            aria-label="Filter creations by material"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt)}
                  className={`px-4 py-2 rounded-[10px] text-[13px] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-forest shadow-[0_2px_10px_rgba(35,55,43,0.08)]'
                      : 'text-muted hover:text-forest'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* Signature asymmetric 3-card layout on Home; clean grid in Explore view */}
        {!standalone ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr_0.8fr] gap-4 sm:gap-5 items-start">
              {stories.map((story, idx) => (
                <Reveal
                  key={story.id}
                  delay={idx * 90}
                  className={idx === 0 ? '' : 'md:mt-9'}
                >
                  <button
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className={`group relative w-full rounded-[22px] overflow-hidden bg-sage-soft text-left cursor-pointer shadow-[0_10px_28px_rgba(35,55,43,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(35,55,43,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                      idx === 0 ? 'h-[260px] sm:h-[330px]' : 'h-[240px] sm:h-[260px]'
                    }`}
                  >
                    <SmartImage
                      src={story.afterImg}
                      alt={story.title}
                      className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/5 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300 pointer-events-none"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="bg-white/96 backdrop-blur-sm text-ink px-3.5 py-2 rounded-[11px] text-[12px] font-extrabold shadow-sm">
                        {story.label}
                      </span>
                      <span className="w-8 h-8 rounded-[10px] bg-white/95 text-forest flex items-center justify-center opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>

            {onViewAll && (
              <div className="text-center mt-10">
                <button
                  type="button"
                  onClick={onViewAll}
                  className="inline-flex items-center gap-1.5 rounded-[12px] px-5 py-3 text-[14px] font-extrabold text-forest border border-[#bdcbbd] hover:bg-sage-soft transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  Browse all transformations
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {stories.map((story, idx) => (
              <button
                key={story.id}
                type="button"
                onClick={() => onSelectStory(story)}
                style={{ animationDelay: `${idx * 60}ms` }}
                className="group bg-cream/60 rounded-[22px] overflow-hidden text-left border border-line/80 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-[0_18px_42px_rgba(35,55,43,0.1)] animate-fade-in-up cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <div className="relative h-[220px] overflow-hidden">
                  <SmartImage
                    src={story.afterImg}
                    alt={story.title}
                    className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm text-ink px-3 py-1.5 rounded-[10px] text-[12px] font-extrabold">
                    {story.label}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-extrabold text-[18px] text-ink mb-1.5 group-hover:text-forest transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-[13px] text-muted leading-relaxed mb-3 line-clamp-2">
                    {story.summary}
                  </p>
                  <div className="flex items-center justify-between text-[12px] font-semibold text-muted pt-3 border-t border-line/80">
                    <span>
                      {story.artisanName} · {story.location}
                    </span>
                    <span className="text-terracotta inline-flex items-center gap-0.5 font-extrabold">
                      View story
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Camera, Hammer, Sparkles } from 'lucide-react';
import {
  HERO_IMAGE,
  TRUST_AVATARS,
  type MaterialKey,
} from '../data/rekraftData';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onStartStudio: (preset?: MaterialKey) => void;
  onExplore: () => void;
}

export function HeroSection({ onStartStudio, onExplore }: HeroSectionProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setParallax({ x, y });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-[min(1160px,calc(100%-36px))] mx-auto pt-8 sm:pt-12 pb-14 sm:pb-20 grid grid-cols-1 lg:grid-cols-[1.03fr_0.97fr] items-center gap-10 lg:gap-12"
    >
      {/* Copy column */}
      <div className="animate-fade-in-up">
        <p className="text-[12px] font-extrabold tracking-[0.9px] uppercase text-forest/85 mb-5">
          A new life for the things you own
        </p>

        <h1 className="font-display font-extrabold text-[clamp(42px,5.6vw,74px)] leading-[1.04] tracking-[-0.045em] text-ink mb-6">
          Don&apos;t throw it away.
          <br />
          <span className="text-terracotta inline-block transition-transform duration-300 hover:translate-x-1">
            ReKraft it.
          </span>
        </h1>

        <p className="text-[16px] sm:text-[17px] leading-[1.75] text-muted max-w-[520px] mb-8">
          Your unused materials are full of possibilities. Discover what they
          could become with creative suggestions and the hands of skilled local
          makers.
        </p>

        <div className="flex flex-wrap items-center gap-3.5 mb-7">
          <button
            type="button"
            onClick={() => onStartStudio()}
            className="inline-flex items-center gap-2.5 rounded-[12px] px-5 sm:px-6 py-3.5 bg-terracotta text-white text-[14px] sm:text-[15px] font-extrabold shadow-[0_7px_18px_rgba(233,133,82,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_14px_26px_rgba(233,133,82,0.34)] active:translate-y-0 cursor-pointer whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            Upload your material
          </button>
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-1.5 rounded-[12px] px-5 sm:px-6 py-3.5 bg-transparent text-forest border border-[#bdcbbd] text-[14px] sm:text-[15px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-soft/70 hover:border-forest/40 active:translate-y-0 cursor-pointer whitespace-nowrap"
          >
            Explore ideas
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Community trust row */}
        <div className="flex items-center gap-3 text-[12px] sm:text-[13px] text-muted">
          <div className="flex -space-x-2">
            {TRUST_AVATARS.map((avatar) => (
              <SmartImage
                key={avatar.alt}
                src={avatar.src}
                alt={avatar.alt}
                className="w-7 h-7 rounded-full border-2 border-cream shrink-0"
              />
            ))}
          </div>
          <span>Made for curious minds &amp; creative hands</span>
        </div>
      </div>

      {/* Visual column */}
      <div
        className="relative min-h-[340px] sm:min-h-[430px] lg:min-h-[495px] animate-fade-in-up"
        style={{ animationDelay: '110ms' }}
      >
        <div
          className="absolute inset-[14px_10px_20px_22px] sm:inset-[16px_12px_22px_34px] rounded-[32px] overflow-hidden bg-[#d9dfd1] shadow-[0_18px_55px_rgba(35,55,43,0.10)] transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${parallax.x * -0.35}px, ${
              parallax.y * -0.35
            }px, 0)`,
          }}
        >
          <SmartImage
            src={HERO_IMAGE}
            alt="Warm modern interior with thoughtfully crafted furniture"
            className="w-full h-full"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Top floating card */}
        <button
          type="button"
          onClick={() => onStartStudio('Wood')}
          className="absolute top-0 left-0 bg-white rounded-[18px] p-3.5 sm:p-4 shadow-[0_18px_55px_rgba(35,55,43,0.12)] text-left transition-all duration-300 hover:shadow-[0_22px_60px_rgba(35,55,43,0.18)] hover:-translate-y-1 cursor-pointer animate-float-slow max-w-[205px]"
          style={{
            marginLeft: `${parallax.x * 0.4}px`,
            marginTop: `${parallax.y * 0.4}px`,
          }}
        >
          <div className="w-9 h-9 rounded-[11px] bg-terracotta-soft text-terracotta flex items-center justify-center mb-2">
            <Sparkles className="w-4 h-4" />
          </div>
          <strong className="block font-display text-[13px] font-extrabold text-ink">
            See the potential
          </strong>
          <small className="text-[11px] text-muted block leading-snug">
            One photo. Many possibilities.
          </small>
        </button>

        {/* Bottom floating card */}
        <button
          type="button"
          onClick={onExplore}
          className="absolute bottom-0 right-0 bg-white rounded-[18px] px-4 py-3.5 sm:px-4.5 sm:py-4 shadow-[0_18px_55px_rgba(35,55,43,0.12)] flex items-center gap-3 text-left transition-all duration-300 hover:shadow-[0_22px_60px_rgba(35,55,43,0.18)] hover:-translate-y-1 cursor-pointer animate-float-delayed"
          style={{
            marginRight: `${parallax.x * -0.45}px`,
            marginBottom: `${parallax.y * -0.45}px`,
          }}
        >
          <div className="w-10 h-10 rounded-[12px] bg-sage-soft text-forest flex items-center justify-center shrink-0">
            <Hammer className="w-4 h-4" />
          </div>
          <div>
            <strong className="block font-display text-[13px] font-extrabold text-ink">
              Made by local hands
            </strong>
            <small className="text-[11px] text-muted block leading-snug">
              Ideas brought to life by artisans
            </small>
          </div>
        </button>
      </div>
    </section>
  );
}

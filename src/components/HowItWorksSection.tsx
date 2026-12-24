import { useState } from 'react';
import { ArrowUpRight, Camera, Hammer, Sparkles } from 'lucide-react';
import { PROCESS_STEPS, type PageView } from '../data/rekraftData';
import { Reveal } from './Reveal';

interface HowItWorksSectionProps {
  onNavigate: (view: PageView) => void;
}

const STEP_ICONS = [Camera, Sparkles, Hammer];

export function HowItWorksSection({ onNavigate }: HowItWorksSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="how" className="py-16 sm:py-20">
      <div className="w-[min(1160px,calc(100%-36px))] mx-auto">
        <Reveal className="text-center max-w-[650px] mx-auto mb-10">
          <span className="text-[12px] font-extrabold tracking-[1.5px] uppercase text-terracotta">
            Simple by design
          </span>
          <h2 className="font-display font-extrabold text-[clamp(30px,4vw,46px)] leading-[1.13] tracking-[-0.04em] text-ink mt-2.5 mb-3">
            From unused to{' '}
            <span className="text-terracotta">unforgettable.</span>
          </h2>
          <p className="text-muted text-[15px] sm:text-[16px] leading-[1.7]">
            A simple journey from a forgotten material to something you will
            love using.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx];
            const isActive = activeIdx === idx;
            return (
              <Reveal key={step.no} delay={idx * 90}>
                <article
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`h-full rounded-[20px] p-6 sm:p-7 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-white border-forest/25 shadow-[0_16px_40px_rgba(35,55,43,0.09)] -translate-y-1'
                      : 'bg-white/85 border-line hover:bg-white hover:-translate-y-0.5'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`font-display font-extrabold text-[38px] leading-none transition-colors duration-300 tabular-nums ${
                          isActive ? 'text-forest/35' : 'text-sage-muted'
                        }`}
                      >
                        {step.no}
                      </span>
                      <div
                        className={`w-11 h-11 rounded-[14px] flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? 'bg-terracotta-soft text-terracotta scale-105'
                            : 'bg-sage-soft text-forest'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-display font-extrabold text-[19px] text-ink mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted text-[14px] leading-[1.65]">
                      {step.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-line/80">
                    <p className="text-[12px] text-muted/90 leading-relaxed mb-3">
                      {step.detail}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(step.actionView);
                      }}
                      className={`inline-flex items-center gap-1 text-[12px] font-extrabold transition-colors cursor-pointer ${
                        isActive
                          ? 'text-terracotta'
                          : 'text-forest hover:text-terracotta'
                      }`}
                    >
                      {step.cta}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Animated step progress rail */}
        <div className="hidden md:flex items-center justify-center gap-2 mt-7" aria-hidden="true">
          {PROCESS_STEPS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIdx === idx ? 'w-10 bg-terracotta' : 'w-3 bg-sage-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

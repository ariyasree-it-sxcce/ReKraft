import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import type { MaterialKey, ShowcaseStory } from '../data/rekraftData';
import { SmartImage } from './SmartImage';

interface StoryDrawerProps {
  story: ShowcaseStory | null;
  onClose: () => void;
  onTryMaterial: (material: MaterialKey) => void;
}

export function StoryDrawer({
  story,
  onClose,
  onTryMaterial,
}: StoryDrawerProps) {
  const [split, setSplit] = useState(52);

  useEffect(() => {
    setSplit(52);
  }, [story?.id]);

  useEffect(() => {
    if (!story) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [story, onClose]);

  if (!story) return null;

  const targetMaterial: MaterialKey =
    story.category === 'Objects' ? 'Metal' : story.category;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#15231c]/70 backdrop-blur-[2px] animate-backdrop-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
    >
      <aside
        className="w-full max-w-[520px] h-full bg-cream overflow-y-auto shadow-[0_24px_70px_rgba(21,35,28,0.28)] animate-drawer-slide flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm px-6 py-4 border-b border-line flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[11px] font-extrabold tracking-[1.2px] uppercase text-terracotta">
              Transformation story
            </span>
            <h3 className="font-display font-extrabold text-[18px] text-ink truncate">
              {story.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close story"
            className="w-9 h-9 rounded-full bg-white hover:bg-sage-soft text-forest flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex-1 flex flex-col gap-6">
          {/* Interactive Before / After Comparison Slider */}
          <div>
            <div className="relative w-full h-[260px] sm:h-[290px] rounded-[20px] overflow-hidden select-none bg-sage-soft shadow-[0_12px_30px_rgba(35,55,43,0.1)]">
              {/* After (base layer) */}
              <SmartImage
                src={story.afterImg}
                alt={story.afterTitle}
                className="absolute inset-0 w-full h-full"
              />

              {/* Before (clipped layer) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              >
                <SmartImage
                  src={story.beforeImg}
                  alt={story.beforeTitle}
                  className="absolute inset-0 w-full h-full grayscale-[35%] contrast-[0.95]"
                />
              </div>

              {/* Divider Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.3)] pointer-events-none"
                style={{ left: `${split}%` }}
                aria-hidden="true"
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-forest shadow-md flex items-center justify-center">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

              {/* Corner labels */}
              <span className="absolute top-3 left-3 bg-ink/75 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-1 rounded-lg pointer-events-none">
                Before · {story.beforeTitle}
              </span>
              <span className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm text-forest text-[11px] font-bold px-2.5 py-1 rounded-lg pointer-events-none">
                After · {story.afterTitle}
              </span>

              {/* Accessible Range Input covering the frame */}
              <input
                type="range"
                min={8}
                max={92}
                value={split}
                onChange={(e) => setSplit(Number(e.target.value))}
                aria-label="Compare before and after transformation"
                className="ba-slider absolute inset-0 w-full h-full opacity-0 z-10"
              />
            </div>
            <p className="text-[11px] text-muted text-center mt-2">
              Drag across the photo to compare before and after
            </p>
          </div>

          <p className="text-[14px] leading-[1.7] text-muted">
            {story.summary}
          </p>

          {/* Compact stats row */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white rounded-[14px] p-3.5">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-muted mb-1">
                <MapPin className="w-3 h-3" />
                Maker
              </div>
              <strong className="block text-[13px] text-ink leading-tight">
                {story.artisanName}
              </strong>
              <span className="text-[11px] text-muted">{story.location}</span>
            </div>
            <div className="bg-white rounded-[14px] p-3.5">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-muted mb-1">
                <Clock className="w-3 h-3" />
                Timeline
              </div>
              <strong className="block text-[13px] text-ink tabular-nums">
                {story.duration}
              </strong>
              <span className="text-[11px] text-muted">{story.category}</span>
            </div>
            <div className="bg-white rounded-[14px] p-3.5">
              <div className="text-[10px] font-bold uppercase text-muted mb-1">
                Value
              </div>
              <strong className="block text-[12px] text-forest leading-tight">
                {story.savedEstimate}
              </strong>
            </div>
          </div>

          {/* How it was made */}
          <div className="bg-white rounded-[18px] p-5">
            <h4 className="font-display font-extrabold text-[15px] text-ink mb-3">
              How it came together
            </h4>
            <ol className="space-y-2.5">
              {story.processSteps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-[13px] text-muted leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-sage-soft text-forest text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="sticky bottom-0 bg-cream/95 backdrop-blur-sm border-t border-line px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onTryMaterial(targetMaterial);
            }}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-[12px] px-5 py-3.5 bg-terracotta text-white text-[14px] font-extrabold shadow-[0_7px_18px_rgba(233,133,82,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark cursor-pointer"
          >
            Try {targetMaterial.toLowerCase()} in Material Studio
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </div>
  );
}

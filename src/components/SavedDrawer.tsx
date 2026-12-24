import { useEffect } from 'react';
import { ArrowUpRight, Bookmark, Trash2, X } from 'lucide-react';
import { DESIGN_IDEAS, formatINR, type DesignIdea } from '../data/rekraftData';
import type { QuoteRequest } from './ArtisanModal';
import { SmartImage } from './SmartImage';

interface SavedDrawerProps {
  open: boolean;
  savedIds: string[];
  quoteRequests: QuoteRequest[];
  onClose: () => void;
  onRemoveSaved: (id: string) => void;
  onFindArtisan: (design: DesignIdea) => void;
  onRemoveRequest: (id: string) => void;
}

export function SavedDrawer({
  open,
  savedIds,
  quoteRequests,
  onClose,
  onRemoveSaved,
  onFindArtisan,
  onRemoveRequest,
}: SavedDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedDesigns = DESIGN_IDEAS.filter((d) => savedIds.includes(d.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#15231c]/70 backdrop-blur-[2px] animate-backdrop-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Saved ideas and requests"
    >
      <aside
        className="w-full max-w-[440px] h-full bg-cream overflow-y-auto shadow-[0_24px_70px_rgba(21,35,28,0.28)] animate-drawer-slide flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm px-6 py-4 border-b border-line flex items-center justify-between">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[1.2px] text-terracotta">
              Your workspace
            </span>
            <h3 className="font-display font-extrabold text-[19px] text-ink">
              Saved ideas &amp; drafts
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved ideas"
            className="w-9 h-9 rounded-full bg-white hover:bg-sage-soft text-forest flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6 flex-1">
          {/* Saved Design Ideas */}
          <div>
            <h4 className="text-[12px] font-extrabold uppercase tracking-wider text-muted mb-3 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-terracotta" />
              Bookmarked ideas ({savedDesigns.length})
            </h4>

            {savedDesigns.length === 0 ? (
              <p className="text-[13px] text-muted bg-white rounded-[16px] p-5 text-center">
                No saved ideas yet. Tap the bookmark icon on any idea in the
                Material Studio to keep it here.
              </p>
            ) : (
              <div className="space-y-3">
                {savedDesigns.map((d) => (
                  <div
                    key={d.id}
                    className="bg-white rounded-[16px] p-3 flex items-center gap-3.5 shadow-[0_6px_18px_rgba(35,55,43,0.04)]"
                  >
                    <SmartImage
                      src={d.img}
                      alt={d.name}
                      className="w-16 h-16 rounded-[11px] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <strong className="block text-[14px] font-extrabold text-ink truncate">
                        {d.name}
                      </strong>
                      <span className="block text-[11px] text-muted tabular-nums mb-1.5">
                        {d.material} · {formatINR(d.minPrice)}–{formatINR(d.maxPrice)}
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onFindArtisan(d);
                          }}
                          className="inline-flex items-center gap-0.5 text-[11px] font-extrabold text-forest hover:text-terracotta transition-colors cursor-pointer"
                        >
                          Find artisan
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveSaved(d.id)}
                          className="text-[11px] font-semibold text-muted hover:text-ink inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Draft Quotation Requests */}
          <div>
            <h4 className="text-[12px] font-extrabold uppercase tracking-wider text-muted mb-3">
              Draft quotation requests ({quoteRequests.length})
            </h4>

            {quoteRequests.length === 0 ? (
              <p className="text-[13px] text-muted bg-white rounded-[16px] p-5 text-center">
                No draft requests yet. Open an artisan&apos;s portfolio to save
                a quotation draft.
              </p>
            ) : (
              <div className="space-y-2.5">
                {quoteRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white rounded-[14px] p-4 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <strong className="block text-[13px] font-extrabold text-ink">
                        {req.itemName}
                      </strong>
                      <p className="text-[12px] text-muted mt-0.5">
                        To {req.artisanName} · {req.createdAt}
                      </p>
                      {req.note && (
                        <p className="text-[11px] text-muted/85 mt-1 line-clamp-2">
                          {req.note}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveRequest(req.id)}
                      aria-label={`Remove request for ${req.itemName}`}
                      className="text-muted hover:text-ink p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

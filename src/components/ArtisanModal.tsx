import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  MapPin,
  Send,
  Star,
  X,
} from 'lucide-react';
import type { Artisan, DesignIdea } from '../data/rekraftData';
import { SmartImage } from './SmartImage';

export interface QuoteRequest {
  id: string;
  artisanId: string;
  artisanName: string;
  itemName: string;
  note: string;
  email: string;
  createdAt: string;
  status?: QuoteRequestStatus;
  completionDate?: string;
  artisanMessage?: string;
  customerUpdateUnread?: boolean;
}

export type QuoteRequestStatus = 'accepted' | 'rejected';

export interface QuoteRequestResponse {
  status: QuoteRequestStatus;
  completionDate?: string;
  artisanMessage?: string;
}

interface ArtisanModalProps {
  artisan: Artisan | null;
  selectedDesign: DesignIdea | null;
  onClose: () => void;
  onSubmitQuote: (req: QuoteRequest) => void;
}

export function ArtisanModal({
  artisan,
  selectedDesign,
  onClose,
  onSubmitQuote,
}: ArtisanModalProps) {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [itemName, setItemName] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!artisan) return;
    setShowForm(false);
    setSubmitted(false);
    setItemName(selectedDesign ? selectedDesign.name : '');
    setNote(
      selectedDesign
        ? `Interested in turning my ${selectedDesign.material.toLowerCase()} into a ${selectedDesign.name.toLowerCase()}.`
        : ''
    );
  }, [artisan, selectedDesign]);

  useEffect(() => {
    if (!artisan) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [artisan, onClose]);

  if (!artisan) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitQuote({
      id: `req-${Date.now()}`,
      artisanId: artisan.id,
      artisanName: artisan.name,
      itemName: itemName.trim() || 'Custom upcycling idea',
      note: note.trim(),
      email: email.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
    });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#15231c]/75 backdrop-blur-[2px] p-4 sm:p-5 animate-backdrop-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${artisan.name} portfolio`}
    >
      <div
        className="w-full max-w-[540px] max-h-[90vh] overflow-y-auto bg-white rounded-[24px] p-6 sm:p-7 relative shadow-[0_24px_65px_rgba(21,35,28,0.28)] animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close portfolio"
          className="absolute right-4 top-4 w-8 h-8 rounded-full bg-[#f1f2ed] hover:bg-sage-soft text-forest flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Artisan Header */}
        <div className="flex items-center gap-4 pr-8 mb-5">
          <SmartImage
            src={artisan.img}
            alt={artisan.name}
            className="w-[74px] h-[74px] rounded-[16px] shrink-0"
          />
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[1px] text-terracotta">
              {artisan.category} maker
            </span>
            <h2 className="font-display font-extrabold text-[24px] leading-tight text-ink">
              {artisan.name}
            </h2>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-muted mt-1">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {artisan.location}
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-[#a66a27] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#d6913a] text-[#d6913a]" />
                {artisan.rating.toFixed(1)} · {artisan.projects} projects
              </span>
            </div>
          </div>
        </div>

        <p className="text-[14px] leading-[1.68] text-muted mb-4">
          {artisan.bio}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-forest font-semibold pb-4 mb-5 border-b border-line">
          <span>{artisan.availability}</span>
          <span className="inline-flex items-center gap-1 text-muted font-medium">
            <Clock className="w-3.5 h-3.5" />
            Avg. {artisan.turnaround}
          </span>
        </div>

        {!showForm ? (
          <div className="animate-page-enter">
            <h3 className="font-display font-extrabold text-[15px] text-ink mb-3">
              Recent sample works
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {artisan.sampleWorks.map((work) => (
                <div
                  key={work.title}
                  className="bg-cream rounded-[14px] overflow-hidden"
                >
                  <SmartImage
                    src={work.img}
                    alt={work.title}
                    className="w-full h-[112px]"
                  />
                  <div className="p-3">
                    <strong className="block text-[13px] font-bold text-ink">
                      {work.title}
                    </strong>
                    <span className="text-[11px] text-muted tabular-nums">
                      {work.material} · {work.cost}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted mb-5">
              <strong className="text-ink">Specialties:</strong>
              <span>{artisan.specialties.join(' · ')}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[12px] px-5 py-3.5 bg-terracotta text-white text-[14px] font-extrabold shadow-[0_7px_18px_rgba(233,133,82,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Request a quotation
            </button>
          </div>
        ) : submitted ? (
          <div className="py-6 text-center animate-page-enter">
            <div className="w-12 h-12 rounded-full bg-sage-soft text-forest flex items-center justify-center mx-auto mb-3">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display font-extrabold text-[20px] text-ink mb-1.5">
              Draft request saved
            </h3>
            <p className="text-[13px] text-muted max-w-[360px] mx-auto leading-relaxed mb-5">
              Your quotation preview for{' '}
              <strong className="text-ink">{artisan.name}</strong> has been
              saved locally in this demo. No external message was sent.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="rounded-[12px] px-6 py-3 bg-forest text-white text-[13px] font-extrabold hover:bg-forest-dark transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 animate-page-enter">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-display font-extrabold text-[16px] text-ink">
                Request a quotation
              </h3>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-[12px] font-bold text-muted hover:text-forest cursor-pointer"
              >
                ← Back to works
              </button>
            </div>

            <label className="block">
              <span className="block text-[12px] font-bold text-ink mb-1.5">
                What would you like to make?
              </span>
              <input
                type="text"
                required
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="e.g. Modern coffee table"
                className="w-full px-3.5 py-2.5 rounded-[10px] border border-line text-[13px] text-ink focus:outline-none focus:border-forest transition-colors"
              />
            </label>

            <label className="block">
              <span className="block text-[12px] font-bold text-ink mb-1.5">
                Your email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-[10px] border border-line text-[13px] text-ink focus:outline-none focus:border-forest transition-colors"
              />
            </label>

            <label className="block">
              <span className="block text-[12px] font-bold text-ink mb-1.5">
                Material notes &amp; size
              </span>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share approximate dimensions, condition, or finish preferences…"
                className="w-full px-3.5 py-2.5 rounded-[10px] border border-line text-[13px] text-ink focus:outline-none focus:border-forest transition-colors resize-none"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-[12px] px-5 py-3.5 bg-forest text-white text-[14px] font-extrabold hover:bg-forest-dark transition-colors cursor-pointer"
            >
              Send sample request
            </button>
            <p className="text-center text-[11px] text-muted">
              Demo preview · Requests are stored locally in your browser.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

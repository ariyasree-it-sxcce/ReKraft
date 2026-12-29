import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Briefcase,
  Check,
  Clock,
  Inbox,
  LogOut,
  MapPin,
  Plus,
  Save,
  Upload,
  X,
} from 'lucide-react';
import { formatINR, type Artisan, type PageView } from '../data/rekraftData';
import type {
  QuoteRequest,
  QuoteRequestResponse,
} from './ArtisanModal';
import { SmartImage } from './SmartImage';

interface ArtisanDashboardProps {
  artisan: Artisan;
  quoteRequests: QuoteRequest[];
  onWorksChange: (artisanId: string, works: Artisan['sampleWorks']) => boolean;
  onNavigate: (view: PageView) => void;
  onNotify: (message: string) => void;
  onRespondToQuote: (requestId: string, response: QuoteRequestResponse) => void;
  onSignOut: () => void;
}

type DashboardWork = Artisan['sampleWorks'][number] & {
  id: string;
};

function priceToNumber(cost: string): string {
  return cost.replace(/\D/g, '');
}

export function ArtisanDashboard({
  artisan,
  quoteRequests,
  onWorksChange,
  onNavigate,
  onNotify,
  onRespondToQuote,
  onSignOut,
}: ArtisanDashboardProps) {
  const [works, setWorks] = useState<DashboardWork[]>(() =>
    artisan.sampleWorks.map((work, index) => ({
      ...work,
      id: `${artisan.id}-work-${index}`,
    }))
  );
  const [prices, setPrices] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      artisan.sampleWorks.map((work, index) => [
        `${artisan.id}-work-${index}`,
        priceToNumber(work.cost),
      ])
    )
  );
  const [newWorkTitle, setNewWorkTitle] = useState('');
  const [newWorkMaterial, setNewWorkMaterial] = useState('');
  const [newWorkCost, setNewWorkCost] = useState('');
  const [newWorkImage, setNewWorkImage] = useState<string | null>(null);
  const [acceptingRequestId, setAcceptingRequestId] = useState<string | null>(
    null
  );
  const [completionDate, setCompletionDate] = useState('');
  const [artisanMessage, setArtisanMessage] = useState('');

  const incomingRequests = quoteRequests.filter(
    (request) => request.artisanId === artisan.id
  );
  const today = new Date();
  const minimumCompletionDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      onNotify('Choose a JPG, PNG, or WEBP project image.');
      event.currentTarget.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      onNotify('Choose a project image smaller than 5MB.');
      event.currentTarget.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        onNotify('Could not read that project image.');
        return;
      }
      setNewWorkImage(reader.result);
    };
    reader.onerror = () => onNotify('Could not read that project image.');
    reader.readAsDataURL(file);
  };

  const handleAddWork = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cost = Number(newWorkCost);
    if (!Number.isFinite(cost) || cost <= 0) {
      onNotify('Enter a price greater than zero.');
      return;
    }
    if (!newWorkImage) {
      onNotify('Add a photo of the recent work.');
      return;
    }

    const id = `${artisan.id}-custom-${Date.now()}`;
    const newWork = {
      id,
      title: newWorkTitle.trim(),
      material: newWorkMaterial.trim(),
      cost: formatINR(cost),
      img: newWorkImage,
    };
    const updatedWorks = [newWork, ...works];
    if (
      !onWorksChange(
        artisan.id,
        updatedWorks.map(({ title, material, cost, img }) => ({
          title,
          material,
          cost,
          img,
        }))
      )
    ) {
      return;
    }
    setWorks(updatedWorks);
    setPrices((previous) => ({ ...previous, [id]: String(cost) }));
    setNewWorkTitle('');
    setNewWorkMaterial('');
    setNewWorkCost('');
    setNewWorkImage(null);
    event.currentTarget.reset();
    onNotify('Recent work added to this demo profile.');
  };

  return (
    <section className="w-[min(1000px,calc(100%-36px))] mx-auto py-10 sm:py-14 animate-page-enter">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-7">
        <div className="flex items-center gap-4">
          <SmartImage
            src={artisan.img}
            alt={artisan.name}
            className="w-[70px] h-[70px] rounded-[18px] shrink-0"
          />
          <div>
            <span className="text-[11px] font-extrabold tracking-[1.2px] uppercase text-terracotta">
              Artisan workspace · Demo
            </span>
            <h1 className="font-display font-extrabold text-[28px] sm:text-[34px] leading-tight text-ink">
              Welcome, {artisan.name}
            </h1>
            <p className="text-[13px] text-muted mt-1">
              {artisan.craftLabel} · {artisan.location}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onNavigate('artisans')}
            className="rounded-[11px] px-4 py-2.5 border border-line text-[12px] font-bold text-forest hover:bg-white cursor-pointer"
          >
            View artisan directory
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 rounded-[11px] px-4 py-2.5 bg-forest text-white text-[12px] font-bold hover:bg-forest-dark cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign out
          </button>
        </div>
      </div>

      <div className="rounded-[16px] border border-[#f1d7c6] bg-[#fff5ee] px-4 py-3 mb-8 text-[12px] leading-relaxed text-[#78503b]">
        Sample artisan page: requests and profile edits are a local frontend
        preview, not a live account or server.
      </div>

      <section className="bg-white rounded-[20px] p-5 sm:p-6 shadow-[0_8px_28px_rgba(35,55,43,0.06)] mb-7">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Inbox className="w-5 h-5 text-terracotta" />
            <h2 className="font-display font-extrabold text-[20px] text-ink">
              Incoming quotation requests
            </h2>
          </div>
          <span className="rounded-full bg-sage-soft px-3 py-1 text-[11px] font-extrabold text-forest">
            {incomingRequests.length} requests
          </span>
        </div>

        {incomingRequests.length === 0 ? (
          <p className="rounded-[13px] bg-cream px-4 py-5 text-[13px] text-muted">
            No requests yet. Customer quotations sent to this artisan profile
            will appear here.
          </p>
        ) : (
          <div className="space-y-3">
            {incomingRequests.map((request) => (
              <article
                key={request.id}
                className={`rounded-[14px] border p-4 transition-colors duration-300 ${
                  request.status === 'accepted'
                    ? 'border-forest bg-forest text-white animate-accept-confirm'
                    : request.status === 'rejected'
                      ? 'border-terracotta/25 bg-terracotta-soft'
                      : 'border-line bg-cream/60'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <h3
                      className={`font-bold text-[14px] ${
                        request.status === 'accepted' ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {request.itemName}
                    </h3>
                    <p
                      className={`text-[12px] mt-1 ${
                        request.status === 'accepted'
                          ? 'text-white/75'
                          : 'text-muted'
                      }`}
                    >
                      From {request.email}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                      request.status === 'accepted'
                        ? 'text-white/75'
                        : 'text-muted'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    {request.createdAt}
                  </span>
                </div>
                {request.note && (
                  <p
                    className={`text-[12px] leading-relaxed mt-3 ${
                      request.status === 'accepted'
                        ? 'text-white/85'
                        : 'text-muted'
                    }`}
                  >
                    {request.note}
                  </p>
                )}
                {acceptingRequestId === request.id &&
                  request.status !== 'accepted' &&
                  request.status !== 'rejected' && (
                    <form
                      onSubmit={(event) => {
                        event.preventDefault();
                        onRespondToQuote(request.id, {
                          status: 'accepted',
                          completionDate,
                          artisanMessage: artisanMessage.trim(),
                        });
                        setAcceptingRequestId(null);
                        setCompletionDate('');
                        setArtisanMessage('');
                      }}
                      className="mt-4 rounded-[12px] border border-line/70 bg-white/80 p-3.5"
                    >
                      <label className="block text-[11px] font-bold text-ink">
                        Expected completion date
                        <input
                          required
                          type="date"
                          min={minimumCompletionDate}
                          value={completionDate}
                          onChange={(event) =>
                            setCompletionDate(event.target.value)
                          }
                          className="mt-1.5 w-full rounded-[9px] border border-line bg-white px-3 py-2 text-[12px] text-ink outline-none focus:border-forest"
                        />
                      </label>
                      <label className="mt-3 block text-[11px] font-bold text-ink">
                        Message to customer (optional)
                        <textarea
                          value={artisanMessage}
                          onChange={(event) =>
                            setArtisanMessage(event.target.value)
                          }
                          rows={2}
                          maxLength={300}
                          placeholder="Add a short update about the work..."
                          className="mt-1.5 w-full resize-y rounded-[9px] border border-line bg-white px-3 py-2 text-[12px] text-ink outline-none placeholder:text-muted/70 focus:border-forest"
                        />
                      </label>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="submit"
                          className="rounded-[9px] bg-forest px-3.5 py-2 text-[11px] font-extrabold text-white transition-colors hover:bg-forest-dark cursor-pointer"
                        >
                          Accept with date
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAcceptingRequestId(null);
                            setCompletionDate('');
                            setArtisanMessage('');
                          }}
                          className="rounded-[9px] border border-line bg-white px-3.5 py-2 text-[11px] font-bold text-muted hover:text-ink cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  {request.status === 'accepted' ? (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-white">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 animate-accept-check">
                          <Check className="h-5 w-5" strokeWidth={3} />
                        </span>
                        Request accepted
                      </span>
                      {request.completionDate && (
                        <span className="text-[12px] font-semibold text-white/85">
                          Due {request.completionDate}
                        </span>
                      )}
                    </div>
                  ) : request.status === 'rejected' ? (
                    <span className="inline-flex items-center gap-2 text-[12px] font-extrabold text-terracotta-dark">
                      <X className="h-4 w-4" strokeWidth={3} />
                      Request declined
                    </span>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAcceptingRequestId(request.id);
                          setCompletionDate('');
                          setArtisanMessage('');
                        }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-forest px-4 py-2 text-[12px] font-extrabold text-white transition-colors hover:bg-forest-dark cursor-pointer"
                      >
                        <Check className="h-4 w-4" />
                        Accept request
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onRespondToQuote(request.id, { status: 'rejected' });
                          setAcceptingRequestId(null);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-line bg-white px-4 py-2 text-[12px] font-bold text-muted transition-colors hover:border-terracotta/40 hover:text-terracotta-dark cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                        Reject request
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="bg-white rounded-[20px] p-5 sm:p-6 shadow-[0_8px_28px_rgba(35,55,43,0.06)] mb-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-terracotta" />
            <h2 className="font-display font-extrabold text-[20px] text-ink">
              Price your work
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNotify('Pricing updated for this demo profile.')}
            className="inline-flex items-center justify-center gap-1.5 rounded-[10px] px-4 py-2.5 bg-forest text-white text-[12px] font-bold hover:bg-forest-dark cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save prices
          </button>
        </div>
        <p className="text-[12px] text-muted mb-4">
          Set your own sample prices. Changes are only kept in this page preview.
        </p>
        <div className="space-y-2.5">
          {works.map((work) => (
            <label
              key={work.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[12px] bg-cream/70 px-4 py-3"
            >
              <span className="min-w-0">
                <strong className="block text-[13px] text-ink">{work.title}</strong>
                <span className="text-[11px] text-muted">{work.material}</span>
              </span>
              <span className="relative w-full sm:w-[170px] shrink-0">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[13px] font-bold text-muted">
                  ₹
                </span>
                <input
                  type="number"
                  min="1"
                  step="50"
                  required
                  aria-label={`Price for ${work.title}`}
                  value={prices[work.id] ?? ''}
                  onChange={(event) =>
                    setPrices((previous) => ({
                      ...previous,
                      [work.id]: event.target.value,
                    }))
                  }
                  className="w-full rounded-[9px] border border-line bg-white py-2 pl-7 pr-3 text-[13px] font-bold text-ink outline-none focus:border-forest"
                />
              </span>
            </label>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-[20px] p-5 sm:p-6 shadow-[0_8px_28px_rgba(35,55,43,0.06)]">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-terracotta" />
          <h2 className="font-display font-extrabold text-[20px] text-ink">
            Recent work
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
          {works.map((work) => (
            <article key={work.id} className="rounded-[14px] bg-cream overflow-hidden">
              <SmartImage
                src={work.img}
                alt={work.title}
                className="w-full h-[140px]"
              />
              <div className="p-3">
                <strong className="block text-[13px] text-ink">{work.title}</strong>
                <span className="text-[11px] text-muted">
                  {work.material} · {formatINR(Number(prices[work.id] || 0))}
                </span>
              </div>
            </article>
          ))}
        </div>

        <form
          onSubmit={handleAddWork}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-[14px] border border-dashed border-line p-4"
        >
          <h3 className="sm:col-span-2 font-bold text-[14px] text-ink">
            Add a recent project
          </h3>
          <label className="text-[11px] font-bold text-muted">
            Project name
            <input
              required
              value={newWorkTitle}
              onChange={(event) => setNewWorkTitle(event.target.value)}
              className="mt-1 w-full rounded-[9px] border border-line px-3 py-2.5 text-[13px] text-ink outline-none focus:border-forest"
              placeholder="e.g. Reclaimed steel lamp"
            />
          </label>
          <label className="text-[11px] font-bold text-muted">
            Material
            <input
              required
              value={newWorkMaterial}
              onChange={(event) => setNewWorkMaterial(event.target.value)}
              className="mt-1 w-full rounded-[9px] border border-line px-3 py-2.5 text-[13px] text-ink outline-none focus:border-forest"
              placeholder="e.g. Salvaged steel"
            />
          </label>
          <label className="text-[11px] font-bold text-muted">
            Your price (₹)
            <input
              required
              type="number"
              min="1"
              step="50"
              value={newWorkCost}
              onChange={(event) => setNewWorkCost(event.target.value)}
              className="mt-1 w-full rounded-[9px] border border-line px-3 py-2.5 text-[13px] text-ink outline-none focus:border-forest"
              placeholder="1500"
            />
          </label>
          <label className="text-[11px] font-bold text-muted">
            Project photo
            <span className="mt-1 flex items-center gap-2 rounded-[9px] border border-line bg-white px-3 py-2 text-[12px] text-muted">
              <Upload className="w-4 h-4 shrink-0" />
              <input
                required
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="min-w-0 w-full text-[11px] file:mr-2 file:rounded-md file:border-0 file:bg-sage-soft file:px-2 file:py-1 file:text-[11px] file:font-bold file:text-forest"
              />
            </span>
          </label>
          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-[10px] px-4 py-2.5 bg-terracotta text-white text-[12px] font-extrabold hover:bg-terracotta-dark cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add to recent work
          </button>
        </form>
      </section>
    </section>
  );
}

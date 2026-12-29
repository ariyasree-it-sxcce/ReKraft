/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ARTISANS,
  type Artisan,
  type DesignIdea,
  type MaterialKey,
  type PageView,
  type ShowcaseStory,
} from './data/rekraftData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MaterialStudio } from './components/MaterialStudio';
import { ShowcaseSection } from './components/ShowcaseSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ArtisansSection } from './components/ArtisansSection';
import { Footer } from './components/Footer';
import { StoryDrawer } from './components/StoryDrawer';
import {
  ArtisanModal,
  type QuoteRequest,
  type QuoteRequestResponse,
} from './components/ArtisanModal';
import { ArtisanDashboard } from './components/ArtisanDashboard';
import { LoginModal } from './components/LoginModal';
import { SavedDrawer } from './components/SavedDrawer';
import { Toast } from './components/Toast';
import { Reveal } from './components/Reveal';

const STORAGE_SAVED = 'rekraft_saved_ideas_v1';
const STORAGE_QUOTES = 'rekraft_quote_requests_v1';
const STORAGE_ROLE = 'rekraft_user_role_v1';
const STORAGE_ARTISAN_ID = 'rekraft_artisan_id_v1';
const STORAGE_ARTISAN_WORKS = 'rekraft_artisan_works_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [presetMaterial, setPresetMaterial] = useState<MaterialKey | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<DesignIdea | null>(null);
  const [artisanFilter, setArtisanFilter] = useState<MaterialKey | 'All'>('All');

  const [activeStory, setActiveStory] = useState<ShowcaseStory | null>(null);
  const [activeArtisan, setActiveArtisan] = useState<Artisan | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_SAVED, [])
  );
  const [quoteRequests, setQuoteRequests] = useState<QuoteRequest[]>(() =>
    readStorage<QuoteRequest[]>(STORAGE_QUOTES, [])
  );
  const [userRole, setUserRole] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_ROLE, null)
  );
  const [artisanId, setArtisanId] = useState<string>(() =>
    readStorage<string>(STORAGE_ARTISAN_ID, 'vijay-raj')
  );
  const [artisanWorks, setArtisanWorks] = useState<
    Record<string, Artisan['sampleWorks']>
  >(() => readStorage(STORAGE_ARTISAN_WORKS, {}));
  const artisanProfiles = useMemo(
    () =>
      ARTISANS.map((artisan) => ({
        ...artisan,
        sampleWorks: artisanWorks[artisan.id] ?? artisan.sampleWorks,
      })),
    [artisanWorks]
  );
  const activeArtisanProfile =
    artisanProfiles.find((artisan) => artisan.id === artisanId) ??
    artisanProfiles[0];
  const activeArtisanPortfolio = activeArtisan
    ? artisanProfiles.find((artisan) => artisan.id === activeArtisan.id) ??
      activeArtisan
    : null;

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_QUOTES, JSON.stringify(quoteRequests));
    } catch {
      // ignore storage quota errors
    }
  }, [quoteRequests]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ROLE, JSON.stringify(userRole));
    } catch {
      // ignore storage quota errors
    }
  }, [userRole]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ARTISAN_ID, JSON.stringify(artisanId));
    } catch {
      // ignore storage quota errors
    }
  }, [artisanId]);

  const notify = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2700);
  }, []);

  const navigate = useCallback(
    (nextView: PageView, sectionId?: string) => {
      if (nextView === activeView) {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      // Smooth fade-out -> swap view -> fade-in transition using Tailwind classes
      setIsTransitioning(true);
      window.setTimeout(() => {
        setActiveView(nextView);
        setIsTransitioning(false);
        if (sectionId) {
          window.setTimeout(() => {
            const el = document.getElementById(sectionId);
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 170);
    },
    [activeView]
  );

  const handleOpenStudioWithPreset = useCallback(
    (preset?: MaterialKey) => {
      if (preset) setPresetMaterial(preset);
      navigate('studio');
    },
    [navigate]
  );

  const handleToggleSave = useCallback(
    (design: DesignIdea) => {
      setSavedIds((prev) => {
        const exists = prev.includes(design.id);
        notify(
          exists
            ? `Removed ${design.name} from saved ideas`
            : `Saved ${design.name}`
        );
        return exists
          ? prev.filter((id) => id !== design.id)
          : [design.id, ...prev];
      });
    },
    [notify]
  );

  const handleFindArtisan = useCallback(
    (design: DesignIdea) => {
      setSelectedDesign(design);
      setArtisanFilter(design.material);
      navigate('artisans');
      notify(`Showing ${design.material.toLowerCase()} makers for ${design.name}`);
    },
    [navigate, notify]
  );

  const handleSubmitQuote = useCallback(
    (req: QuoteRequest) => {
      setQuoteRequests((prev) => [req, ...prev]);
      notify(`Draft quotation saved for ${req.artisanName}`);
    },
    [notify]
  );

  const handleRespondToQuote = useCallback(
    (requestId: string, response: QuoteRequestResponse) => {
      setQuoteRequests((prev) =>
        prev.map((request) =>
          request.id === requestId
            ? { ...request, ...response, customerUpdateUnread: true }
            : request
        )
      );
    },
    []
  );

  const handleUpdateArtisanWorks = useCallback(
    (updatedArtisanId: string, works: Artisan['sampleWorks']) => {
      const updatedWorks = { ...artisanWorks, [updatedArtisanId]: works };
      try {
        window.localStorage.setItem(
          STORAGE_ARTISAN_WORKS,
          JSON.stringify(updatedWorks)
        );
      } catch {
        notify('Could not save recent work. Your browser storage may be full.');
        return false;
      }
      setArtisanWorks(updatedWorks);
      return true;
    },
    [artisanWorks, notify]
  );

  const handleOpenSaved = useCallback(() => {
    setSavedOpen(true);
    setQuoteRequests((prev) =>
      prev.map((request) =>
        request.customerUpdateUnread
          ? { ...request, customerUpdateUnread: false }
          : request
      )
    );
  }, []);

  const handleSignOut = useCallback(() => {
    setUserRole(null);
    navigate('home');
    notify('Signed out of preview session');
  }, [navigate, notify]);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <Navbar
        activeView={activeView}
        onNavigate={navigate}
        onOpenLogin={() => setLoginOpen(true)}
        onOpenArtisanDashboard={() => navigate('artisan-dashboard')}
        onOpenSaved={handleOpenSaved}
        savedCount={savedIds.length + quoteRequests.length}
        notificationCount={
          quoteRequests.filter((request) => request.customerUpdateUnread).length
        }
        userRole={userRole}
      />

      <main
        className={`flex-1 transition-all duration-200 ease-out ${
          isTransitioning
            ? 'opacity-0 translate-y-2'
            : 'opacity-100 translate-y-0'
        }`}
      >
        {activeView === 'home' && (
          <div key="home" className="animate-page-enter">
            <HeroSection
              onStartStudio={handleOpenStudioWithPreset}
              onExplore={() => navigate('explore')}
            />

            <MaterialStudio
              presetMaterial={presetMaterial}
              onPresetConsumed={() => setPresetMaterial(null)}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              selectedDesign={selectedDesign}
              onSelectDesign={setSelectedDesign}
              onFindArtisan={handleFindArtisan}
              onNotify={notify}
            />

            <ShowcaseSection
              onSelectStory={setActiveStory}
              onViewAll={() => navigate('explore')}
            />

            <HowItWorksSection onNavigate={(v) => navigate(v)} />

            <ArtisansSection
              artisans={artisanProfiles}
              onSelectArtisan={setActiveArtisan}
              onViewAll={() => {
                setArtisanFilter('All');
                navigate('artisans');
              }}
            />

            {/* Signature Closing CTA Band */}
            <section className="w-[min(1160px,calc(100%-36px))] mx-auto py-16 sm:py-20">
              <Reveal>
                <div className="bg-forest text-white rounded-[28px] px-6 py-12 sm:py-14 text-center relative overflow-hidden">
                  <span
                    className="hidden sm:block absolute left-[4%] -top-9 text-white/[0.08] text-[140px] leading-none select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    ✳
                  </span>
                  <span
                    className="hidden sm:block absolute right-[5%] -bottom-14 text-white/[0.08] text-[140px] leading-none select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    ✳
                  </span>
                  <div className="relative z-10">
                    <span className="text-[12px] font-extrabold tracking-[1.5px] uppercase text-[#f5b38e]">
                      A new story starts here
                    </span>
                    <h2 className="font-display font-extrabold text-[clamp(29px,4vw,45px)] leading-[1.12] tracking-[-0.04em] mt-2.5 mb-3">
                      Your unused things deserve
                      <br />
                      another chance.
                    </h2>
                    <p className="text-sage text-[15px] sm:text-[16px] mb-7 max-w-[460px] mx-auto">
                      Start with what you already have. Discover what it could
                      become.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('studio')}
                      className="inline-flex items-center gap-1.5 rounded-[12px] px-6 py-3.5 bg-terracotta text-white text-[14px] sm:text-[15px] font-extrabold shadow-[0_7px_18px_rgba(233,133,82,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark cursor-pointer"
                    >
                      ReKraft your material
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </section>
          </div>
        )}

        {activeView === 'studio' && (
          <div key="studio" className="animate-page-enter">
            <MaterialStudio
              standalone
              presetMaterial={presetMaterial}
              onPresetConsumed={() => setPresetMaterial(null)}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              selectedDesign={selectedDesign}
              onSelectDesign={setSelectedDesign}
              onFindArtisan={handleFindArtisan}
              onNotify={notify}
            />
          </div>
        )}

        {activeView === 'explore' && (
          <div key="explore" className="animate-page-enter">
            <ShowcaseSection
              standalone
              onSelectStory={setActiveStory}
            />
          </div>
        )}

        {activeView === 'artisans' && (
          <div key={`artisans-${artisanFilter}`} className="animate-page-enter">
            <ArtisansSection
              standalone
              artisans={artisanProfiles}
              initialFilter={artisanFilter}
              selectedDesign={selectedDesign}
              onClearDesign={() => setSelectedDesign(null)}
              onSelectArtisan={setActiveArtisan}
            />
          </div>
        )}

        {activeView === 'artisan-dashboard' &&
          userRole === 'Artisan' &&
          activeArtisanProfile && (
            <div key={`artisan-dashboard-${activeArtisanProfile.id}`}>
              <ArtisanDashboard
                artisan={activeArtisanProfile}
                quoteRequests={quoteRequests}
                onWorksChange={handleUpdateArtisanWorks}
                onNavigate={navigate}
                onNotify={notify}
                onRespondToQuote={handleRespondToQuote}
                onSignOut={handleSignOut}
              />
            </div>
          )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenLogin={() => setLoginOpen(true)}
      />

      {/* Interactive Drawers & Modals */}
      <StoryDrawer
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onTryMaterial={handleOpenStudioWithPreset}
      />

      <ArtisanModal
        artisan={activeArtisanPortfolio}
        selectedDesign={selectedDesign}
        onClose={() => setActiveArtisan(null)}
        onSubmitQuote={handleSubmitQuote}
      />

      <LoginModal
        open={loginOpen}
        userRole={userRole}
        onClose={() => setLoginOpen(false)}
        onSignIn={(role, _email, selectedArtisanId) => {
          setUserRole(role);
          if (role === 'Artisan') {
            setArtisanId(selectedArtisanId);
            navigate('artisan-dashboard');
          }
          notify(`${role} preview session started`);
        }}
        onSignOut={handleSignOut}
        onOpenArtisanDashboard={() => navigate('artisan-dashboard')}
      />

      <SavedDrawer
        open={savedOpen}
        savedIds={savedIds}
        quoteRequests={quoteRequests}
        onClose={() => setSavedOpen(false)}
        onRemoveSaved={(id) => {
          setSavedIds((prev) => prev.filter((item) => item !== id));
          notify('Removed from saved ideas');
        }}
        onFindArtisan={handleFindArtisan}
        onRemoveRequest={(id) => {
          setQuoteRequests((prev) => prev.filter((item) => item.id !== id));
          notify('Draft request removed');
        }}
      />

      <Toast message={toastMsg} />
    </div>
  );
}

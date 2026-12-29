import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, LogOut, X } from 'lucide-react';
import { ARTISANS } from '../data/rekraftData';

interface LoginModalProps {
  open: boolean;
  userRole: string | null;
  onClose: () => void;
  onSignIn: (
    role: 'Customer' | 'Artisan',
    email: string,
    artisanId: string
  ) => void;
  onSignOut: () => void;
  onOpenArtisanDashboard: () => void;
}

export function LoginModal({
  open,
  userRole,
  onClose,
  onSignIn,
  onSignOut,
  onOpenArtisanDashboard,
}: LoginModalProps) {
  const [role, setRole] = useState<'Customer' | 'Artisan'>('Customer');
  const [artisanId, setArtisanId] = useState('vijay-raj');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSignIn(role, email.trim(), artisanId);
    setPassword('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#15231c]/75 backdrop-blur-[2px] p-5 animate-backdrop-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to ReKraft"
    >
      <div
        className="w-full max-w-[440px] bg-white rounded-[22px] p-7 relative shadow-[0_24px_65px_rgba(21,35,28,0.28)] animate-modal-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 w-8 h-8 rounded-full bg-[#f1f2ed] hover:bg-sage-soft text-forest flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="text-[12px] font-extrabold tracking-[1.4px] uppercase text-terracotta">
          Welcome to ReKraft
        </span>
        <h2 className="font-display font-extrabold text-[27px] leading-tight text-ink mt-1 mb-1.5">
          {userRole ? `Signed in as ${userRole}.` : 'Good things start here.'}
        </h2>
        <p className="text-[13px] text-muted leading-relaxed">
          {userRole
            ? 'You are using a frontend preview session with saved ideas stored in this browser.'
            : 'Sign in to save your ideas and connect with makers.'}
        </p>

        {userRole ? (
          <div className="mt-6 flex flex-col gap-2.5">
            {userRole === 'Artisan' && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenArtisanDashboard();
                }}
                className="w-full rounded-[12px] px-5 py-3 bg-forest text-white text-[14px] font-extrabold hover:bg-forest-dark transition-colors cursor-pointer"
              >
                Open artisan workspace
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-[12px] px-5 py-3 bg-forest text-white text-[14px] font-extrabold hover:bg-forest-dark transition-colors cursor-pointer"
            >
              Continue exploring
            </button>
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-[12px] px-5 py-3 border border-line text-muted hover:text-ink hover:bg-cream text-[13px] font-bold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign out preview
            </button>
          </div>
        ) : (
          <>
            {/* Sliding segmented role tabs */}
            <div className="relative flex bg-[#f1f3ee] p-1 rounded-[12px] my-5">
              <div
                className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-[9px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  role === 'Artisan' ? 'translate-x-full' : 'translate-x-0'
                }`}
                aria-hidden="true"
              />
              {(['Customer', 'Artisan'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`relative z-10 flex-1 py-2.5 rounded-[9px] text-[13px] font-bold transition-colors duration-200 cursor-pointer ${
                    role === r ? 'text-forest' : 'text-muted hover:text-ink'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {role === 'Artisan' && (
              <label className="block mb-4">
                <span className="block text-[12px] font-bold text-ink mb-1.5">
                  Demo artisan profile
                </span>
                <select
                  value={artisanId}
                  onChange={(event) => setArtisanId(event.target.value)}
                  className="w-full px-3.5 py-3 rounded-[10px] border border-line bg-white text-[14px] text-ink outline-none focus:border-forest transition-colors"
                >
                  {ARTISANS.map((artisan) => (
                    <option key={artisan.id} value={artisan.id}>
                      {artisan.name} · {artisan.category}
                    </option>
                  ))}
                </select>
                <span className="block text-[11px] leading-relaxed text-muted mt-1.5">
                  Customer requests sent to this artisan will appear in the demo
                  workspace.
                </span>
              </label>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <label className="block">
                <span className="block text-[12px] font-bold text-ink mb-1.5">
                  Email address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-3 rounded-[10px] border border-line text-[14px] text-ink outline-none focus:border-forest transition-colors"
                />
              </label>

              <label className="block">
                <span className="block text-[12px] font-bold text-ink mb-1.5">
                  Password
                </span>
                <input
                  type="password"
                  required
                  minLength={4}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-3.5 py-3 rounded-[10px] border border-line text-[14px] text-ink outline-none focus:border-forest transition-colors"
                />
              </label>

              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center gap-1.5 rounded-[12px] px-5 py-3.5 bg-forest text-white text-[14px] font-extrabold transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest-dark cursor-pointer"
              >
                Continue as {role}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            <p className="text-center mt-4 text-[11px] text-muted">
              Frontend demo · No external account will be created.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

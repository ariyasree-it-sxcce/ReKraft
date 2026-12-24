import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-[14px] bg-forest text-white px-5 py-3 text-[13px] font-semibold shadow-[0_14px_38px_rgba(24,45,35,0.28)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
        message
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-4 scale-95'
      }`}
    >
      <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center shrink-0">
        <Check className="w-3 h-3 text-sage" />
      </span>
      <span className="whitespace-nowrap">{message ?? ''}</span>
    </div>
  );
}

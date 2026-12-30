import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,420px)] animate-fade-up"
    >
      <div
        className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl shadow-xl border backdrop-blur-md ${
          isError
            ? 'bg-[#FFF3F5]/95 border-[#842D49]/45 text-[#651D32]'
            : 'bg-[#FFFCFA]/95 border-[#F4C9D4] text-[#39232B]'
        }`}
      >
        {isError ? (
          <AlertCircle className="w-5 h-5 text-[#842D49] shrink-0" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-[#651D32] shrink-0" aria-hidden="true" />
        )}
        <p className="text-sm font-medium flex-1 leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          className="p-1 rounded-full text-[#B77A8C] hover:text-[#651D32] hover:bg-[#FBE5EA] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

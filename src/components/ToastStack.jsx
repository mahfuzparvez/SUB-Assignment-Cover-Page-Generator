import { AlertCircle, CheckCircle2, X } from 'lucide-react';

const STYLES = {
  success: { icon: CheckCircle2, accent: 'text-emerald-600' },
  error: { icon: AlertCircle, accent: 'text-red-600' },
};

export default function ToastStack({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      className="no-print pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-4 sm:items-end"
    >
      {toasts.map((toast) => {
        const { icon: Icon, accent } = STYLES[toast.type] ?? STYLES.success;
        return (
          <div
            key={toast.id}
            role="status"
            className="toast-enter pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3 shadow-sheet"
          >
            <Icon size={18} className={`mt-0.5 shrink-0 ${accent}`} aria-hidden="true" />
            <p className="flex-1 text-sm font-medium text-navy-900">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-md p-0.5 text-slate-400 transition hover:text-navy-900"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

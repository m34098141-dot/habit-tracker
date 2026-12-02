import { CheckCircle2, Info, Trash2, X } from 'lucide-react';
import { ToastMessage } from '../types/habit';

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />,
    info: <Info className="w-4 h-4 text-[#6D28D9] shrink-0" aria-hidden="true" />,
    danger: <Trash2 className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-50 max-w-sm bg-white border border-[#DFD5F6] rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3"
    >
      {iconMap[toast.variant]}
      <p className="text-sm font-medium text-[#1E1B2E] flex-1">{toast.text}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="min-w-[32px] min-h-[32px] rounded-lg text-[#6B6380] hover:text-[#1E1B2E] hover:bg-[#F5F1FC] flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}

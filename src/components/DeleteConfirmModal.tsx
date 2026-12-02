import { useEffect } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Habit } from '../types/habit';

interface DeleteConfirmModalProps {
  habit: Habit | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmModal({
  habit,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!habit) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [habit, onCancel]);

  if (!habit) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B2E]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#EAE4F7] shadow-xl p-6">
        <div className="w-11 h-11 rounded-2xl bg-[#FEF2F2] text-[#DC2626] flex items-center justify-center">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </div>

        <h2 id="delete-modal-title" className="mt-4 font-display text-lg font-bold text-[#1E1B2E]">
          Delete habit?
        </h2>
        <p className="mt-2 text-sm text-[#5B5470] leading-relaxed">
          Are you sure you want to delete <span className="font-semibold text-[#1E1B2E]">“{habit.name}”</span>?
          Your streak and completion history for this habit will be permanently removed.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#DDD3F5] bg-white hover:bg-[#FAF8FF] text-sm font-semibold text-[#5B5470] transition-colors cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Delete Habit
          </button>
        </div>
      </div>
    </div>
  );
}

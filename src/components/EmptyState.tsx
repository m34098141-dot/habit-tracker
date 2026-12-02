import { Plus } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  showPlusIcon?: boolean;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  showPlusIcon = true,
}: EmptyStateProps) {
  return (
    <div className="bg-white rounded-3xl border border-[#EAE4F7] px-6 py-12 text-center shadow-[0_2px_12px_-4px_rgba(109,40,217,0.05)]">
      <div className="mx-auto w-24 h-24 rounded-full bg-[#F5F1FC] flex items-center justify-center">
        <svg
          width="52"
          height="52"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <rect x="12" y="14" width="40" height="40" rx="12" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="2.5" />
          <path d="M22 28H42" stroke="#DDD6FE" strokeWidth="3" strokeLinecap="round" />
          <path d="M22 38H34" stroke="#DDD6FE" strokeWidth="3" strokeLinecap="round" />
          <circle cx="44" cy="42" r="10" fill="#6D28D9" />
          <path
            d="M39.5 42L42.5 45L48.5 39"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold text-[#1E1B2E] text-balance">
        {title}
      </h3>
      <p className="mt-2 max-w-md mx-auto text-sm text-[#5B5470] leading-relaxed">
        {description}
      </p>

      <div className="mt-6">
        <button
          type="button"
          onClick={onAction}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer whitespace-nowrap"
        >
          {showPlusIcon && <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />}
          <span>{actionLabel}</span>
        </button>
      </div>
    </div>
  );
}

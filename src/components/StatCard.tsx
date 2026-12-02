import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  helperText: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: 'lavender' | 'emerald' | 'amber' | 'violet';
}

const TONE_CLASSES = {
  lavender: 'bg-[#F3EEFF] text-[#6D28D9]',
  emerald: 'bg-[#ECFDF5] text-[#059669]',
  amber: 'bg-[#FFFBEB] text-[#D97706]',
  violet: 'bg-[#EDE9FE] text-[#5B21B6]',
};

export default function StatCard({
  label,
  value,
  helperText,
  icon: Icon,
  tone = 'lavender',
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-[#EAE4F7] p-5 shadow-[0_2px_12px_-4px_rgba(109,40,217,0.06)] hover:border-[#D7C9F7] transition-colors duration-150">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#5B5470]">{label}</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-[#1E1B2E] tabular-nums">
            {value}
          </p>
        </div>
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${TONE_CLASSES[tone]}`}
          aria-hidden="true"
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="mt-3 text-xs text-[#6B6380]">{helperText}</p>
    </div>
  );
}

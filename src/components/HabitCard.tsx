import {
  CheckCircle2,
  Circle,
  Flame,
  Pencil,
  Trash2,
} from 'lucide-react';
import { Habit } from '../types/habit';
import { calculateHabitStreak, isHabitCompletedToday } from '../utils/habitUtils';

interface HabitCardProps {
  habit: Habit;
  onToggleComplete: (habitId: string) => void;
  onEdit: (habit: Habit) => void;
  onDeleteRequest: (habit: Habit) => void;
  compact?: boolean;
}

export default function HabitCard({
  habit,
  onToggleComplete,
  onEdit,
  onDeleteRequest,
  compact = false,
}: HabitCardProps) {
  const isCompleted = isHabitCompletedToday(habit);
  const streak = calculateHabitStreak(habit);

  return (
    <article
      className={`bg-white rounded-2xl border transition-all duration-150 p-5 flex flex-col justify-between gap-4 shadow-[0_2px_12px_-4px_rgba(109,40,217,0.06)] ${
        isCompleted
          ? 'border-[#C4B5FD] bg-[#FCFAFF]'
          : 'border-[#EAE4F7] hover:border-[#D3C4F5]'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs text-[#6B6380] flex-wrap">
              <span className="font-medium text-[#5B21B6]">{habit.category}</span>
              <span aria-hidden="true">·</span>
              <span>{habit.preferredTime}</span>
              <span aria-hidden="true">·</span>
              <span>Target: {habit.dailyTarget}</span>
            </div>

            <h3
              className={`mt-1.5 font-display text-lg font-semibold leading-snug ${
                isCompleted ? 'text-[#4C4363] line-through decoration-[#A78BFA]' : 'text-[#1E1B2E]'
              }`}
            >
              {habit.name}
            </h3>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onEdit(habit)}
              aria-label={`Edit ${habit.name}`}
              title="Edit habit"
              className="min-w-[40px] min-h-[40px] rounded-xl text-[#6B6380] hover:text-[#5B21B6] hover:bg-[#F3EEFF] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              <Pencil className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onDeleteRequest(habit)}
              aria-label={`Delete ${habit.name}`}
              title="Delete habit"
              className="min-w-[40px] min-h-[40px] rounded-xl text-[#6B6380] hover:text-[#DC2626] hover:bg-[#FEF2F2] flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {!compact && habit.description && (
          <p className="mt-2.5 text-sm text-[#5B5470] leading-relaxed">
            {habit.description}
          </p>
        )}
      </div>

      <div className="pt-3.5 border-t border-[#F1ECFA] flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-4 text-xs">
          <span
            className={`inline-flex items-center gap-1.5 font-medium ${
              isCompleted ? 'text-[#059669]' : 'text-[#6B6380]'
            }`}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
            ) : (
              <Circle className="w-4 h-4 text-[#9D94B8] shrink-0" aria-hidden="true" />
            )}
            <span>{isCompleted ? 'Completed' : 'Pending'}</span>
          </span>

          <span className="inline-flex items-center gap-1 text-[#5B5470] font-medium tabular-nums">
            <Flame
              className={`w-4 h-4 shrink-0 ${
                streak > 0 ? 'text-[#D97706]' : 'text-[#B5ACC9]'
              }`}
              aria-hidden="true"
            />
            <span>
              {streak} {streak === 1 ? 'day' : 'days'} streak
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(habit.id)}
          className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#6D28D9] ${
            isCompleted
              ? 'bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
              : 'bg-[#F3EEFF] text-[#5B21B6] hover:bg-[#E7DCFF]'
          }`}
        >
          {isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
        </button>
      </div>
    </article>
  );
}

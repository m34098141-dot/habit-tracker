import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ListChecks,
  Percent,
  Plus,
} from 'lucide-react';
import { Habit, NavSection } from '../types/habit';
import {
  getFormattedTodayDate,
  getMotivationalMessage,
  getTimeGreeting,
  isHabitCompletedToday,
} from '../utils/habitUtils';
import EmptyState from './EmptyState';
import HabitCard from './HabitCard';
import StatCard from './StatCard';

interface DashboardViewProps {
  habits: Habit[];
  onToggleComplete: (habitId: string) => void;
  onEditHabit: (habit: Habit) => void;
  onDeleteRequest: (habit: Habit) => void;
  onOpenAddModal: () => void;
  onNavigate: (view: NavSection) => void;
}

export default function DashboardView({
  habits,
  onToggleComplete,
  onEditHabit,
  onDeleteRequest,
  onOpenAddModal,
  onNavigate,
}: DashboardViewProps) {
  const totalHabits = habits.length;
  const completedCount = habits.filter((h) => isHabitCompletedToday(h)).length;
  const pendingCount = totalHabits - completedCount;
  const completionPercentage =
    totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

  const greeting = getTimeGreeting();
  const formattedDate = getFormattedTodayDate();
  const motivation = getMotivationalMessage(completionPercentage, totalHabits);

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#6D28D9]">{formattedDate}</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1B2E] text-balance">
            {greeting}, let’s build your daily momentum
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenAddModal}
          className="hidden md:inline-flex min-h-[44px] px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold items-center gap-2 transition-colors shadow-sm cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Add Habit</span>
        </button>
      </div>

      {/* KPI Metrics Row */}
      <section aria-label="Daily summary statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            label="Total Habits"
            value={totalHabits}
            helperText={totalHabits === 1 ? '1 active routine' : `${totalHabits} active routines`}
            icon={ListChecks}
            tone="lavender"
          />
          <StatCard
            label="Completed Today"
            value={completedCount}
            helperText={completedCount === 1 ? '1 habit checked off' : `${completedCount} habits checked off`}
            icon={CheckCircle2}
            tone="emerald"
          />
          <StatCard
            label="Pending Today"
            value={pendingCount}
            helperText={pendingCount === 0 && totalHabits > 0 ? 'All done for today' : `${pendingCount} left to complete`}
            icon={Clock}
            tone="amber"
          />
          <StatCard
            label="Completion Rate"
            value={`${completionPercentage}%`}
            helperText="Today’s daily target progress"
            icon={Percent}
            tone="violet"
          />
        </div>
      </section>

      {/* Daily Progress Bar & Motivation */}
      <section
        aria-label="Daily progress bar"
        className="bg-white rounded-2xl border border-[#EAE4F7] p-6 shadow-[0_2px_12px_-4px_rgba(109,40,217,0.06)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-[#1E1B2E]">
              Daily Completion Progress
            </h2>
            <p className="mt-0.5 text-sm text-[#5B5470] tabular-nums">
              {completedCount} of {totalHabits} {totalHabits === 1 ? 'habit' : 'habits'} completed today
            </p>
          </div>
          <span className="font-display text-2xl font-bold text-[#6D28D9] tabular-nums">
            {completionPercentage}%
          </span>
        </div>

        <div
          className="mt-4 h-3.5 w-full rounded-full bg-[#F1ECFA] overflow-hidden"
          role="progressbar"
          aria-valuenow={completionPercentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Daily habit completion percentage"
        >
          <div
            className="h-full rounded-full bg-[#6D28D9] transition-all duration-300 ease-out"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>

        <div className="mt-5 pt-4 border-t border-[#F1ECFA] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#1E1B2E]">{motivation.title}</p>
            <p className="mt-0.5 text-sm text-[#5B5470]">{motivation.message}</p>
          </div>
          {totalHabits > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="text-sm font-semibold text-[#6D28D9] hover:text-[#5B21B6] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View detailed progress</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>

      {/* Today's Habits List */}
      <section aria-label="Today's habits">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#1E1B2E]">Today’s Habits</h2>
            <p className="text-sm text-[#5B5470]">
              Check off habits as you complete them throughout your day.
            </p>
          </div>
          {totalHabits > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('habits')}
              className="text-sm font-semibold text-[#6D28D9] hover:text-[#5B21B6] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>All habits</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {totalHabits === 0 ? (
          <EmptyState
            title="No habits added yet"
            description="Start building better daily routines for your studies, health, and personal goals. Add your first habit to begin tracking your progress."
            actionLabel="Add Your First Habit"
            onAction={onOpenAddModal}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggleComplete={onToggleComplete}
                onEdit={onEditHabit}
                onDeleteRequest={onDeleteRequest}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

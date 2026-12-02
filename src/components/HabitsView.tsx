import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import {
  FilterStatus,
  HABIT_CATEGORIES,
  Habit,
  HabitCategory,
} from '../types/habit';
import { isHabitCompletedToday } from '../utils/habitUtils';
import EmptyState from './EmptyState';
import HabitCard from './HabitCard';

interface HabitsViewProps {
  habits: Habit[];
  onToggleComplete: (habitId: string) => void;
  onEditHabit: (habit: Habit) => void;
  onDeleteRequest: (habit: Habit) => void;
  onOpenAddModal: () => void;
}

const FILTER_OPTIONS: FilterStatus[] = ['All', 'Completed', 'Pending'];

export default function HabitsView({
  habits,
  onToggleComplete,
  onEditHabit,
  onDeleteRequest,
  onOpenAddModal,
}: HabitsViewProps) {
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | HabitCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    const completed = habits.filter((h) => isHabitCompletedToday(h)).length;
    return {
      All: habits.length,
      Completed: completed,
      Pending: habits.length - completed,
    };
  }, [habits]);

  const filteredHabits = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return habits.filter((habit) => {
      const completed = isHabitCompletedToday(habit);
      if (statusFilter === 'Completed' && !completed) return false;
      if (statusFilter === 'Pending' && completed) return false;
      if (categoryFilter !== 'All' && habit.category !== categoryFilter) return false;
      if (normalizedQuery) {
        const matchesName = habit.name.toLowerCase().includes(normalizedQuery);
        const matchesDesc = habit.description.toLowerCase().includes(normalizedQuery);
        if (!matchesName && !matchesDesc) return false;
      }
      return true;
    });
  }, [habits, statusFilter, categoryFilter, searchQuery]);

  const handleResetFilters = () => {
    setStatusFilter('All');
    setCategoryFilter('All');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1B2E]">
            My Habits
          </h1>
          <p className="mt-1 text-sm text-[#5B5470]">
            Manage your routines, filter by completion status, and update daily targets.
          </p>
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

      {/* Filters & Search Toolbar */}
      <div className="bg-white rounded-2xl border border-[#EAE4F7] p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 shadow-[0_2px_12px_-4px_rgba(109,40,217,0.05)]">
        {/* Status Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter habits by status"
          className="inline-flex items-center gap-1 p-1 bg-[#F5F1FC] rounded-xl self-start"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = statusFilter === option;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(option)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-white text-[#5B21B6] shadow-xs'
                    : 'text-[#5B5470] hover:text-[#1E1B2E]'
                }`}
              >
                {option} ({counts[option]})
              </button>
            );
          })}
        </div>

        {/* Search & Category Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-md lg:justify-end">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#8E84A8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search habits..."
              aria-label="Search habits"
              className="w-full min-h-[40px] pl-9 pr-3.5 py-2 rounded-xl border border-[#E5DDF7] bg-[#FAF8FF] text-sm text-[#1E1B2E] placeholder:text-[#8E84A8] focus:bg-white focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 transition-colors"
            />
          </div>

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'All' | HabitCategory)}
            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E5DDF7] bg-[#FAF8FF] text-sm text-[#1E1B2E] focus:bg-white focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 cursor-pointer"
          >
            <option value="All">All Categories</option>
            {HABIT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Habit Cards Grid or Empty States */}
      {habits.length === 0 ? (
        <EmptyState
          title="Your habit list is empty"
          description="Add habits across Study, Health, Fitness, or Personal goals to organize your day and stay accountable."
          actionLabel="Add Your First Habit"
          onAction={onOpenAddModal}
        />
      ) : filteredHabits.length === 0 ? (
        <EmptyState
          title="No habits match this filter"
          description="Try switching back to All habits or clearing your search query to see your routines."
          actionLabel="Show All Habits"
          onAction={handleResetFilters}
          showPlusIcon={false}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredHabits.map((habit) => (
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
    </div>
  );
}

import React from 'react';
import {
  CheckSquare,
  LayoutDashboard,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { NavSection } from '../types/habit';

interface SidebarProps {
  activeView: NavSection;
  onSelectView: (view: NavSection) => void;
  onOpenAddModal: () => void;
  totalHabits: number;
  completedToday: number;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'habits', label: 'My Habits', icon: CheckSquare },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
];

export default function Sidebar({
  activeView,
  onSelectView,
  onOpenAddModal,
  totalHabits,
  completedToday,
}: SidebarProps) {
  return (
    <>
      {/* Desktop & Tablet Left Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 md:left-0 bg-white border-r border-[#EAE4F7] z-30">
        <div className="px-6 pt-7 pb-6">
          <button
            type="button"
            onClick={() => onSelectView('dashboard')}
            className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-xl"
          >
            <span className="w-9 h-9 rounded-xl bg-[#6D28D9] text-white flex items-center justify-center shrink-0 shadow-sm">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6.5 12.5L10.2 16.2L17.8 8.2"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[#1E1B2E] whitespace-nowrap">
              HabitFlow
            </span>
          </button>
        </div>

        <div className="px-4 mb-6">
          <button
            type="button"
            onClick={onOpenAddModal}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] active:scale-[0.99] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-150 shadow-sm cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6D28D9]"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add Habit</span>
          </button>
        </div>

        <nav aria-label="Main navigation" className="flex-1 px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${
                  isActive
                    ? 'bg-[#F3EEFF] text-[#5B21B6] font-semibold'
                    : 'text-[#5B5470] hover:bg-[#FAF8FF] hover:text-[#1E1B2E]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#6D28D9]' : 'text-[#7C7394]'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-5 border-t border-[#F0EBF9]">
          <div className="text-xs font-medium text-[#6B6380]">Today’s Check-ins</div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span className="font-display text-lg font-bold text-[#1E1B2E] tabular-nums">
              {completedToday}
            </span>
            <span className="text-xs text-[#6B6380] tabular-nums">
              of {totalHabits} {totalHabits === 1 ? 'habit' : 'habits'}
            </span>
          </div>
        </div>
      </aside>

      {/* Mobile Top App Bar */}
      <header className="md:hidden sticky top-0 z-30 h-14 px-4 bg-white/95 backdrop-blur-md border-b border-[#EAE4F7] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectView('dashboard')}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-lg"
        >
          <span className="w-8 h-8 rounded-lg bg-[#6D28D9] text-white flex items-center justify-center shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6.5 12.5L10.2 16.2L17.8 8.2"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#1E1B2E] whitespace-nowrap">
            HabitFlow
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenAddModal}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Add Habit</span>
        </button>
      </header>

      {/* Mobile Bottom Tab Navigation */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EAE4F7]"
      >
        <div className="grid grid-cols-3 h-14">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-[#6D28D9] font-semibold' : 'text-[#6B6380]'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

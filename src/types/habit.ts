export type HabitCategory = 'Health' | 'Study' | 'Fitness' | 'Personal' | 'Other';

export type PreferredTime = 'Morning' | 'Afternoon' | 'Evening';

export type FilterStatus = 'All' | 'Completed' | 'Pending';

export type NavSection = 'dashboard' | 'habits' | 'progress';

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  description: string;
  dailyTarget: string;
  preferredTime: PreferredTime;
  completedDates: string[];
  createdAt: string;
}

export interface HabitFormValues {
  name: string;
  category: HabitCategory;
  description: string;
  dailyTarget: string;
  preferredTime: PreferredTime;
}

export interface DayStat {
  dateKey: string;
  shortDay: string;
  dateLabel: string;
  completedCount: number;
  totalCount: number;
  percentage: number;
  isToday: boolean;
}

export interface ToastMessage {
  id: number;
  text: string;
  variant: 'success' | 'info' | 'danger';
}

export const HABIT_CATEGORIES: HabitCategory[] = [
  'Health',
  'Study',
  'Fitness',
  'Personal',
  'Other',
];

export const PREFERRED_TIMES: PreferredTime[] = [
  'Morning',
  'Afternoon',
  'Evening',
];

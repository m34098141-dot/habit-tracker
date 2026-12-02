import { DayStat, Habit } from '../types/habit';

const STORAGE_KEY = 'habitflow_habits_v1';

export function formatLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayDateKey(): string {
  return formatLocalDateKey(new Date());
}

export function getOffsetDateKey(daysOffset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return formatLocalDateKey(date);
}

export function isHabitCompletedToday(habit: Habit, todayKey: string = getTodayDateKey()): boolean {
  return habit.completedDates.includes(todayKey);
}

export function calculateHabitStreak(habit: Habit): number {
  if (!habit.completedDates || habit.completedDates.length === 0) {
    return 0;
  }

  const completedSet = new Set(habit.completedDates);
  const todayKey = getTodayDateKey();
  const yesterdayKey = getOffsetDateKey(-1);

  let offset = 0;
  if (completedSet.has(todayKey)) {
    offset = 0;
  } else if (completedSet.has(yesterdayKey)) {
    offset = -1;
  } else {
    return 0;
  }

  let streak = 0;
  while (completedSet.has(getOffsetDateKey(offset))) {
    streak += 1;
    offset -= 1;
  }
  return streak;
}

export function calculateLongestStreak(habit: Habit): number {
  if (!habit.completedDates || habit.completedDates.length === 0) {
    return 0;
  }

  const uniqueSorted = Array.from(new Set(habit.completedDates)).sort();
  let longest = 1;
  let current = 1;

  for (let i = 1; i < uniqueSorted.length; i += 1) {
    const prev = new Date(`${uniqueSorted[i - 1]}T00:00:00`);
    const curr = new Date(`${uniqueSorted[i]}T00:00:00`);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      current += 1;
      if (current > longest) {
        longest = current;
      }
    } else {
      current = 1;
    }
  }

  return longest;
}

export function getWeeklyStats(habits: Habit[]): DayStat[] {
  const stats: DayStat[] = [];
  const totalCount = habits.length;

  for (let i = -6; i <= 0; i += 1) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const dateKey = formatLocalDateKey(date);
    const shortDay = date.toLocaleDateString('en-US', { weekday: 'short' });
    const dateLabel = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const completedCount = habits.filter((h) => h.completedDates.includes(dateKey)).length;
    const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    stats.push({
      dateKey,
      shortDay,
      dateLabel,
      completedCount,
      totalCount,
      percentage,
      isToday: i === 0,
    });
  }

  return stats;
}

export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function getFormattedTodayDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getMotivationalMessage(
  completionPercentage: number,
  totalHabits: number
): { title: string; message: string } {
  if (totalHabits === 0) {
    return {
      title: 'Ready for a fresh start',
      message: 'Small daily actions compound into lasting results. Add your first habit to begin tracking.',
    };
  }
  if (completionPercentage === 0) {
    return {
      title: 'A new day awaits',
      message: 'Pick one easy habit from your list and build momentum with your first check-in today.',
    };
  }
  if (completionPercentage < 50) {
    return {
      title: 'Great start on today’s routine',
      message: 'You are already moving forward. Keep checking off one habit at a time.',
    };
  }
  if (completionPercentage < 80) {
    return {
      title: 'Strong consistency today',
      message: 'You have passed the halfway mark. Stay focused to finish your remaining habits.',
    };
  }
  if (completionPercentage < 100) {
    return {
      title: 'Almost at full completion',
      message: 'Just a little more effort to turn today into a 100% streak day.',
    };
  }
  return {
    title: 'All daily habits completed',
    message: 'Outstanding discipline! Every habit on your list is checked off for today.',
  };
}

export function loadHabitsFromStorage(): Habit[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Habit =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        Array.isArray(item.completedDates)
    );
  } catch {
    return [];
  }
}

export function saveHabitsToStorage(habits: Habit[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

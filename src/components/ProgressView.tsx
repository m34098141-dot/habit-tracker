import { Award, CalendarDays, Flame, Target } from 'lucide-react';
import { Habit } from '../types/habit';
import {
  calculateHabitStreak,
  calculateLongestStreak,
  getMotivationalMessage,
  getWeeklyStats,
  isHabitCompletedToday,
} from '../utils/habitUtils';
import EmptyState from './EmptyState';
import StatCard from './StatCard';

interface ProgressViewProps {
  habits: Habit[];
  onOpenAddModal: () => void;
}

export default function ProgressView({ habits, onOpenAddModal }: ProgressViewProps) {
  const totalHabits = habits.length;
  const completedToday = habits.filter((h) => isHabitCompletedToday(h)).length;
  const dailyPercentage =
    totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0;

  const weeklyStats = getWeeklyStats(habits);
  const weeklyAverage =
    weeklyStats.length > 0
      ? Math.round(
          weeklyStats.reduce((sum, day) => sum + day.percentage, 0) / weeklyStats.length
        )
      : 0;

  const totalWeeklyCompletions = weeklyStats.reduce(
    (sum, day) => sum + day.completedCount,
    0
  );

  const habitStreaks = habits.map((habit) => ({
    habit,
    currentStreak: calculateHabitStreak(habit),
    longestStreak: calculateLongestStreak(habit),
  }));

  const bestCurrentStreak = habitStreaks.reduce(
    (max, item) => (item.currentStreak > max ? item.currentStreak : max),
    0
  );

  const motivation = getMotivationalMessage(dailyPercentage, totalHabits);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1E1B2E]">
          Progress & Streaks
        </h1>
        <p className="mt-1 text-sm text-[#5B5470]">
          Review your daily completion rate, 7-day consistency, and consecutive habit streaks.
        </p>
      </div>

      {totalHabits === 0 ? (
        <EmptyState
          title="No progress data yet"
          description="Once you add and complete your daily habits, your weekly completion chart and streak counters will appear here."
          actionLabel="Add Your First Habit"
          onAction={onOpenAddModal}
        />
      ) : (
        <>
          {/* Progress Summary KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label="Today’s Progress"
              value={`${dailyPercentage}%`}
              helperText={`${completedToday} of ${totalHabits} habits completed`}
              icon={Target}
              tone="lavender"
            />
            <StatCard
              label="7-Day Weekly Average"
              value={`${weeklyAverage}%`}
              helperText={`${totalWeeklyCompletions} total check-ins this week`}
              icon={CalendarDays}
              tone="violet"
            />
            <StatCard
              label="Top Active Streak"
              value={`${bestCurrentStreak} ${bestCurrentStreak === 1 ? 'day' : 'days'}`}
              helperText="Highest consecutive streak across habits"
              icon={Flame}
              tone="amber"
            />
          </div>

          {/* Daily Progress & Motivational Banner */}
          <section className="bg-white rounded-2xl border border-[#EAE4F7] p-6 shadow-[0_2px_12px_-4px_rgba(109,40,217,0.06)]">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#6D28D9] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#1E1B2E]">
                    {motivation.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#5B5470]">{motivation.message}</p>
                </div>
              </div>
              <span className="font-display text-2xl font-bold text-[#6D28D9] tabular-nums shrink-0">
                {dailyPercentage}%
              </span>
            </div>

            <div
              className="mt-4 h-3 w-full rounded-full bg-[#F1ECFA] overflow-hidden"
              role="progressbar"
              aria-valuenow={dailyPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Today's completion progress"
            >
              <div
                className="h-full rounded-full bg-[#6D28D9] transition-all duration-300 ease-out"
                style={{ width: `${dailyPercentage}%` }}
              />
            </div>
          </section>

          {/* Weekly Completion Statistics Chart */}
          <section
            aria-label="Weekly habit completion statistics"
            className="bg-white rounded-2xl border border-[#EAE4F7] p-6 shadow-[0_2px_12px_-4px_rgba(109,40,217,0.06)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <div>
                <h2 className="font-display text-lg font-bold text-[#1E1B2E]">
                  Weekly Habit Completion
                </h2>
                <p className="text-sm text-[#5B5470]">
                  Percentage of daily habits completed over the last 7 days.
                </p>
              </div>
              <div className="text-xs font-medium text-[#6B6380] tabular-nums">
                Weekly average: <span className="text-[#1E1B2E] font-semibold">{weeklyAverage}%</span>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end h-52 pt-6">
              {weeklyStats.map((day) => {
                const barHeight = Math.max(day.percentage, day.completedCount > 0 ? 8 : 4);
                return (
                  <div
                    key={day.dateKey}
                    className="flex flex-col items-center h-full justify-end gap-2"
                  >
                    <span className="text-[11px] font-semibold text-[#5B5470] tabular-nums">
                      {day.percentage}%
                    </span>

                    <div className="w-full max-w-[44px] flex-1 bg-[#F5F1FC] rounded-xl flex items-end overflow-hidden p-1">
                      <div
                        title={`${day.dateLabel}: ${day.completedCount}/${day.totalCount} completed (${day.percentage}%)`}
                        className={`w-full rounded-lg transition-all duration-300 ${
                          day.isToday
                            ? 'bg-[#6D28D9]'
                            : day.percentage > 0
                            ? 'bg-[#A78BFA]'
                            : 'bg-[#E6DDF8]'
                        }`}
                        style={{ height: `${barHeight}%` }}
                      />
                    </div>

                    <div className="text-center">
                      <p
                        className={`text-xs font-semibold ${
                          day.isToday ? 'text-[#6D28D9]' : 'text-[#1E1B2E]'
                        }`}
                      >
                        {day.isToday ? 'Today' : day.shortDay}
                      </p>
                      <p className="text-[11px] text-[#6B6380] tabular-nums">
                        {day.completedCount}/{day.totalCount}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Streak Counter & 7-Day Consistency Matrix per Habit */}
          <section
            aria-label="Habit streak counters"
            className="bg-white rounded-2xl border border-[#EAE4F7] overflow-hidden shadow-[0_2px_12px_-4px_rgba(109,40,217,0.06)]"
          >
            <div className="px-6 py-5 border-b border-[#F1ECFA]">
              <h2 className="font-display text-lg font-bold text-[#1E1B2E]">
                Streak Counter by Habit
              </h2>
              <p className="mt-0.5 text-sm text-[#5B5470]">
                Consecutive days completed and 7-day check-in history for each habit.
              </p>
            </div>

            <div className="divide-y divide-[#F1ECFA]">
              {habitStreaks.map(({ habit, currentStreak, longestStreak }) => (
                <div
                  key={habit.id}
                  className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-[#FCFAFF] transition-colors"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-[#1E1B2E] truncate">
                      {habit.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#6B6380]">
                      <span>{habit.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{habit.preferredTime}</span>
                      <span aria-hidden="true"> · </span>
                      <span>Target: {habit.dailyTarget}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between md:justify-end gap-5">
                    {/* Last 7 Days Check-in Squares */}
                    <div
                      className="flex items-center gap-1.5"
                      aria-label={`Last 7 days completion for ${habit.name}`}
                    >
                      {weeklyStats.map((day) => {
                        const done = habit.completedDates.includes(day.dateKey);
                        return (
                          <div
                            key={day.dateKey}
                            title={`${day.dateLabel}: ${done ? 'Completed' : 'Not completed'}`}
                            aria-label={`${day.dateLabel}: ${done ? 'Completed' : 'Not completed'}`}
                            className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-semibold transition-colors ${
                              done
                                ? 'bg-[#6D28D9] text-white'
                                : 'bg-[#F3EEFF] text-[#8E84A8]'
                            }`}
                          >
                            {day.shortDay.charAt(0)}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-5 text-xs tabular-nums shrink-0">
                      <div>
                        <span className="block text-[#6B6380]">Current Streak</span>
                        <span className="mt-0.5 inline-flex items-center gap-1 font-display text-sm font-bold text-[#1E1B2E]">
                          <Flame
                            className={`w-4 h-4 ${
                              currentStreak > 0 ? 'text-[#D97706]' : 'text-[#C4BBD9]'
                            }`}
                            aria-hidden="true"
                          />
                          {currentStreak} {currentStreak === 1 ? 'day' : 'days'}
                        </span>
                      </div>

                      <div>
                        <span className="block text-[#6B6380]">Best Streak</span>
                        <span className="mt-0.5 block font-display text-sm font-bold text-[#5B21B6]">
                          {longestStreak} {longestStreak === 1 ? 'day' : 'days'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

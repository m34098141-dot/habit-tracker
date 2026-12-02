import { useEffect, useState } from 'react';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import DashboardView from './components/DashboardView';
import HabitFormModal from './components/HabitFormModal';
import HabitsView from './components/HabitsView';
import ProgressView from './components/ProgressView';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import { Habit, HabitFormValues, NavSection, ToastMessage } from './types/habit';
import {
  getTodayDateKey,
  isHabitCompletedToday,
  loadHabitsFromStorage,
  saveHabitsToStorage,
} from './utils/habitUtils';

export default function App() {
  const [habits, setHabits] = useState<Habit[]>(() => loadHabitsFromStorage());
  const [activeView, setActiveView] = useState<NavSection>('dashboard');

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [habitToDelete, setHabitToDelete] = useState<Habit | null>(null);

  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    saveHabitsToStorage(habits);
  }, [habits]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (text: string, variant: ToastMessage['variant'] = 'success') => {
    setToast({ id: Date.now(), text, variant });
  };

  const handleOpenAddModal = () => {
    setEditingHabit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (habit: Habit) => {
    setEditingHabit(habit);
    setIsFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
    setEditingHabit(null);
  };

  const handleSaveHabit = (values: HabitFormValues) => {
    if (editingHabit) {
      setHabits((prev) =>
        prev.map((h) =>
          h.id === editingHabit.id
            ? {
                ...h,
                name: values.name,
                category: values.category,
                description: values.description,
                dailyTarget: values.dailyTarget,
                preferredTime: values.preferredTime,
              }
            : h
        )
      );
      showToast(`"${values.name}" updated successfully.`, 'success');
    } else {
      const newHabit: Habit = {
        id:
          typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
            ? crypto.randomUUID()
            : `habit_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        name: values.name,
        category: values.category,
        description: values.description,
        dailyTarget: values.dailyTarget,
        preferredTime: values.preferredTime,
        completedDates: [],
        createdAt: new Date().toISOString(),
      };
      setHabits((prev) => [newHabit, ...prev]);
      showToast(`"${values.name}" added to your habits.`, 'success');
    }

    handleCloseFormModal();
  };

  const handleToggleComplete = (habitId: string) => {
    const todayKey = getTodayDateKey();
    let updatedName = '';
    let markedDone = false;

    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== habitId) return habit;
        updatedName = habit.name;
        const alreadyDone = habit.completedDates.includes(todayKey);
        markedDone = !alreadyDone;
        return {
          ...habit,
          completedDates: alreadyDone
            ? habit.completedDates.filter((d) => d !== todayKey)
            : [...habit.completedDates, todayKey],
        };
      })
    );

    if (updatedName) {
      showToast(
        markedDone
          ? `Marked "${updatedName}" as completed for today.`
          : `Marked "${updatedName}" as incomplete.`,
        markedDone ? 'success' : 'info'
      );
    }
  };

  const handleConfirmDelete = () => {
    if (!habitToDelete) return;
    const deletedName = habitToDelete.name;
    setHabits((prev) => prev.filter((h) => h.id !== habitToDelete.id));
    setHabitToDelete(null);
    showToast(`"${deletedName}" deleted.`, 'danger');
  };

  const completedTodayCount = habits.filter((h) => isHabitCompletedToday(h)).length;

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#1E1B2E]">
      <Sidebar
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenAddModal={handleOpenAddModal}
        totalHabits={habits.length}
        completedToday={completedTodayCount}
      />

      <main className="md:pl-64 pb-24 md:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeView === 'dashboard' && (
            <DashboardView
              habits={habits}
              onToggleComplete={handleToggleComplete}
              onEditHabit={handleOpenEditModal}
              onDeleteRequest={setHabitToDelete}
              onOpenAddModal={handleOpenAddModal}
              onNavigate={setActiveView}
            />
          )}

          {activeView === 'habits' && (
            <HabitsView
              habits={habits}
              onToggleComplete={handleToggleComplete}
              onEditHabit={handleOpenEditModal}
              onDeleteRequest={setHabitToDelete}
              onOpenAddModal={handleOpenAddModal}
            />
          )}

          {activeView === 'progress' && (
            <ProgressView
              habits={habits}
              onOpenAddModal={handleOpenAddModal}
            />
          )}
        </div>
      </main>

      <HabitFormModal
        isOpen={isFormModalOpen}
        editingHabit={editingHabit}
        onClose={handleCloseFormModal}
        onSubmit={handleSaveHabit}
      />

      <DeleteConfirmModal
        habit={habitToDelete}
        onCancel={() => setHabitToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

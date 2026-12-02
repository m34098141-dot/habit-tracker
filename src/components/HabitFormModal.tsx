import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  HABIT_CATEGORIES,
  Habit,
  HabitCategory,
  HabitFormValues,
  PREFERRED_TIMES,
  PreferredTime,
} from '../types/habit';

interface HabitFormModalProps {
  isOpen: boolean;
  editingHabit: Habit | null;
  onClose: () => void;
  onSubmit: (values: HabitFormValues) => void;
}

interface FormErrors {
  name?: string;
  description?: string;
  dailyTarget?: string;
}

const INITIAL_VALUES: HabitFormValues = {
  name: '',
  category: 'Study',
  description: '',
  dailyTarget: '',
  preferredTime: 'Morning',
};

export default function HabitFormModal({
  isOpen,
  editingHabit,
  onClose,
  onSubmit,
}: HabitFormModalProps) {
  const [values, setValues] = useState<HabitFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (isOpen) {
      if (editingHabit) {
        setValues({
          name: editingHabit.name,
          category: editingHabit.category,
          description: editingHabit.description,
          dailyTarget: editingHabit.dailyTarget,
          preferredTime: editingHabit.preferredTime,
        });
      } else {
        setValues(INITIAL_VALUES);
      }
      setErrors({});
    }
  }, [isOpen, editingHabit]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.name.trim();
    const trimmedTarget = values.dailyTarget.trim();
    const trimmedDesc = values.description.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter a habit name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Habit name must be at least 2 characters.';
    } else if (trimmedName.length > 60) {
      nextErrors.name = 'Habit name must be 60 characters or fewer.';
    }

    if (!trimmedTarget) {
      nextErrors.dailyTarget = 'Please specify a daily target (e.g., 30 mins or 10 pages).';
    } else if (trimmedTarget.length > 40) {
      nextErrors.dailyTarget = 'Daily target must be 40 characters or fewer.';
    }

    if (!trimmedDesc) {
      nextErrors.description = 'Please enter a short description of your habit.';
    } else if (trimmedDesc.length > 200) {
      nextErrors.description = 'Description must be 200 characters or fewer.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: values.name.trim(),
      category: values.category,
      description: values.description.trim(),
      dailyTarget: values.dailyTarget.trim(),
      preferredTime: values.preferredTime,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B2E]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="habit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white rounded-3xl border border-[#EAE4F7] shadow-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#F1ECFA] flex items-center justify-between gap-4">
          <div>
            <h2 id="habit-modal-title" className="font-display text-xl font-bold text-[#1E1B2E]">
              {editingHabit ? 'Edit Habit' : 'Add New Habit'}
            </h2>
            <p className="mt-0.5 text-xs text-[#6B6380]">
              {editingHabit
                ? 'Update your habit details and daily goal.'
                : 'Define a clear daily habit to stay consistent.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="min-w-[40px] min-h-[40px] rounded-xl text-[#6B6380] hover:text-[#1E1B2E] hover:bg-[#F3EEFF] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <div>
            <label htmlFor="habit-name" className="block text-sm font-medium text-[#1E1B2E] mb-1.5">
              Habit Name
            </label>
            <input
              id="habit-name"
              type="text"
              value={values.name}
              onChange={(e) => {
                setValues({ ...values, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="e.g., Review lecture notes"
              autoFocus
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#1E1B2E] placeholder:text-[#9D94B8] focus:outline-none focus:ring-2 transition-colors ${
                errors.name
                  ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                  : 'border-[#DDD3F5] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20'
              }`}
            />
            {errors.name && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="habit-category" className="block text-sm font-medium text-[#1E1B2E] mb-1.5">
                Category
              </label>
              <select
                id="habit-category"
                value={values.category}
                onChange={(e) =>
                  setValues({ ...values, category: e.target.value as HabitCategory })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#DDD3F5] bg-white text-sm text-[#1E1B2E] focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20"
              >
                {HABIT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="habit-target" className="block text-sm font-medium text-[#1E1B2E] mb-1.5">
                Daily Target
              </label>
              <input
                id="habit-target"
                type="text"
                value={values.dailyTarget}
                onChange={(e) => {
                  setValues({ ...values, dailyTarget: e.target.value });
                  if (errors.dailyTarget) setErrors({ ...errors, dailyTarget: undefined });
                }}
                placeholder="e.g., 30 minutes, 2 liters"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#1E1B2E] placeholder:text-[#9D94B8] focus:outline-none focus:ring-2 transition-colors ${
                  errors.dailyTarget
                    ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                    : 'border-[#DDD3F5] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20'
                }`}
              />
              {errors.dailyTarget && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                  {errors.dailyTarget}
                </p>
              )}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[#1E1B2E] mb-1.5">
              Preferred Time
            </span>
            <div className="grid grid-cols-3 gap-2 p-1 bg-[#F5F1FC] rounded-xl">
              {PREFERRED_TIMES.map((time: PreferredTime) => {
                const selected = values.preferredTime === time;
                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setValues({ ...values, preferredTime: time })}
                    className={`min-h-[40px] py-2 px-3 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      selected
                        ? 'bg-white text-[#5B21B6] shadow-xs'
                        : 'text-[#5B5470] hover:text-[#1E1B2E]'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="habit-description" className="text-sm font-medium text-[#1E1B2E]">
                Description
              </label>
              <span className="text-xs text-[#6B6380] tabular-nums">
                {values.description.length}/200
              </span>
            </div>
            <textarea
              id="habit-description"
              rows={3}
              value={values.description}
              onChange={(e) => {
                setValues({ ...values, description: e.target.value });
                if (errors.description) setErrors({ ...errors, description: undefined });
              }}
              placeholder="Write a brief note about why this habit matters or how you will complete it..."
              className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#1E1B2E] placeholder:text-[#9D94B8] focus:outline-none focus:ring-2 transition-colors resize-none ${
                errors.description
                  ? 'border-[#DC2626] focus:ring-[#DC2626]/20'
                  : 'border-[#DDD3F5] focus:border-[#7C3AED] focus:ring-[#7C3AED]/20'
              }`}
            />
            {errors.description && (
              <p role="alert" className="mt-1.5 text-xs font-medium text-[#DC2626]">
                {errors.description}
              </p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 rounded-xl border border-[#DDD3F5] bg-white hover:bg-[#FAF8FF] text-sm font-semibold text-[#5B5470] transition-colors cursor-pointer whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              {editingHabit ? 'Update Habit' : 'Save Habit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

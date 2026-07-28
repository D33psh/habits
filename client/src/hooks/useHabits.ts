import { useState, useEffect, useCallback } from 'react';

export interface HabitRecord {
  date: string; // YYYY-MM-DD
  completed: boolean;
  note?: string;
}

export interface Habit {
  id: string;
  name: string;
  purpose: string;
  frequency: number; // times per week (1-7)
  createdAt: string; // ISO date
  records: HabitRecord[];
  color?: string; // optional color for UI
}

const STORAGE_KEY = 'habitadapt_habits';

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setHabits(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse habits from localStorage', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever habits change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    }
  }, [habits, isLoaded]);

  const addHabit = useCallback((habit: Omit<Habit, 'id' | 'records'>) => {
    const newHabit: Habit = {
      ...habit,
      id: Date.now().toString(),
      records: [],
    };
    setHabits((prev) => [...prev, newHabit]);
    return newHabit;
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const updateHabit = useCallback((id: string, updates: Partial<Habit>) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...updates } : h))
    );
  }, []);

  const toggleHabitDay = useCallback(
    (habitId: string, date: string, completed: boolean) => {
      setHabits((prev) =>
        prev.map((habit) => {
          if (habit.id !== habitId) return habit;

          const recordIndex = habit.records.findIndex((r) => r.date === date);
          if (recordIndex >= 0) {
            // Update existing record
            const newRecords = [...habit.records];
            newRecords[recordIndex] = { ...newRecords[recordIndex], completed };
            return { ...habit, records: newRecords };
          } else {
            // Add new record
            return {
              ...habit,
              records: [...habit.records, { date, completed }],
            };
          }
        })
      );
    },
    []
  );

  const getHabitStats = useCallback((habitId: string, days: number = 7) => {
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return null;

    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - days + 1);

    let completed = 0;
    let total = 0;

    for (let i = 0; i < days; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];

      const record = habit.records.find((r) => r.date === dateStr);
      if (record?.completed) {
        completed++;
      }
      total++;
    }

    const percentage = Math.round((completed / total) * 100);
    const expectedPerWeek = habit.frequency;
    const expectedInPeriod = Math.ceil((expectedPerWeek / 7) * days);

    return {
      completed,
      total,
      percentage,
      expectedInPeriod,
      isUnderperforming: completed < expectedInPeriod * 0.5,
      isOverperforming: completed > expectedInPeriod * 1.2,
    };
  }, [habits]);

  const getAdaptationSuggestion = useCallback(
    (habitId: string) => {
      const stats30 = getHabitStats(habitId, 30);
      const stats7 = getHabitStats(habitId, 7);

      if (!stats30 || !stats7) return null;

      if (stats30.percentage < 50) {
        return {
          type: 'reduce' as const,
          message: `Você completou ${stats30.percentage}% nos últimos 30 dias. Que tal reduzir a frequência para ${Math.max(1, Math.ceil(stats30.completed / 4))}x por semana?`,
          suggestedFrequency: Math.max(1, Math.ceil(stats30.completed / 4)),
        };
      }

      if (stats30.percentage > 80 && stats7.percentage > 85) {
        return {
          type: 'increase' as const,
          message: `Parabéns! Você está mantendo ${stats30.percentage}% de consistência. Que tal aumentar para ${Math.min(7, stats30.completed + 1)}x por semana?`,
          suggestedFrequency: Math.min(7, Math.ceil(stats30.completed / 4) + 1),
        };
      }

      return {
        type: 'maintain' as const,
        message: `Você está indo bem! ${stats30.percentage}% de consistência. Continue assim.`,
        suggestedFrequency: null,
      };
    },
    [getHabitStats]
  );

  return {
    habits,
    isLoaded,
    addHabit,
    deleteHabit,
    updateHabit,
    toggleHabitDay,
    getHabitStats,
    getAdaptationSuggestion,
  };
}

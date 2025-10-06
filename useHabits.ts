import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Habit, HabitProgress } from '../types';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [progress, setProgress] = useState<Record<string, HabitProgress[]>>({});
  const [loading, setLoading] = useState(true);

  const fetchHabits = async () => {
    const { data, error } = await supabase
      .from('habits')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching habits:', error);
      return;
    }

    setHabits(data || []);
  };

  const fetchProgress = async () => {
    const { data, error } = await supabase
      .from('habit_progress')
      .select('*');

    if (error) {
      console.error('Error fetching progress:', error);
      return;
    }

    const progressByHabit: Record<string, HabitProgress[]> = {};
    data?.forEach((p) => {
      if (!progressByHabit[p.habit_id]) {
        progressByHabit[p.habit_id] = [];
      }
      progressByHabit[p.habit_id].push(p);
    });

    setProgress(progressByHabit);
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchHabits(), fetchProgress()]);
      setLoading(false);
    };

    loadData();
  }, []);

  const addHabit = async (title: string, color: string) => {
    const { data, error } = await supabase
      .from('habits')
      .insert([{ title, color }])
      .select()
      .single();

    if (error) {
      console.error('Error adding habit:', error);
      throw error;
    }

    setHabits([data, ...habits]);
    return data;
  };

  const updateHabit = async (id: string, title: string, color: string) => {
    const { error } = await supabase
      .from('habits')
      .update({ title, color, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Error updating habit:', error);
      throw error;
    }

    setHabits(habits.map(h => h.id === id ? { ...h, title, color } : h));
  };

  const deleteHabit = async (id: string) => {
    const { error } = await supabase
      .from('habits')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting habit:', error);
      throw error;
    }

    setHabits(habits.filter(h => h.id !== id));
    const newProgress = { ...progress };
    delete newProgress[id];
    setProgress(newProgress);
  };

  const toggleProgress = async (habitId: string, date: string) => {
    const existing = progress[habitId]?.find(p => p.date === date);

    if (existing) {
      const { error } = await supabase
        .from('habit_progress')
        .delete()
        .eq('id', existing.id);

      if (error) {
        console.error('Error deleting progress:', error);
        throw error;
      }

      setProgress({
        ...progress,
        [habitId]: progress[habitId].filter(p => p.id !== existing.id)
      });
    } else {
      const { data, error } = await supabase
        .from('habit_progress')
        .insert([{ habit_id: habitId, date, completed: true }])
        .select()
        .single();

      if (error) {
        console.error('Error adding progress:', error);
        throw error;
      }

      setProgress({
        ...progress,
        [habitId]: [...(progress[habitId] || []), data]
      });
    }
  };

  const resetAllHabits = async () => {
    const { error: progressError } = await supabase
      .from('habit_progress')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');

    if (progressError) {
      console.error('Error resetting progress:', progressError);
      throw progressError;
    }

    const { error: habitsError } = await supabase
      .from('habits')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000');

    if (habitsError) {
      console.error('Error deleting habits:', habitsError);
      throw habitsError;
    }

    setHabits([]);
    setProgress({});
  };

  return {
    habits,
    progress,
    loading,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleProgress,
    resetAllHabits,
  };
};

export interface Habit {
  id: string;
  title: string;
  color: string;
  created_at: string;
  updated_at: string;
}

export interface HabitProgress {
  id: string;
  habit_id: string;
  date: string;
  completed: boolean;
  created_at: string;
}

export interface DayCell {
  date: string;
  completed: boolean;
}

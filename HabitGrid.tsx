import { HabitProgress } from '../types';

interface HabitGridProps {
  dates: string[];
  progress: HabitProgress[];
  color: string;
  onToggle?: (date: string) => void;
  compact?: boolean;
}

export const HabitGrid = ({ dates, progress, color, onToggle, compact = false }: HabitGridProps) => {
  const completedDates = new Set(progress.map(p => p.date));

  return (
    <div className={`habit-grid ${compact ? 'compact' : ''}`}>
      {dates.map((date) => {
        const isCompleted = completedDates.has(date);
        return (
          <div
            key={date}
            className={`grid-cell ${isCompleted ? 'completed' : ''}`}
            style={{
              backgroundColor: isCompleted ? color : undefined,
            }}
            onClick={() => onToggle?.(date)}
          />
        );
      })}
    </div>
  );
};

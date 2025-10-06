import { useNavigate } from 'react-router-dom';
import { Habit, HabitProgress } from '../types';
import { HabitGrid } from './HabitGrid';
import { getLast35Days, calculateStreak } from '../lib/dateUtils';

interface HabitCardProps {
  habit: Habit;
  progress: HabitProgress[];
  onToggle: (date: string) => void;
}

export const HabitCard = ({ habit, progress, onToggle }: HabitCardProps) => {
  const navigate = useNavigate();
  const dates = getLast35Days();
  const streak = calculateStreak(progress.map(p => p.date));

  return (
    <div className="habit-card" onClick={() => navigate(`/habit/${habit.id}`)}>
      <div className="habit-card-header">
        <h3 className="habit-title">{habit.title}</h3>
      </div>
      <div onClick={(e) => e.stopPropagation()}>
        <HabitGrid
          dates={dates}
          progress={progress}
          color={habit.color}
          onToggle={onToggle}
          compact
        />
      </div>
      <div className="habit-stats">
        <span className="streak">
          {streak > 0 ? `${streak} day streak` : 'No streak yet'}
        </span>
      </div>
    </div>
  );
};

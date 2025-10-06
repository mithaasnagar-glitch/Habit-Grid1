import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useHabits } from '../hooks/useHabits';
import { HabitGrid } from '../components/HabitGrid';
import { ColorPicker } from '../components/ColorPicker';
import { getLast30Days, getToday, calculateStreak } from '../lib/dateUtils';

export const HabitDetailScreen = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { habits, progress, toggleProgress, deleteHabit, updateHabit } = useHabits();

  const habit = habits.find((h) => h.id === id);
  const habitProgress = progress[id!] || [];

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(habit?.title || '');
  const [editColor, setEditColor] = useState(habit?.color || '#4ade80');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  if (!habit) {
    return (
      <div className="loading-screen">
        <p>Habit not found</p>
      </div>
    );
  }

  const dates = getLast30Days();
  const today = getToday();
  const streak = calculateStreak(habitProgress.map((p) => p.date));
  const totalCompleted = habitProgress.length;

  const handleMarkToday = async () => {
    await toggleProgress(habit.id, today);
    const isCompleted = habitProgress.some((p) => p.date === today);
    setToastMessage(isCompleted ? 'Unmarked today' : 'Marked today as done!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return;
    await updateHabit(habit.id, editTitle.trim(), editColor);
    setIsEditing(false);
    setToastMessage('Habit updated!');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleDelete = async () => {
    await deleteHabit(habit.id);
    setToastMessage('Habit deleted');
    setShowToast(true);
    setTimeout(() => {
      navigate('/home');
    }, 800);
  };

  const isTodayCompleted = habitProgress.some((p) => p.date === today);

  return (
    <div className="habit-detail-screen">
      <header className="screen-header">
        <button
          className="back-button"
          onClick={() => navigate('/home')}
          aria-label="Back"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <h1>{isEditing ? 'Edit Habit' : habit.title}</h1>
        {!isEditing && (
          <button
            className="icon-button"
            onClick={() => setIsEditing(true)}
            aria-label="Edit"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        )}
        {isEditing && <div style={{ width: '24px' }} />}
      </header>

      {isEditing ? (
        <div className="edit-form">
          <div className="form-group">
            <label htmlFor="edit-title">Habit Name</label>
            <input
              id="edit-title"
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              maxLength={50}
            />
          </div>

          <div className="form-group">
            <label>Grid Color</label>
            <ColorPicker selectedColor={editColor} onColorSelect={setEditColor} />
          </div>

          <div className="button-group">
            <button
              className="button-secondary"
              onClick={() => {
                setIsEditing(false);
                setEditTitle(habit.title);
                setEditColor(habit.color);
              }}
            >
              Cancel
            </button>
            <button
              className="button-primary"
              onClick={handleSaveEdit}
              disabled={!editTitle.trim()}
            >
              Save
            </button>
          </div>

          <button
            className="button-danger"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete Habit
          </button>
        </div>
      ) : (
        <>
          <div className="habit-stats-large">
            <div className="stat-card">
              <div className="stat-value">{streak}</div>
              <div className="stat-label">Day Streak</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{totalCompleted}</div>
              <div className="stat-label">Total Days</div>
            </div>
          </div>

          <div className="grid-section">
            <h2>Last 30 Days</h2>
            <HabitGrid
              dates={dates}
              progress={habitProgress}
              color={habit.color}
              onToggle={(date) => toggleProgress(habit.id, date)}
            />
          </div>

          <button
            className={`button-large ${isTodayCompleted ? 'completed' : ''}`}
            onClick={handleMarkToday}
          >
            {isTodayCompleted ? 'Unmark Today' : 'Mark Today as Done'}
          </button>
        </>
      )}

      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Delete Habit?</h2>
            <p>This will delete "{habit.title}" and all its progress. This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="button-secondary" onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </button>
              <button className="button-danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="toast">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

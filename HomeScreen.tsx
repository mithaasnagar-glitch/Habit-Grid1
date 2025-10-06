import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabits } from '../hooks/useHabits';
import { HabitCard } from '../components/HabitCard';
import { useDarkMode } from '../hooks/useDarkMode';

export const HomeScreen = () => {
  const navigate = useNavigate();
  const { habits, progress, loading, toggleProgress, resetAllHabits } = useHabits();
  const { darkMode, setDarkMode } = useDarkMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleReset = async () => {
    await resetAllHabits();
    setShowResetConfirm(false);
    setMenuOpen(false);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="home-screen">
      <header className="home-header">
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <h1>My Habits</h1>
        <div style={{ width: '24px' }} />
      </header>

      {menuOpen && (
        <div className="menu-overlay" onClick={() => setMenuOpen(false)}>
          <div className="menu-panel" onClick={(e) => e.stopPropagation()}>
            <button
              className="menu-item"
              onClick={() => {
                setDarkMode(!darkMode);
                setMenuOpen(false);
              }}
            >
              <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            </button>
            <button
              className="menu-item danger"
              onClick={() => setShowResetConfirm(true)}
            >
              <span>Reset All Habits</span>
            </button>
            <button
              className="menu-item"
              onClick={() => {
                window.open('https://github.com', '_blank');
                setMenuOpen(false);
              }}
            >
              <span>About / Feedback</span>
            </button>
          </div>
        </div>
      )}

      {showResetConfirm && (
        <div className="modal-overlay" onClick={() => setShowResetConfirm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Reset All Habits?</h2>
            <p>This will delete all habits and their progress. This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="button-secondary" onClick={() => setShowResetConfirm(false)}>
                Cancel
              </button>
              <button className="button-danger" onClick={handleReset}>
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="habits-container">
        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits yet. Start building consistency!</p>
            <p className="empty-hint">Tap the + button to create your first habit</p>
          </div>
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              progress={progress[habit.id] || []}
              onToggle={(date) => toggleProgress(habit.id, date)}
            />
          ))
        )}
      </div>

      <button
        className="fab"
        onClick={() => navigate('/add')}
        aria-label="Add habit"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  );
};

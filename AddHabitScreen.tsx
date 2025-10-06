import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHabits } from '../hooks/useHabits';
import { ColorPicker } from '../components/ColorPicker';

export const AddHabitScreen = () => {
  const navigate = useNavigate();
  const { addHabit } = useHabits();
  const [title, setTitle] = useState('');
  const [color, setColor] = useState('#4ade80');
  const [saving, setSaving] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    setSaving(true);
    try {
      await addHabit(title.trim(), color);
      setShowToast(true);
      setTimeout(() => {
        navigate('/home');
      }, 800);
    } catch (error) {
      console.error('Error adding habit:', error);
      setSaving(false);
    }
  };

  return (
    <div className="add-habit-screen">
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
        <h1>Add Habit</h1>
        <div style={{ width: '24px' }} />
      </header>

      <form className="habit-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="habit-title">Habit Name</label>
          <input
            id="habit-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Morning Exercise"
            maxLength={50}
            autoFocus
          />
        </div>

        <div className="form-group">
          <label>Grid Color</label>
          <ColorPicker selectedColor={color} onColorSelect={setColor} />
        </div>

        <button
          type="submit"
          className="button-primary"
          disabled={!title.trim() || saving}
        >
          {saving ? 'Saving...' : 'Save Habit'}
        </button>
      </form>

      {showToast && (
        <div className="toast">
          Habit added successfully!
        </div>
      )}
    </div>
  );
};

interface ColorPickerProps {
  selectedColor: string;
  onColorSelect: (color: string) => void;
}

const COLORS = [
  '#4ade80',
  '#60a5fa',
  '#f59e0b',
  '#ef4444',
  '#a78bfa',
  '#ec4899',
  '#14b8a6',
  '#f97316',
];

export const ColorPicker = ({ selectedColor, onColorSelect }: ColorPickerProps) => {
  return (
    <div className="color-picker">
      {COLORS.map((color) => (
        <button
          key={color}
          className={`color-option ${selectedColor === color ? 'selected' : ''}`}
          style={{ backgroundColor: color }}
          onClick={() => onColorSelect(color)}
          type="button"
        />
      ))}
    </div>
  );
};

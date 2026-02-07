import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaTimes } from 'react-icons/fa';
import './ColorPicker.css';

const ColorPicker = ({ onClose }) => {
  const { accentColor, setAccentColor } = useTheme();
  const [hexInput, setHexInput] = useState(accentColor);

  const presetColors = [
    '#6366f1', // Indigo
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#ef4444', // Red
    '#f97316', // Orange
    '#eab308', // Yellow
    '#22c55e', // Green
    '#14b8a6', // Teal
    '#06b6d4', // Cyan
    '#3b82f6', // Blue
  ];

  const handleHexChange = (e) => {
    const value = e.target.value;
    setHexInput(value);

    // Validate hex color
    if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
      setAccentColor(value);
    }
  };

  const handleColorInputChange = (e) => {
    const value = e.target.value;
    setHexInput(value);
    setAccentColor(value);
  };

  return (
    <div className="color-picker-overlay" onClick={onClose}>
      <div className="color-picker" onClick={e => e.stopPropagation()}>
        <div className="color-picker-header">
          <h3>Choose Accent Color</h3>
          <button className="close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <div className="color-picker-content">
          <div className="color-input-wrapper">
            <input
              type="color"
              value={accentColor}
              onChange={handleColorInputChange}
              className="color-input-native"
            />
            <div className="color-preview" style={{ background: accentColor }} />
          </div>

          <div className="hex-input-wrapper">
            <label htmlFor="hex-input">Hex Code</label>
            <input
              id="hex-input"
              type="text"
              value={hexInput}
              onChange={handleHexChange}
              placeholder="#6366f1"
              className="hex-input"
            />
          </div>

          <div className="preset-colors">
            <label>Presets</label>
            <div className="preset-grid">
              {presetColors.map(color => (
                <button
                  key={color}
                  className={`preset-color ${accentColor === color ? 'active' : ''}`}
                  style={{ background: color }}
                  onClick={() => {
                    setAccentColor(color);
                    setHexInput(color);
                  }}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;

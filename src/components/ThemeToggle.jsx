import React from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ theme, toggleTheme }) {
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <div className="theme-toggle-icon">
        {isDark ? <Sun size={19} /> : <Moon size={19} />}
      </div>
      <style>{`
        .theme-toggle-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
          color: var(--text-primary);
          border: 1px solid var(--border-color);
          transition: all var(--transition-normal);
        }
        .theme-toggle-btn:hover {
          color: var(--accent-primary);
          border-color: var(--border-hover);
          background: var(--bg-card-hover);
          transform: rotate(15deg);
        }
        .theme-toggle-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </button>
  );
}

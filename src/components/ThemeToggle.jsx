import React, { useState, useEffect } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';
import './ThemeToggle.css';

const ThemeToggle = ({ position = 'top-right' }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('appTheme') || 'light';
    const isDark = savedTheme === 'dark';
    setIsDarkMode(isDark);
    applyTheme(isDark);
  }, []);

  // Apply theme to document
  const applyTheme = (isDark) => {
    if (isDark) {
      document.body.classList.add('dark-mode');
      document.documentElement.style.setProperty('--bg-primary', '#1a1a1a');
      document.documentElement.style.setProperty('--bg-secondary', '#2d2d2d');
      document.documentElement.style.setProperty('--text-primary', '#ffffff');
      document.documentElement.style.setProperty('--text-secondary', '#b0b0b0');
      document.documentElement.style.setProperty('--border-color', '#404040');
    } else {
      document.body.classList.remove('dark-mode');
      document.documentElement.style.setProperty('--bg-primary', '#ffffff');
      document.documentElement.style.setProperty('--bg-secondary', '#f8f9fa');
      document.documentElement.style.setProperty('--text-primary', '#333333');
      document.documentElement.style.setProperty('--text-secondary', '#666666');
      document.documentElement.style.setProperty('--border-color', '#e0e0e0');
    }
  };

  // Handle theme toggle
  const handleThemeToggle = () => {
    const newIsDark = !isDarkMode;
    setIsDarkMode(newIsDark);
    applyTheme(newIsDark);
    localStorage.setItem('appTheme', newIsDark ? 'dark' : 'light');
  };

  const positionClasses = {
    'top-right': 'theme-toggle-top-right',
    'top-left': 'theme-toggle-top-left',
    'bottom-right': 'theme-toggle-bottom-right',
    'bottom-left': 'theme-toggle-bottom-left',
    'inline': 'theme-toggle-inline'
  };

  return (
    <button
      className={`theme-toggle-btn ${positionClasses[position] || 'theme-toggle-top-right'}`}
      onClick={handleThemeToggle}
      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label="Toggle Theme"
    >
      <div className="theme-toggle-icon">
        {isDarkMode ? (
          <>
            <FaSun className="sun-icon" />
            <span className="theme-label">Light</span>
          </>
        ) : (
          <>
            <FaMoon className="moon-icon" />
            <span className="theme-label">Dark</span>
          </>
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;

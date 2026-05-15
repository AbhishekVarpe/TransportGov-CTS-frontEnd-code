import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { 
  FaCog, 
  FaMoon, 
  FaSun, 
  FaUser,
  FaSave,
  FaTimes
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import './UserSettings.css';

const UserSettings = () => {
  const { user } = useSelector((state) => state.auth);
  const [darkMode, setDarkMode] = useState(false);
  const [saving, setSaving] = useState(false);

  // Load theme from localStorage on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('appTheme') || 'light';
    setDarkMode(savedTheme === 'dark');
    applyTheme(savedTheme);
  }, []);

  // Apply theme to document
  const applyTheme = (theme) => {
    if (theme === 'dark') {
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
    const newTheme = darkMode ? 'light' : 'dark';
    setDarkMode(!darkMode);
    applyTheme(newTheme);
    localStorage.setItem('appTheme', newTheme);
    toast.success(`Switched to ${newTheme} mode`);
  };

  // Save settings
  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  // Reset to default settings
  const handleResetSettings = () => {
    setDarkMode(false);
    applyTheme('light');
    localStorage.setItem('appTheme', 'light');
    toast.info('Settings reset to default');
  };

  return (
    <div className="user-settings-container">
      <div className="settings-header">
        <FaCog className="settings-icon" />
        <h2>Settings</h2>
        <p>Manage your preferences</p>
      </div>

      <div className="settings-content">
        {/* Theme Settings */}
        <div className="settings-section">
          <div className="section-header">
            <div className="header-icon">
              {darkMode ? <FaMoon /> : <FaSun />}
            </div>
            <div className="header-text">
              <h3>Theme & Appearance</h3>
              <p>Customize how the application looks</p>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label>Dark Mode</label>
              <span className="setting-description">
                {darkMode ? 'Enabled - Easier on the eyes' : 'Disabled - Standard light theme'}
              </span>
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                id="darkModeToggle"
                checked={darkMode}
                onChange={handleThemeToggle}
                className="toggle-input"
              />
              <label htmlFor="darkModeToggle" className="toggle-label">
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Account Info */}
        <div className="settings-section">
          <div className="section-header">
            <div className="header-icon">
              <FaUser />
            </div>
            <div className="header-text">
              <h3>Account Information</h3>
              <p>Your account details</p>
            </div>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <label>Phone</label>
              <p>{user?.phone || 'N/A'}</p>
            </div>
            <div className="info-item">
              <label>Role</label>
              <p>{user?.role || 'N/A'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="settings-actions">
        <button
          className="save-btn"
          onClick={handleSaveSettings}
          disabled={saving}
        >
          <FaSave /> {saving ? 'Saving...' : 'Save Changes'}
        </button>
        <button
          className="reset-btn"
          onClick={handleResetSettings}
          disabled={saving}
        >
          <FaTimes /> Reset to Default
        </button>
      </div>
    </div>
  );
};

export default UserSettings;

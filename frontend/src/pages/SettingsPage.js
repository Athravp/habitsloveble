import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { Settings as SettingsIcon, Volume2, VolumeX } from 'lucide-react';
import './SettingsPage.css';

const SettingsPage = () => {
  const [soundEnabled, setSoundEnabled] = useState(
    localStorage.getItem('soundEnabled') !== 'false'
  );

  const toggleSound = () => {
    const newValue = !soundEnabled;
    setSoundEnabled(newValue);
    localStorage.setItem('soundEnabled', String(newValue));
  };

  return (
    <div className="settings-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="settings-page-title">
            <SettingsIcon size={42} /> Settings
          </h1>
          <p className="page-subtitle">Customize your experience</p>
        </div>

        <div className="settings-section glass-card">
          <h3>Audio Settings</h3>
          <div className="setting-item">
            <div className="setting-info">
              <div className="setting-icon">
                {soundEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
              </div>
              <div>
                <h4>Sound Effects</h4>
                <p>Enable or disable sound effects</p>
              </div>
            </div>
            <button 
              onClick={toggleSound}
              className={`toggle-btn ${soundEnabled ? 'active' : ''}`}
              data-testid="toggle-sound-btn"
            >
              {soundEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className="settings-section glass-card">
          <h3>About Questify</h3>
          <div className="about-content">
            <p><strong>Version:</strong> 1.0.0</p>
            <p><strong>Built with:</strong> React + FastAPI + OpenAI</p>
            <p><strong>Description:</strong> A gamified productivity app that helps you level up your life, one quest at a time.</p>
            <p className="credits">Made with ❤️ by Emergent Labs</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
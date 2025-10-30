import React, { useState, useContext } from 'react';
import { AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';
import './AvatarPage.css';

const AvatarPage = () => {
  const { user, updateUser } = useContext(AuthContext);
  const [selectedColor, setSelectedColor] = useState(user?.avatar_color || '#87CEEB');

  const avatarColors = [
    '#87CEEB', '#FF6B9D', '#4ECDC4', '#95E1D3',
    '#FFA07A', '#C8A2C8', '#FFD700', '#F8B195',
    '#E0BBE4', '#FFDAC1', '#B5EAD7', '#C7CEEA'
  ];

  const saveAvatar = () => {
    updateUser({ avatar_color: selectedColor });
    toast.success('Avatar updated successfully!');
  };

  if (!user) return null;

  return (
    <div className="avatar-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="avatar-page-title">Customize Avatar</h1>
          <p className="page-subtitle">Make your character unique</p>
        </div>

        <div className="avatar-customization glass-card">
          <div className="avatar-preview-section">
            <h3>Preview</h3>
            <div 
              className="avatar-preview floating"
              style={{ background: selectedColor }}
              data-testid="avatar-preview"
            >
              <span className="avatar-letter">{user.username[0].toUpperCase()}</span>
            </div>
            <p className="username-display">{user.username}</p>
          </div>

          <div className="avatar-options-section">
            <h3>Choose Color</h3>
            <div className="color-grid">
              {avatarColors.map((color) => (
                <div
                  key={color}
                  className={`color-option ${selectedColor === color ? 'selected' : ''}`}
                  style={{ background: color }}
                  onClick={() => setSelectedColor(color)}
                  data-testid={`color-option-${color}`}
                />
              ))}
            </div>

            <button 
              onClick={saveAvatar}
              className="btn-primary save-avatar-btn"
              data-testid="save-avatar-btn"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvatarPage;
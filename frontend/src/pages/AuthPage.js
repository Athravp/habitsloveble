import React, { useState, useContext } from 'react';
import axios from 'axios';
import { API, AuthContext } from '@/App';
import { toast } from 'sonner';
import './AuthPage.css';

const AuthPage = () => {
  const { login } = useContext(AuthContext);
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [avatarColor, setAvatarColor] = useState('#87CEEB');
  const [loading, setLoading] = useState(false);

  const avatarColors = [
    '#87CEEB', '#FF6B9D', '#4ECDC4', '#95E1D3', 
    '#FFA07A', '#C8A2C8', '#FFD700', '#F8B195'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin 
        ? { username, password }
        : { username, password, avatar_color: avatarColor };
      
      const response = await axios.post(`${API}${endpoint}`, payload);
      login(response.data.access_token, response.data.user);
      toast.success(`Welcome ${isLogin ? 'back' : 'to Questify'}!`);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
      </div>
      
      <div className="auth-container glass-card">
        <div className="auth-header">
          <h1 className="auth-title" data-testid="auth-title">Questify</h1>
          <p className="auth-subtitle">Level up your life, one quest at a time</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form" data-testid="auth-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="form-input"
              data-testid="username-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="form-input"
              data-testid="password-input"
            />
          </div>

          {!isLogin && (
            <div className="form-group">
              <label>Choose Your Avatar Color</label>
              <div className="avatar-colors">
                {avatarColors.map((color) => (
                  <div
                    key={color}
                    className={`avatar-color-option ${avatarColor === color ? 'selected' : ''}`}
                    style={{ background: color }}
                    onClick={() => setAvatarColor(color)}
                    data-testid={`avatar-color-${color}`}
                  />
                ))}
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="btn-primary auth-submit-btn"
            disabled={loading}
            data-testid="auth-submit-btn"
          >
            {loading ? 'Loading...' : (isLogin ? 'Login' : 'Create Account')}
          </button>
        </form>

        <div className="auth-toggle">
          <p>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={() => setIsLogin(!isLogin)} 
              className="toggle-link"
              data-testid="toggle-auth-mode"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
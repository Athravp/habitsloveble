import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import './Dashboard.css';
import { Trophy, Target, Flame, Coins } from 'lucide-react';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [xpPercentage, setXpPercentage] = useState(0);

  useEffect(() => {
    if (user) {
      const xpForNextLevel = user.level * 100;
      const percentage = (user.xp / xpForNextLevel) * 100;
      setXpPercentage(Math.min(percentage, 100));
    }
  }, [user]);

  if (!user) return null;

  const stats = [
    { icon: Trophy, label: 'Level', value: user.level, color: '#FFD700' },
    { icon: Target, label: 'XP', value: user.xp, color: '#87CEEB' },
    { icon: Coins, label: 'Coins', value: user.coins, color: '#FFA07A' },
    { icon: Flame, label: 'Streak', value: '7 days', color: '#FF6B9D' },
  ];

  return (
    <div className="dashboard-page">
      <Navbar />
      <div className="dashboard-content">
        <div className="dashboard-hero glass-card" data-testid="dashboard-hero">
          <div className="hero-avatar floating" data-testid="hero-avatar">
            <div 
              className="avatar-circle" 
              style={{ background: user.avatar_color }}
            >
              <span className="avatar-letter">{user.username[0].toUpperCase()}</span>
            </div>
          </div>
          
          <div className="hero-info">
            <h1 className="hero-welcome" data-testid="hero-welcome">Welcome back, {user.username}!</h1>
            <p className="hero-subtitle">Ready to conquer your quests today?</p>
            
            <div className="xp-section">
              <div className="xp-header">
                <span>Level {user.level}</span>
                <span>{user.xp} / {user.level * 100} XP</span>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar" 
                  style={{ width: `${xpPercentage}%` }}
                  data-testid="xp-progress-bar"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="stat-card glass-card" data-testid={`stat-card-${stat.label.toLowerCase()}`}>
                <div className="stat-icon" style={{ background: stat.color }}>
                  <Icon size={24} color="white" />
                </div>
                <div className="stat-info">
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-value">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="quick-actions">
          <h2 className="section-title">Quick Actions</h2>
          <div className="actions-grid">
            <a href="/habits" className="action-card glass-card" data-testid="quick-action-habits">
              <div className="action-icon">🎯</div>
              <h3>Habits</h3>
              <p>Build lasting routines</p>
            </a>
            <a href="/todos" className="action-card glass-card" data-testid="quick-action-todos">
              <div className="action-icon">✅</div>
              <h3>To-Dos</h3>
              <p>Complete your tasks</p>
            </a>
            <a href="/dailies" className="action-card glass-card" data-testid="quick-action-dailies">
              <div className="action-icon">🔥</div>
              <h3>Dailies</h3>
              <p>Keep your streak alive</p>
            </a>
            <a href="/rewards" className="action-card glass-card" data-testid="quick-action-rewards">
              <div className="action-icon">🎁</div>
              <h3>Rewards</h3>
              <p>Treat yourself</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React, { useContext } from 'react';
import { AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import { BarChart3, TrendingUp, Target, Award } from 'lucide-react';
import './StatsPage.css';

const StatsPage = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  const stats = [
    { label: 'Total XP Earned', value: user.xp, icon: TrendingUp, color: '#87CEEB' },
    { label: 'Current Level', value: user.level, icon: Award, color: '#FFD700' },
    { label: 'Coins Earned', value: user.coins, icon: Target, color: '#FFA07A' },
    { label: 'Tasks Completed', value: '42', icon: BarChart3, color: '#4ECDC4' },
  ];

  const progressData = [
    { category: 'Habits', completed: 85, total: 100, color: '#87CEEB' },
    { category: 'To-Dos', completed: 68, total: 80, color: '#4ECDC4' },
    { category: 'Dailies', completed: 21, total: 30, color: '#FF6B9D' },
  ];

  return (
    <div className="stats-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="stats-page-title">Your Statistics</h1>
          <p className="page-subtitle">Track your progress and achievements</p>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="stat-box glass-card" data-testid={`stat-box-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className="stat-icon-container" style={{ background: stat.color }}>
                  <Icon size={32} color="white" />
                </div>
                <div className="stat-details">
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-value">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="progress-section">
          <h2 className="section-title">Category Progress</h2>
          {progressData.map((item, index) => {
            const percentage = (item.completed / item.total) * 100;
            return (
              <div key={index} className="progress-item glass-card">
                <div className="progress-header">
                  <h3>{item.category}</h3>
                  <span>{item.completed} / {item.total}</span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar"
                    style={{ 
                      width: `${percentage}%`,
                      background: item.color 
                    }}
                  ></div>
                </div>
                <p className="progress-percentage">{Math.round(percentage)}% Complete</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
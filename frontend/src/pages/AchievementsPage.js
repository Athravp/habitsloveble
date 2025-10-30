import React, { useContext } from 'react';
import { AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import { Award, Lock } from 'lucide-react';
import './AchievementsPage.css';

const AchievementsPage = () => {
  const { user } = useContext(AuthContext);

  if (!user) return null;

  const achievements = [
    { id: 1, name: 'First Step', description: 'Complete your first task', icon: '🎖️', unlocked: true, xpRequired: 0 },
    { id: 2, name: 'Getting Started', description: 'Reach Level 5', icon: '⭐', unlocked: user.level >= 5, xpRequired: 500 },
    { id: 3, name: 'Rising Star', description: 'Reach Level 10', icon: '🌟', unlocked: user.level >= 10, xpRequired: 1000 },
    { id: 4, name: 'Habit Master', description: 'Complete 50 habits', icon: '🎯', unlocked: false, xpRequired: 1500 },
    { id: 5, name: 'Task Warrior', description: 'Complete 100 tasks', icon: '⚔️', unlocked: false, xpRequired: 2000 },
    { id: 6, name: 'Streak Legend', description: 'Maintain a 30-day streak', icon: '🔥', unlocked: false, xpRequired: 3000 },
    { id: 7, name: 'Elite Performer', description: 'Reach Level 25', icon: '🏆', unlocked: user.level >= 25, xpRequired: 5000 },
    { id: 8, name: 'Productivity God', description: 'Reach Level 50', icon: '👑', unlocked: user.level >= 50, xpRequired: 10000 },
  ];

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;

  return (
    <div className="achievements-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="achievements-page-title">
            <Award size={42} /> Achievements
          </h1>
          <p className="page-subtitle">Unlock badges by hitting milestones</p>
        </div>

        <div className="achievements-progress glass-card">
          <h3>Your Progress</h3>
          <div className="progress-stats">
            <span>{unlockedCount} / {totalCount} unlocked</span>
            <span>{Math.round((unlockedCount / totalCount) * 100)}%</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar"
              style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id}
              className={`achievement-card glass-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              data-testid={`achievement-card-${achievement.id}`}
            >
              <div className="achievement-icon">
                {achievement.unlocked ? achievement.icon : <Lock size={40} />}
              </div>
              <h3 className="achievement-name">{achievement.name}</h3>
              <p className="achievement-description">{achievement.description}</p>
              {!achievement.unlocked && (
                <p className="achievement-requirement">
                  Requires {achievement.xpRequired} XP
                </p>
              )}
              {achievement.unlocked && (
                <div className="unlocked-badge">Unlocked!</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AchievementsPage;
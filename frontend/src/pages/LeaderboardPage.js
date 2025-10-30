import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '@/App';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';
import { Trophy, Medal } from 'lucide-react';
import './LeaderboardPage.css';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`${API}/leaderboard`);
      setLeaderboard(response.data);
    } catch (error) {
      toast.error('Failed to load leaderboard');
    } finally {
      setLoading(false);
    }
  };

  const getMedalIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
  };

  if (loading) return <div className="loading-screen"><div className="loading-spinner"></div></div>;

  return (
    <div className="leaderboard-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="leaderboard-page-title">
            <Trophy size={42} /> Leaderboard
          </h1>
          <p className="page-subtitle">Top performers this month</p>
        </div>

        <div className="leaderboard-list">
          {leaderboard.map((entry) => (
            <div 
              key={entry.rank} 
              className={`leaderboard-card glass-card rank-${entry.rank}`}
              data-testid={`leaderboard-card-${entry.rank}`}
            >
              <div className="rank-badge">{getMedalIcon(entry.rank)}</div>
              <div 
                className="user-avatar" 
                style={{ background: entry.avatar }}
              >
                {entry.name[0].toUpperCase()}
              </div>
              <div className="user-info">
                <h3 className="user-name">{entry.name}</h3>
                <p className="user-level">Level {entry.level}</p>
              </div>
              <div className="user-xp">{entry.xp.toLocaleString()} XP</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
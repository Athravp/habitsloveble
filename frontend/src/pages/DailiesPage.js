import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { API, AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';
import { Flame } from 'lucide-react';
import './DailiesPage.css';

const DailiesPage = () => {
  const { token, updateUser, user } = useContext(AuthContext);
  const [dailies, setDailies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDailies();
  }, []);

  const fetchDailies = async () => {
    try {
      const response = await axios.get(`${API}/dailies`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDailies(response.data);
    } catch (error) {
      toast.error('Failed to load dailies');
    } finally {
      setLoading(false);
    }
  };

  const completeDaily = async (daily) => {
    const updatedDailies = dailies.map(d => 
      d.id === daily.id ? { ...d, completed_today: !d.completed_today, streak: d.completed_today ? d.streak : d.streak + 1 } : d
    );
    setDailies(updatedDailies);
    
    if (!daily.completed_today) {
      const xpGained = daily.xp;
      const newXP = user.xp + xpGained;
      const newCoins = user.coins + 5;
      
      updateUser({ xp: newXP, coins: newCoins });
      
      showXPAnimation(xpGained);
      toast.success(`Daily completed! Streak: ${daily.streak + 1} 🔥`);
    }
  };

  const showXPAnimation = (xp) => {
    const element = document.createElement('div');
    element.className = 'xp-gain-animation';
    element.textContent = `+${xp} XP`;
    element.style.left = '50%';
    element.style.top = '50%';
    document.body.appendChild(element);
    setTimeout(() => element.remove(), 1500);
  };

  if (loading) return <div className="loading-screen"><div className="loading-spinner"></div></div>;

  return (
    <div className="dailies-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="dailies-page-title">Daily Quests</h1>
          <p className="page-subtitle">Keep your streak alive</p>
        </div>

        <div className="dailies-list">
          {dailies.map((daily) => (
            <div 
              key={daily.id} 
              className={`daily-card glass-card ${daily.completed_today ? 'completed' : ''}`}
              data-testid={`daily-card-${daily.id}`}
            >
              <div className="daily-main">
                <input
                  type="checkbox"
                  checked={daily.completed_today}
                  onChange={() => completeDaily(daily)}
                  className="daily-checkbox"
                  data-testid={`daily-checkbox-${daily.id}`}
                />
                <div className="daily-info">
                  <h3 className="daily-name">{daily.name}</h3>
                  <span className="daily-xp">+{daily.xp} XP</span>
                </div>
              </div>
              <div className="daily-streak">
                <Flame size={20} color="#FF6B9D" />
                <span>{daily.streak} day streak</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DailiesPage;
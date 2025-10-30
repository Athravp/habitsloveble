import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { API, AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';
import './RewardsPage.css';

const RewardsPage = () => {
  const { token, updateUser, user } = useContext(AuthContext);
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    try {
      const response = await axios.get(`${API}/rewards`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRewards(response.data);
    } catch (error) {
      toast.error('Failed to load rewards');
    } finally {
      setLoading(false);
    }
  };

  const claimReward = (reward) => {
    if (user.coins < reward.cost) {
      toast.error('Not enough coins!');
      return;
    }
    
    const newCoins = user.coins - reward.cost;
    updateUser({ coins: newCoins });
    toast.success(`${reward.name} claimed! Enjoy your reward! 🎉`);
  };

  if (loading) return <div className="loading-screen"><div className="loading-spinner"></div></div>;

  return (
    <div className="rewards-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="rewards-page-title">Rewards Shop</h1>
          <p className="page-subtitle">Treat yourself with earned coins</p>
        </div>

        <div className="coins-display glass-card">
          <div className="coins-icon">🪙</div>
          <div className="coins-info">
            <p className="coins-label">Your Balance</p>
            <p className="coins-amount" data-testid="user-coins">{user.coins} Coins</p>
          </div>
        </div>

        <div className="rewards-grid">
          {rewards.map((reward) => {
            const canAfford = user.coins >= reward.cost;
            return (
              <div 
                key={reward.id} 
                className={`reward-card glass-card ${!canAfford ? 'locked' : ''}`}
                data-testid={`reward-card-${reward.id}`}
              >
                <div className="reward-icon">{reward.icon}</div>
                <h3 className="reward-name">{reward.name}</h3>
                <div className="reward-cost">{reward.cost} coins</div>
                <button 
                  onClick={() => claimReward(reward)}
                  className="btn-primary reward-claim-btn"
                  disabled={!canAfford}
                  data-testid={`claim-reward-${reward.id}-btn`}
                >
                  {canAfford ? 'Claim Reward' : 'Locked'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RewardsPage;
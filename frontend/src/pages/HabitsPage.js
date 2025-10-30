import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { API, AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';
import { Plus, Sparkles } from 'lucide-react';
import './HabitsPage.css';

const HabitsPage = () => {
  const { token, updateUser, user } = useContext(AuthContext);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const response = await axios.get(`${API}/habits`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHabits(response.data);
    } catch (error) {
      toast.error('Failed to load habits');
    } finally {
      setLoading(false);
    }
  };

  const completeHabit = async (habit) => {
    const xpGained = habit.xp;
    const newXP = user.xp + xpGained;
    const newCoins = user.coins + 10;
    
    updateUser({ xp: newXP, coins: newCoins });
    
    // Show XP animation
    showXPAnimation(xpGained);
    toast.success(`+${xpGained} XP and +10 coins earned!`);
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

  const getAISuggestions = async () => {
    setLoadingAI(true);
    try {
      const response = await axios.post(
        `${API}/ai/suggestion`,
        { context: 'building productive habits', type: 'task' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAiSuggestion(response.data.suggestion);
    } catch (error) {
      toast.error('Failed to get AI suggestions');
    } finally {
      setLoadingAI(false);
    }
  };

  if (loading) return <div className="loading-screen"><div className="loading-spinner"></div></div>;

  return (
    <div className="habits-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="habits-page-title">Habits</h1>
          <p className="page-subtitle">Build lasting routines and earn XP</p>
        </div>

        <div className="ai-suggestions-section glass-card">
          <button 
            onClick={getAISuggestions} 
            className="btn-secondary ai-btn"
            disabled={loadingAI}
            data-testid="get-ai-suggestions-btn"
          >
            <Sparkles size={20} />
            {loadingAI ? 'Getting Suggestions...' : 'Get AI Habit Suggestions'}
          </button>
          {aiSuggestion && (
            <div className="ai-suggestion-result" data-testid="ai-suggestion-result">
              <p>{aiSuggestion}</p>
            </div>
          )}
        </div>

        <div className="habits-grid">
          {habits.map((habit) => (
            <div key={habit.id} className="habit-card glass-card" data-testid={`habit-card-${habit.id}`}>
              <div className="habit-icon">{habit.icon}</div>
              <div className="habit-info">
                <h3 className="habit-name">{habit.name}</h3>
                <p className="habit-category">{habit.category}</p>
              </div>
              <div className="habit-xp">+{habit.xp} XP</div>
              <button 
                onClick={() => completeHabit(habit)} 
                className="btn-primary habit-complete-btn"
                data-testid={`complete-habit-${habit.id}-btn`}
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HabitsPage;
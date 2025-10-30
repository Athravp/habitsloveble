import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { API, AuthContext } from '@/App';
import Navbar from '@/components/Navbar';
import { toast } from 'sonner';
import './TodosPage.css';

const TodosPage = () => {
  const { token, updateUser, user } = useContext(AuthContext);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${API}/todos`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos(response.data);
    } catch (error) {
      toast.error('Failed to load todos');
    } finally {
      setLoading(false);
    }
  };

  const completeTodo = async (todo) => {
    const updatedTodos = todos.map(t => 
      t.id === todo.id ? { ...t, done: !t.done } : t
    );
    setTodos(updatedTodos);
    
    if (!todo.done) {
      const xpGained = todo.xp;
      const newXP = user.xp + xpGained;
      const newCoins = user.coins + 15;
      
      updateUser({ xp: newXP, coins: newCoins });
      
      showXPAnimation(xpGained);
      toast.success(`Task completed! +${xpGained} XP and +15 coins`);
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

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#FF6B9D';
      case 'medium': return '#FFA07A';
      case 'low': return '#87CEEB';
      default: return '#666';
    }
  };

  if (loading) return <div className="loading-screen"><div className="loading-spinner"></div></div>;

  const completedCount = todos.filter(t => t.done).length;
  const totalCount = todos.length;
  const completionPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="todos-page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title" data-testid="todos-page-title">To-Dos</h1>
          <p className="page-subtitle">Complete tasks and level up</p>
        </div>

        <div className="progress-section glass-card">
          <h3>Overall Progress</h3>
          <div className="progress-stats">
            <span>{completedCount} / {totalCount} completed</span>
            <span>{Math.round(completionPercentage)}%</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar" 
              style={{ width: `${completionPercentage}%` }}
              data-testid="todos-progress-bar"
            ></div>
          </div>
        </div>

        <div className="todos-list">
          {todos.map((todo) => (
            <div 
              key={todo.id} 
              className={`todo-card glass-card ${todo.done ? 'completed' : ''}`}
              data-testid={`todo-card-${todo.id}`}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => completeTodo(todo)}
                className="todo-checkbox"
                data-testid={`todo-checkbox-${todo.id}`}
              />
              <div className="todo-info">
                <h3 className="todo-name">{todo.name}</h3>
                <div className="todo-meta">
                  <span 
                    className="todo-priority"
                    style={{ color: getPriorityColor(todo.priority) }}
                  >
                    {todo.priority} priority
                  </span>
                  <span className="todo-xp">+{todo.xp} XP</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodosPage;
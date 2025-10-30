import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import '@/App.css';
import AuthPage from '@/pages/AuthPage';
import Dashboard from '@/pages/Dashboard';
import HabitsPage from '@/pages/HabitsPage';
import TodosPage from '@/pages/TodosPage';
import DailiesPage from '@/pages/DailiesPage';
import RewardsPage from '@/pages/RewardsPage';
import LeaderboardPage from '@/pages/LeaderboardPage';
import StatsPage from '@/pages/StatsPage';
import AvatarPage from '@/pages/AvatarPage';
import AchievementsPage from '@/pages/AchievementsPage';
import SettingsPage from '@/pages/SettingsPage';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const AuthContext = React.createContext();

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          const response = await axios.get(`${API}/auth/me`, {
            headers: { Authorization: `Bearer ${storedToken}` }
          });
          setUser(response.data);
          setToken(storedToken);
        } catch (error) {
          localStorage.removeItem('token');
          setToken(null);
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const login = (token, userData) => {
    localStorage.setItem('token', token);
    setToken(token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const updateUser = (updates) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, updateUser }}>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={!token ? <AuthPage /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/auth" />} />
            <Route path="/habits" element={token ? <HabitsPage /> : <Navigate to="/auth" />} />
            <Route path="/todos" element={token ? <TodosPage /> : <Navigate to="/auth" />} />
            <Route path="/dailies" element={token ? <DailiesPage /> : <Navigate to="/auth" />} />
            <Route path="/rewards" element={token ? <RewardsPage /> : <Navigate to="/auth" />} />
            <Route path="/leaderboard" element={token ? <LeaderboardPage /> : <Navigate to="/auth" />} />
            <Route path="/stats" element={token ? <StatsPage /> : <Navigate to="/auth" />} />
            <Route path="/avatar" element={token ? <AvatarPage /> : <Navigate to="/auth" />} />
            <Route path="/achievements" element={token ? <AchievementsPage /> : <Navigate to="/auth" />} />
            <Route path="/settings" element={token ? <SettingsPage /> : <Navigate to="/auth" />} />
            <Route path="/" element={<Navigate to={token ? "/dashboard" : "/auth"} />} />
          </Routes>
        </BrowserRouter>
      </div>
    </AuthContext.Provider>
  );
}

export default App;
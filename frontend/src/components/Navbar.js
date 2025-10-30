import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '@/App';
import { 
  Home, Target, CheckSquare, Calendar, Gift, 
  Trophy, BarChart3, User, Award, Settings, LogOut 
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { logout, user } = useContext(AuthContext);
  const location = useLocation();

  const navLinks = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/habits', icon: Target, label: 'Habits' },
    { path: '/todos', icon: CheckSquare, label: 'To-Dos' },
    { path: '/dailies', icon: Calendar, label: 'Dailies' },
    { path: '/rewards', icon: Gift, label: 'Rewards' },
    { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
    { path: '/stats', icon: BarChart3, label: 'Stats' },
    { path: '/avatar', icon: User, label: 'Avatar' },
    { path: '/achievements', icon: Award, label: 'Achievements' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="navbar glass-card" data-testid="navbar">
      <div className="navbar-brand">
        <h2 className="navbar-logo">Questify</h2>
      </div>
      
      <div className="navbar-links">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${isActive ? 'active' : ''}`}
              data-testid={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>

      <button 
        onClick={logout} 
        className="logout-btn"
        data-testid="logout-btn"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </nav>
  );
};

export default Navbar;
# Questify - Gamified Productivity App 🎯

A beautiful, modern gamified productivity application that helps you level up your life, one quest at a time. Built with React, FastAPI, and powered by OpenAI GPT-4o for AI-driven task suggestions.

## ✨ Features

### Core Features
- **🎮 Gamification System**: Earn XP, level up, and collect coins by completing tasks
- **🎯 Habits**: Build lasting routines with daily habits
- **✅ To-Dos**: Manage your tasks with priority levels
- **📅 Dailies**: Keep streaks alive with recurring daily quests
- **🎁 Rewards Shop**: Spend earned coins on rewards
- **🏆 Leaderboard**: Compete with top performers
- **📊 Statistics**: Track your progress with visual analytics
- **👤 Avatar Customization**: Personalize your character
- **🏅 Achievements**: Unlock badges by hitting milestones

### AI-Powered Features
- **🤖 Smart Task Suggestions**: Get AI-powered habit recommendations
- **💬 Motivational Messages**: Receive encouragement from AI assistant

## 🎨 Design

- **Light Pastel Theme**: Beautiful sky blue, lilac, soft gold, and pearl white colors
- **3D Glassmorphism**: Depth shadows, transparent cards, and reflections
- **Smooth Animations**: Floating XP gains, hover effects, and page transitions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern Typography**: Uses Poppins and Nunito fonts

## 🛠️ Tech Stack

### Frontend
- React 19
- React Router for navigation
- Axios for API calls
- Lucide React for icons
- Sonner for toast notifications
- Tailwind CSS for styling

### Backend
- FastAPI
- JWT Authentication
- OpenAI GPT-4o via Emergent LLM Key
- Pydantic for data validation
- Mock data (no database required)
- Passlib + Bcrypt for password hashing

### AI Integration
- Emergent Integrations library for OpenAI GPT-4o
- AI-powered task suggestions
- Motivational message generation

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- Yarn package manager

### Installation & Running

The application is already set up and running on Emergent's preview environment.

**Backend**: http://localhost:8001
**Frontend**: https://xp-productivity.preview.emergentagent.com

To restart services:
```bash
sudo supervisorctl restart backend frontend
```

## 📁 Project Structure

```
/app/
├── backend/
│   ├── server.py           # FastAPI application
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Backend environment variables
│
├── frontend/
│   ├── src/
│   │   ├── pages/         # All page components
│   │   ├── components/    # Reusable components
│   │   ├── App.js
│   │   └── App.css
│   ├── package.json
│   └── .env
│
└── README.md
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Features
- `GET /api/habits` - Get all habits
- `GET /api/todos` - Get all to-dos
- `GET /api/dailies` - Get all daily tasks
- `GET /api/rewards` - Get all rewards
- `GET /api/leaderboard` - Get leaderboard rankings
- `POST /api/ai/suggestion` - Get AI-powered suggestions

## 🎮 Gamification Mechanics

- **XP System**: Earn XP by completing tasks
- **Leveling**: Level up every 100 XP (level * 100)
- **Coins**: Earn coins for completing tasks
- **Streaks**: Maintain daily streaks for dailies
- **Rewards**: Spend coins on rewards
- **Achievements**: Unlock badges at XP milestones

## 🤖 AI Features

- Task suggestions powered by OpenAI GPT-4o
- Motivational messages
- Uses Emergent LLM Key (universal key)

## 📝 Usage

1. **Register**: Create an account with username, password, and avatar color
2. **Dashboard**: View your stats, XP progress, and quick actions
3. **Habits**: Complete habits to earn XP and coins
4. **To-Dos**: Check off tasks with priority levels
5. **Dailies**: Maintain streaks by completing daily tasks
6. **Rewards**: Spend coins on rewards
7. **Leaderboard**: See how you rank against others
8. **Avatar**: Customize your character color
9. **Achievements**: Unlock badges by reaching milestones

---

**Made with ❤️ by Emergent Labs**

*Level up your life, one quest at a time!* 🎯✨

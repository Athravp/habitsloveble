from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import os
import logging
from pathlib import Path
from datetime import datetime, timezone, timedelta
import jwt
from passlib.context import CryptContext
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET')
JWT_ALGORITHM = os.environ.get('JWT_ALGORITHM', 'HS256')
JWT_EXPIRATION = int(os.environ.get('JWT_EXPIRATION_MINUTES', 43200))

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Mock user database (in-memory)
mock_users = {}

# Mock data stores
mock_habits = [
    {"id": "1", "name": "Morning Meditation", "xp": 15, "category": "health", "icon": "🧘"},
    {"id": "2", "name": "Read for 30 mins", "xp": 20, "category": "learning", "icon": "📚"},
    {"id": "3", "name": "Exercise", "xp": 25, "category": "health", "icon": "💪"},
    {"id": "4", "name": "Practice Coding", "xp": 30, "category": "learning", "icon": "💻"},
]

mock_todos = [
    {"id": "1", "name": "Complete project documentation", "xp": 50, "done": False, "priority": "high"},
    {"id": "2", "name": "Review pull requests", "xp": 30, "done": False, "priority": "medium"},
    {"id": "3", "name": "Update portfolio website", "xp": 40, "done": False, "priority": "low"},
]

mock_dailies = [
    {"id": "1", "name": "Drink 8 glasses of water", "xp": 10, "streak": 7, "completed_today": False},
    {"id": "2", "name": "Write in journal", "xp": 15, "streak": 3, "completed_today": False},
    {"id": "3", "name": "Plan tomorrow's tasks", "xp": 10, "streak": 5, "completed_today": False},
]

mock_rewards = [
    {"id": "1", "name": "30 min Gaming Break", "cost": 50, "icon": "🎮"},
    {"id": "2", "name": "Favorite Snack", "cost": 30, "icon": "🍪"},
    {"id": "3", "name": "Movie Night", "cost": 100, "icon": "🎬"},
    {"id": "4", "name": "Buy a Book", "cost": 150, "icon": "📖"},
]

mock_leaderboard = [
    {"rank": 1, "name": "Alex Champion", "xp": 2850, "level": 28, "avatar": "#FF6B9D"},
    {"rank": 2, "name": "Sarah Quest", "xp": 2650, "level": 26, "avatar": "#4ECDC4"},
    {"rank": 3, "name": "Mike Victory", "xp": 2400, "level": 24, "avatar": "#95E1D3"},
    {"rank": 4, "name": "Emma Hero", "xp": 2100, "level": 21, "avatar": "#FFA07A"},
    {"rank": 5, "name": "John Warrior", "xp": 1850, "level": 18, "avatar": "#87CEEB"},
]

# Pydantic Models
class RegisterRequest(BaseModel):
    username: str
    password: str
    avatar_color: str = "#87CEEB"

class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

class UserProfile(BaseModel):
    username: str
    level: int
    xp: int
    coins: int
    avatar_color: str

class Habit(BaseModel):
    id: str
    name: str
    xp: int
    category: str
    icon: str

class Todo(BaseModel):
    id: str
    name: str
    xp: int
    done: bool
    priority: str

class Daily(BaseModel):
    id: str
    name: str
    xp: int
    streak: int
    completed_today: bool

class Reward(BaseModel):
    id: str
    name: str
    cost: int
    icon: str

class LeaderboardEntry(BaseModel):
    rank: int
    name: str
    xp: int
    level: int
    avatar: str

class AISuggestionRequest(BaseModel):
    context: str
    type: str  # "task" or "motivation"

# Helper Functions
def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=JWT_EXPIRATION)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)
    return encoded_jwt

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

# Auth Routes
@api_router.post("/auth/register", response_model=TokenResponse)
async def register(request: RegisterRequest):
    if request.username in mock_users:
        raise HTTPException(status_code=400, detail="Username already exists")
    
    hashed_password = pwd_context.hash(request.password)
    user_data = {
        "username": request.username,
        "password": hashed_password,
        "level": 1,
        "xp": 0,
        "coins": 100,
        "avatar_color": request.avatar_color
    }
    mock_users[request.username] = user_data
    
    token = create_access_token({"sub": request.username})
    return TokenResponse(
        access_token=token,
        user={
            "username": user_data["username"],
            "level": user_data["level"],
            "xp": user_data["xp"],
            "coins": user_data["coins"],
            "avatar_color": user_data["avatar_color"]
        }
    )

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    user = mock_users.get(request.username)
    if not user or not pwd_context.verify(request.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_access_token({"sub": request.username})
    return TokenResponse(
        access_token=token,
        user={
            "username": user["username"],
            "level": user["level"],
            "xp": user["xp"],
            "coins": user["coins"],
            "avatar_color": user["avatar_color"]
        }
    )

@api_router.get("/auth/me", response_model=UserProfile)
async def get_current_user(payload: dict = Depends(verify_token)):
    username = payload.get("sub")
    user = mock_users.get(username)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return UserProfile(
        username=user["username"],
        level=user["level"],
        xp=user["xp"],
        coins=user["coins"],
        avatar_color=user["avatar_color"]
    )

# Habits Routes
@api_router.get("/habits", response_model=List[Habit])
async def get_habits(payload: dict = Depends(verify_token)):
    return mock_habits

# Todos Routes
@api_router.get("/todos", response_model=List[Todo])
async def get_todos(payload: dict = Depends(verify_token)):
    return mock_todos

# Dailies Routes
@api_router.get("/dailies", response_model=List[Daily])
async def get_dailies(payload: dict = Depends(verify_token)):
    return mock_dailies

# Rewards Routes
@api_router.get("/rewards", response_model=List[Reward])
async def get_rewards(payload: dict = Depends(verify_token)):
    return mock_rewards

# Leaderboard Routes
@api_router.get("/leaderboard", response_model=List[LeaderboardEntry])
async def get_leaderboard():
    return mock_leaderboard

# AI Suggestions Route
@api_router.post("/ai/suggestion")
async def get_ai_suggestion(request: AISuggestionRequest, payload: dict = Depends(verify_token)):
    try:
        api_key = os.environ.get('EMERGENT_LLM_KEY')
        chat = LlmChat(
            api_key=api_key,
            session_id=f"questify_{payload.get('sub')}",
            system_message="You are a helpful productivity assistant for Questify, a gamified productivity app. Provide encouraging, brief, and actionable suggestions."
        ).with_model("openai", "gpt-4o")
        
        if request.type == "task":
            prompt = f"Based on this context: {request.context}. Suggest 3 short, specific tasks (1 line each) that would help them be productive today."
        else:  # motivation
            prompt = f"Provide a short, encouraging motivational message (2-3 sentences) for someone working on: {request.context}"
        
        user_message = UserMessage(text=prompt)
        response = await chat.send_message(user_message)
        
        return {"suggestion": response, "type": request.type}
    except Exception as e:
        logging.error(f"AI suggestion error: {e}")
        return {"suggestion": "Keep up the great work! Every small step counts.", "type": request.type}

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)
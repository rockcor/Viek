"""
User routes - User profiles, progress, and gamification
"""
from fastapi import APIRouter, HTTPException
from typing import List, Optional, Dict
from pydantic import BaseModel
from datetime import datetime, timedelta

router = APIRouter()


class UserStats(BaseModel):
    topics_learned: int
    challenges_completed: int
    arena_wins: int
    ai_battles_won: int
    total_xp: int


class EquippedKnowledge(BaseModel):
    slot: str
    name: str
    icon: str
    level: int
    max_level: int
    color: str
    bonus: str


class Achievement(BaseModel):
    id: str
    name: str
    description: str
    icon: str
    earned: bool
    earned_date: Optional[str] = None
    rare: bool = False


class UserProfile(BaseModel):
    id: str
    username: str
    title: str
    level: int
    xp: int
    xp_to_next_level: int
    points: int
    streak: int
    join_date: str
    stats: UserStats
    equipped_knowledge: List[EquippedKnowledge]
    achievements: List[Achievement]


# Mock user database
USERS_DB = {
    "user_1": UserProfile(
        id="user_1",
        username="KnowledgeSeeker",
        title="Algorithm Apprentice",
        level=12,
        xp=4850,
        xp_to_next_level=6000,
        points=2340,
        streak=15,
        join_date="2025-11-15",
        stats=UserStats(
            topics_learned=8,
            challenges_completed=47,
            arena_wins=23,
            ai_battles_won=3,
            total_xp=12450
        ),
        equipped_knowledge=[
            EquippedKnowledge(
                slot="head",
                name="Algorithmic Thinking",
                icon="Brain",
                level=3,
                max_level=5,
                color="from-purple-500 to-indigo-500",
                bonus="+15% problem decomposition"
            ),
            EquippedKnowledge(
                slot="body",
                name="Data Structure Mastery",
                icon="GitBranch",
                level=2,
                max_level=5,
                color="from-cyan-500 to-blue-500",
                bonus="Access to advanced challenges"
            ),
            EquippedKnowledge(
                slot="hands",
                name="BST Operations",
                icon="Code2",
                level=4,
                max_level=5,
                color="from-green-500 to-emerald-500",
                bonus="Can challenge AI on BST"
            ),
            EquippedKnowledge(
                slot="weapon",
                name="Sorting Algorithms",
                icon="TrendingUp",
                level=2,
                max_level=5,
                color="from-orange-500 to-red-500",
                bonus="+20% XP on sorting topics"
            ),
            EquippedKnowledge(
                slot="accessory",
                name="Math Foundations",
                icon="Target",
                level=1,
                max_level=5,
                color="from-pink-500 to-rose-500",
                bonus="Unlock math-heavy topics"
            )
        ],
        achievements=[
            Achievement(id="first_topic", name="First Steps", description="Complete your first topic", icon="BookOpen", earned=True, earned_date="2025-11-16"),
            Achievement(id="streak_7", name="Week Warrior", description="7-day learning streak", icon="Flame", earned=True, earned_date="2025-11-22"),
            Achievement(id="streak_30", name="Monthly Master", description="30-day learning streak", icon="Calendar", earned=False),
            Achievement(id="arena_10", name="Arena Fighter", description="Win 10 arena matches", icon="Sword", earned=True, earned_date="2025-12-05"),
            Achievement(id="beat_ai", name="AI Challenger", description="Beat AI in a challenge", icon="Cpu", earned=True, earned_date="2026-01-10"),
            Achievement(id="perfect_score", name="Perfectionist", description="Perfect score on a challenge", icon="Star", earned=True, earned_date="2025-12-01"),
            Achievement(id="contributor", name="Community Voice", description="Write 5 reviews", icon="Users", earned=False),
            Achievement(id="pioneer", name="Knowledge Pioneer", description="Propose accepted question", icon="Crown", earned=False, rare=True)
        ]
    )
}


# XP levels table
LEVEL_XP = {
    1: 0,
    2: 100,
    3: 250,
    4: 500,
    5: 800,
    6: 1200,
    7: 1700,
    8: 2300,
    9: 3000,
    10: 3800,
    11: 4700,
    12: 5700,
    13: 6800,
    14: 8000,
    15: 9500,
    20: 15000,
    25: 25000,
    30: 40000,
    50: 100000,
    100: 500000
}


def calculate_level(total_xp: int) -> tuple:
    """Calculate level and XP to next level from total XP"""
    current_level = 1
    
    for level, required_xp in sorted(LEVEL_XP.items()):
        if total_xp >= required_xp:
            current_level = level
        else:
            break
    
    # Find next level XP
    next_level = current_level + 1
    next_level_xp = LEVEL_XP.get(next_level, LEVEL_XP[current_level] + 1000)
    current_level_xp = LEVEL_XP.get(current_level, 0)
    
    xp_in_level = total_xp - current_level_xp
    xp_needed = next_level_xp - current_level_xp
    
    return current_level, xp_in_level, xp_needed


@router.get("/profile/{user_id}")
async def get_user_profile(user_id: str):
    """Get user profile by ID"""
    if user_id not in USERS_DB:
        raise HTTPException(status_code=404, detail="User not found")
    
    return USERS_DB[user_id]


@router.get("/profile/{user_id}/stats")
async def get_user_stats(user_id: str):
    """Get user statistics"""
    if user_id not in USERS_DB:
        raise HTTPException(status_code=404, detail="User not found")
    
    return USERS_DB[user_id].stats


@router.post("/profile/{user_id}/xp")
async def add_xp(user_id: str, xp_amount: int, source: str = "unknown"):
    """Add XP to user account"""
    if user_id not in USERS_DB:
        raise HTTPException(status_code=404, detail="User not found")
    
    user = USERS_DB[user_id]
    old_level = user.level
    
    # Add XP
    user.stats.total_xp += xp_amount
    user.xp += xp_amount
    
    # Check for level up
    new_level, xp_in_level, xp_needed = calculate_level(user.stats.total_xp)
    
    level_up = new_level > old_level
    
    user.level = new_level
    user.xp = xp_in_level
    user.xp_to_next_level = xp_needed
    
    return {
        "success": True,
        "xp_earned": xp_amount,
        "source": source,
        "total_xp": user.stats.total_xp,
        "level": user.level,
        "level_up": level_up,
        "xp_to_next": user.xp_to_next_level - user.xp
    }


@router.post("/profile/{user_id}/achievement")
async def unlock_achievement(user_id: str, achievement_id: str):
    """Unlock an achievement for user"""
    if user_id not in USERS_DB:
        raise HTTPException(status_code=404, detail="User not found")
    
    user = USERS_DB[user_id]
    
    for achievement in user.achievements:
        if achievement.id == achievement_id:
            if achievement.earned:
                return {"success": False, "message": "Achievement already unlocked"}
            
            achievement.earned = True
            achievement.earned_date = datetime.now().strftime("%Y-%m-%d")
            
            # Award bonus XP for rare achievements
            bonus_xp = 500 if achievement.rare else 100
            
            return {
                "success": True,
                "achievement": achievement,
                "bonus_xp": bonus_xp,
                "message": f"Achievement unlocked: {achievement.name}!"
            }
    
    raise HTTPException(status_code=404, detail="Achievement not found")


@router.get("/leaderboard")
async def get_leaderboard(limit: int = 10, category: str = "xp"):
    """Get leaderboard by category"""
    users = list(USERS_DB.values())
    
    if category == "xp":
        users.sort(key=lambda u: u.stats.total_xp, reverse=True)
    elif category == "level":
        users.sort(key=lambda u: u.level, reverse=True)
    elif category == "challenges":
        users.sort(key=lambda u: u.stats.challenges_completed, reverse=True)
    elif category == "arena":
        users.sort(key=lambda u: u.stats.arena_wins, reverse=True)
    elif category == "ai_battles":
        users.sort(key=lambda u: u.stats.ai_battles_won, reverse=True)
    
    leaderboard = [
        {
            "rank": i + 1,
            "username": u.username,
            "level": u.level,
            "value": getattr(u.stats, {
                "xp": "total_xp",
                "challenges": "challenges_completed",
                "arena": "arena_wins",
                "ai_battles": "ai_battles_won"
            }.get(category, "total_xp"))
        }
        for i, u in enumerate(users[:limit])
    ]
    
    return {"category": category, "leaderboard": leaderboard}


@router.get("/equipped/{user_id}")
async def get_equipped_knowledge(user_id: str):
    """Get user's equipped knowledge"""
    if user_id not in USERS_DB:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {"equipped": USERS_DB[user_id].equipped_knowledge}

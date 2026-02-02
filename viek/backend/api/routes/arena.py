"""
Arena routes - Compare and vote on visualization approaches
"""
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional
import random

router = APIRouter()


class VoteRequest(BaseModel):
    domain: str
    topic: str
    winner: str  # "a", "b", or "c"
    loser: str


class ArenaMatch(BaseModel):
    domain: str
    topic: str
    approach_a: str
    approach_b: str


# In-memory storage for demo (replace with DB in production)
votes_db = {}


@router.get("/random-match/{domain}/{topic}")
async def get_random_match(domain: str, topic: str):
    """Get a random pair of approaches to compare"""
    approaches = ["a", "b", "c"]
    selected = random.sample(approaches, 2)
    
    return {
        "domain": domain,
        "topic": topic,
        "approach_a": selected[0],
        "approach_b": selected[1]
    }


@router.post("/vote")
async def submit_vote(vote: VoteRequest):
    """Submit a vote for the arena comparison"""
    key = f"{vote.domain}:{vote.topic}"
    
    if key not in votes_db:
        votes_db[key] = {"a": 0, "b": 0, "c": 0}
    
    votes_db[key][vote.winner] += 1
    
    return {
        "status": "success",
        "message": f"Vote recorded for approach {vote.winner}",
        "current_standings": votes_db[key]
    }


@router.get("/standings/{domain}/{topic}")
async def get_standings(domain: str, topic: str):
    """Get current vote standings for a topic"""
    key = f"{domain}:{topic}"
    
    if key not in votes_db:
        return {
            "domain": domain,
            "topic": topic,
            "standings": {"a": 0, "b": 0, "c": 0},
            "total_votes": 0
        }
    
    standings = votes_db[key]
    total = sum(standings.values())
    
    return {
        "domain": domain,
        "topic": topic,
        "standings": standings,
        "total_votes": total,
        "percentages": {
            k: round(v / total * 100, 1) if total > 0 else 0
            for k, v in standings.items()
        }
    }

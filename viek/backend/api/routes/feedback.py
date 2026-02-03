"""
Feedback routes - Universal module feedback with developer tracking
Saves to JSON file for persistence
"""
from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime
import json
from pathlib import Path

router = APIRouter()

# Feedback storage path
FEEDBACK_FILE = Path(__file__).parent.parent.parent.parent / "data" / "feedback.json"


class FeedbackCreate(BaseModel):
    user: str = "Anonymous"
    rating: int
    comment: str = ""
    feedback_type: str = "user"  # "user" or "developer"
    topic_id: str
    topic_name: str


class Feedback(BaseModel):
    id: int
    user: str
    rating: int
    comment: str
    date: str
    feedback_type: str
    topic_id: str
    topic_name: str
    helpful: int = 0
    implemented: bool = False  # For developer feedback tracking


def load_feedback() -> dict:
    """Load feedback from JSON file"""
    FEEDBACK_FILE.parent.mkdir(parents=True, exist_ok=True)
    
    if FEEDBACK_FILE.exists():
        with open(FEEDBACK_FILE, 'r') as f:
            return json.load(f)
    return {"feedback": [], "last_updated": None}


def save_feedback(data: dict):
    """Save feedback to JSON file"""
    FEEDBACK_FILE.parent.mkdir(parents=True, exist_ok=True)
    data["last_updated"] = datetime.now().isoformat()
    
    with open(FEEDBACK_FILE, 'w') as f:
        json.dump(data, f, indent=2)


@router.get("/topic/{topic_id}")
async def get_topic_feedback(topic_id: str):
    """Get all feedback for a topic"""
    data = load_feedback()
    
    topic_feedback = [f for f in data["feedback"] if f["topic_id"] == topic_id]
    
    # Calculate stats
    if topic_feedback:
        avg_rating = sum(f["rating"] for f in topic_feedback) / len(topic_feedback)
    else:
        avg_rating = 0
    
    return {
        "topic_id": topic_id,
        "reviews": topic_feedback,
        "average_rating": round(avg_rating, 1),
        "total_reviews": len(topic_feedback)
    }


@router.post("/topic/{topic_id}")
async def create_feedback(topic_id: str, feedback: FeedbackCreate):
    """Create new feedback for a topic"""
    if feedback.rating < 1 or feedback.rating > 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")
    
    data = load_feedback()
    
    # Generate new ID
    new_id = max((f["id"] for f in data["feedback"]), default=0) + 1
    
    new_feedback = {
        "id": new_id,
        "user": feedback.user,
        "rating": feedback.rating,
        "comment": feedback.comment,
        "date": datetime.now().strftime("%Y-%m-%d"),
        "feedback_type": feedback.feedback_type,
        "topic_id": topic_id,
        "topic_name": feedback.topic_name,
        "helpful": 0,
        "implemented": False
    }
    
    data["feedback"].insert(0, new_feedback)
    save_feedback(data)
    
    return {
        "success": True,
        "review": new_feedback,
        "message": "Feedback submitted successfully!"
    }


@router.post("/helpful/{feedback_id}")
async def mark_helpful(feedback_id: int):
    """Mark feedback as helpful"""
    data = load_feedback()
    
    for feedback in data["feedback"]:
        if feedback["id"] == feedback_id:
            feedback["helpful"] = feedback.get("helpful", 0) + 1
            save_feedback(data)
            return {"success": True, "helpful_count": feedback["helpful"]}
    
    raise HTTPException(status_code=404, detail="Feedback not found")


@router.get("/developer/pending")
async def get_pending_developer_feedback():
    """Get all developer feedback that needs attention (rating < 5, not implemented)"""
    data = load_feedback()
    
    pending = [
        f for f in data["feedback"] 
        if f["feedback_type"] == "developer" 
        and f["rating"] < 5 
        and not f.get("implemented", False)
    ]
    
    # Group by topic
    by_topic = {}
    for f in pending:
        topic_id = f["topic_id"]
        if topic_id not in by_topic:
            by_topic[topic_id] = {
                "topic_id": topic_id,
                "topic_name": f["topic_name"],
                "feedback": []
            }
        by_topic[topic_id]["feedback"].append(f)
    
    return {
        "total_pending": len(pending),
        "topics_needing_update": list(by_topic.values())
    }


@router.post("/developer/mark-implemented/{feedback_id}")
async def mark_implemented(feedback_id: int):
    """Mark developer feedback as implemented"""
    data = load_feedback()
    
    for feedback in data["feedback"]:
        if feedback["id"] == feedback_id:
            feedback["implemented"] = True
            feedback["implemented_date"] = datetime.now().strftime("%Y-%m-%d")
            save_feedback(data)
            return {"success": True, "message": "Feedback marked as implemented"}
    
    raise HTTPException(status_code=404, detail="Feedback not found")


@router.get("/all")
async def get_all_feedback():
    """Get all feedback (for admin/export purposes)"""
    data = load_feedback()
    return data


@router.get("/stats")
async def get_feedback_stats():
    """Get overall feedback statistics"""
    data = load_feedback()
    
    all_feedback = data["feedback"]
    user_feedback = [f for f in all_feedback if f["feedback_type"] == "user"]
    dev_feedback = [f for f in all_feedback if f["feedback_type"] == "developer"]
    
    # Topics with 5-star developer rating (considered complete)
    complete_topics = set()
    for f in dev_feedback:
        if f["rating"] == 5:
            complete_topics.add(f["topic_id"])
    
    # Pending developer feedback
    pending_dev = [f for f in dev_feedback if f["rating"] < 5 and not f.get("implemented", False)]
    
    return {
        "total_feedback": len(all_feedback),
        "user_feedback_count": len(user_feedback),
        "developer_feedback_count": len(dev_feedback),
        "complete_topics": list(complete_topics),
        "pending_developer_feedback": len(pending_dev),
        "topics_with_feedback": list(set(f["topic_id"] for f in all_feedback))
    }

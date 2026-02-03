"""
Rating routes - Module ratings and reviews
"""
from fastapi import APIRouter, HTTPException
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()


class Review(BaseModel):
    id: int
    user: str
    avatar: str
    rating: int
    comment: str
    date: str
    helpful: int = 0


class ReviewCreate(BaseModel):
    user: str
    rating: int
    comment: Optional[str] = ""


class RatingSummary(BaseModel):
    topic_id: str
    average_rating: float
    total_reviews: int
    rating_distribution: dict


# In-memory storage (would be database in production)
REVIEWS_DB = {
    "binary-search-tree": [
        Review(
            id=1,
            user="AlgoMaster",
            avatar="A",
            rating=5,
            comment="Excellent visualization! The animations really helped me understand how BST operations work step by step.",
            date="2026-01-28",
            helpful=24
        ),
        Review(
            id=2,
            user="CodeLearner",
            avatar="C",
            rating=4,
            comment="Great interactive playground. Would love to see more edge cases covered in the challenges.",
            date="2026-01-25",
            helpful=18
        ),
        Review(
            id=3,
            user="TreeHugger",
            avatar="T",
            rating=5,
            comment="The challenge mode is addictive! Helped me prepare for my coding interviews.",
            date="2026-01-22",
            helpful=31
        )
    ],
    "sorting-algorithms": [
        Review(
            id=1,
            user="SortMaster",
            avatar="S",
            rating=5,
            comment="Love the side-by-side comparison! Makes it so easy to see the differences between algorithms.",
            date="2026-01-30",
            helpful=12
        ),
        Review(
            id=2,
            user="QuickSorter",
            avatar="Q",
            rating=4,
            comment="Great performance metrics in the playground. Would be nice to have even more algorithms.",
            date="2026-01-28",
            helpful=8
        )
    ]
}


def calculate_rating_summary(topic_id: str) -> RatingSummary:
    """Calculate rating summary for a topic"""
    reviews = REVIEWS_DB.get(topic_id, [])
    
    if not reviews:
        return RatingSummary(
            topic_id=topic_id,
            average_rating=0.0,
            total_reviews=0,
            rating_distribution={1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
        )
    
    total = sum(r.rating for r in reviews)
    avg = round(total / len(reviews), 1)
    
    distribution = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
    for review in reviews:
        distribution[review.rating] += 1
    
    return RatingSummary(
        topic_id=topic_id,
        average_rating=avg,
        total_reviews=len(reviews),
        rating_distribution=distribution
    )


@router.get("/topic/{topic_id}")
async def get_topic_reviews(topic_id: str):
    """Get all reviews for a topic"""
    reviews = REVIEWS_DB.get(topic_id, [])
    summary = calculate_rating_summary(topic_id)
    
    return {
        "topic_id": topic_id,
        "summary": summary,
        "reviews": reviews
    }


@router.post("/topic/{topic_id}")
async def create_review(topic_id: str, review: ReviewCreate):
    """Create a new review for a topic"""
    if review.rating < 1 or review.rating > 5:
        raise HTTPException(status_code=400, detail="Rating must be between 1 and 5")
    
    if topic_id not in REVIEWS_DB:
        REVIEWS_DB[topic_id] = []
    
    # Generate new ID
    new_id = max((r.id for r in REVIEWS_DB[topic_id]), default=0) + 1
    
    new_review = Review(
        id=new_id,
        user=review.user,
        avatar=review.user[0].upper(),
        rating=review.rating,
        comment=review.comment or "No comment provided",
        date=datetime.now().strftime("%Y-%m-%d"),
        helpful=0
    )
    
    REVIEWS_DB[topic_id].insert(0, new_review)
    
    return {
        "success": True,
        "review": new_review,
        "xp_earned": 50,  # XP reward for reviewing
        "message": "Review submitted successfully!"
    }


@router.post("/topic/{topic_id}/review/{review_id}/helpful")
async def mark_helpful(topic_id: str, review_id: int):
    """Mark a review as helpful"""
    if topic_id not in REVIEWS_DB:
        raise HTTPException(status_code=404, detail="Topic not found")
    
    for review in REVIEWS_DB[topic_id]:
        if review.id == review_id:
            review.helpful += 1
            return {"success": True, "helpful_count": review.helpful}
    
    raise HTTPException(status_code=404, detail="Review not found")


@router.get("/summary/{topic_id}")
async def get_rating_summary(topic_id: str):
    """Get rating summary for a topic"""
    return calculate_rating_summary(topic_id)


@router.get("/top-rated")
async def get_top_rated_topics(limit: int = 10):
    """Get top rated topics across all domains"""
    summaries = []
    
    for topic_id in REVIEWS_DB.keys():
        summary = calculate_rating_summary(topic_id)
        if summary.total_reviews > 0:
            summaries.append(summary)
    
    # Sort by average rating (with minimum reviews filter)
    summaries.sort(key=lambda x: (x.average_rating, x.total_reviews), reverse=True)
    
    return {"top_rated": summaries[:limit]}

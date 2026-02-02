"""
Knowledge routes - Knowledge graph and topic relationships
"""
from fastapi import APIRouter
from typing import List, Optional
from pydantic import BaseModel

router = APIRouter()


class Topic(BaseModel):
    id: str
    name: str
    domain: str
    description: str
    prerequisites: List[str] = []
    difficulty: str  # "beginner", "intermediate", "advanced"


class KnowledgeGraph(BaseModel):
    nodes: List[Topic]
    edges: List[dict]


# Topic database (expand as topics are added)
KNOWLEDGE_BASE = {
    "dsa": {
        "binary-search-tree": Topic(
            id="binary-search-tree",
            name="Binary Search Trees",
            domain="dsa",
            description="A tree data structure where each node has at most two children, with left child smaller and right child larger than the parent.",
            prerequisites=["arrays", "recursion"],
            difficulty="intermediate"
        ),
        "arrays": Topic(
            id="arrays",
            name="Arrays",
            domain="dsa",
            description="A fundamental data structure that stores elements in contiguous memory locations.",
            prerequisites=[],
            difficulty="beginner"
        ),
        "recursion": Topic(
            id="recursion",
            name="Recursion",
            domain="dsa",
            description="A programming technique where a function calls itself to solve smaller instances of the same problem.",
            prerequisites=[],
            difficulty="beginner"
        )
    }
}


@router.get("/topics/{domain}")
async def get_domain_topics(domain: str):
    """Get all topics for a domain"""
    if domain not in KNOWLEDGE_BASE:
        return {"topics": [], "message": f"Domain '{domain}' not found"}
    
    return {
        "domain": domain,
        "topics": list(KNOWLEDGE_BASE[domain].values())
    }


@router.get("/topic/{domain}/{topic_id}")
async def get_topic(domain: str, topic_id: str):
    """Get details for a specific topic"""
    if domain not in KNOWLEDGE_BASE:
        return {"error": f"Domain '{domain}' not found"}
    
    if topic_id not in KNOWLEDGE_BASE[domain]:
        return {"error": f"Topic '{topic_id}' not found in domain '{domain}'"}
    
    return KNOWLEDGE_BASE[domain][topic_id]


@router.get("/graph/{domain}")
async def get_knowledge_graph(domain: str):
    """Get the knowledge graph for a domain showing topic relationships"""
    if domain not in KNOWLEDGE_BASE:
        return {"nodes": [], "edges": []}
    
    topics = KNOWLEDGE_BASE[domain]
    nodes = list(topics.values())
    
    edges = []
    for topic_id, topic in topics.items():
        for prereq in topic.prerequisites:
            if prereq in topics:
                edges.append({
                    "from": prereq,
                    "to": topic_id,
                    "type": "prerequisite"
                })
    
    return {
        "domain": domain,
        "nodes": nodes,
        "edges": edges
    }


@router.get("/prerequisites/{domain}/{topic_id}")
async def get_prerequisites(domain: str, topic_id: str):
    """Get the prerequisite chain for a topic"""
    if domain not in KNOWLEDGE_BASE or topic_id not in KNOWLEDGE_BASE[domain]:
        return {"prerequisites": []}
    
    topic = KNOWLEDGE_BASE[domain][topic_id]
    prereqs = []
    
    def collect_prereqs(tid: str, depth: int = 0):
        if tid not in KNOWLEDGE_BASE[domain]:
            return
        t = KNOWLEDGE_BASE[domain][tid]
        for p in t.prerequisites:
            prereqs.append({"id": p, "depth": depth})
            collect_prereqs(p, depth + 1)
    
    collect_prereqs(topic_id)
    
    return {
        "topic": topic_id,
        "prerequisites": prereqs
    }

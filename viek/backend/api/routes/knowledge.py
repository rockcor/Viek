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
        "sorting-algorithms": Topic(
            id="sorting-algorithms",
            name="Sorting Algorithms",
            domain="dsa",
            description="Algorithms that arrange elements in a specific order. Includes Bubble, Quick, Merge, and Insertion sort.",
            prerequisites=["arrays"],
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
        "linked-lists": Topic(
            id="linked-lists",
            name="Linked Lists",
            domain="dsa",
            description="A linear data structure where elements are stored in nodes, each pointing to the next node.",
            prerequisites=["arrays"],
            difficulty="beginner"
        ),
        "recursion": Topic(
            id="recursion",
            name="Recursion",
            domain="dsa",
            description="A programming technique where a function calls itself to solve smaller instances of the same problem.",
            prerequisites=[],
            difficulty="beginner"
        ),
        "graphs": Topic(
            id="graphs",
            name="Graphs",
            domain="dsa",
            description="A non-linear data structure consisting of vertices and edges. Used for networks, maps, and relationships.",
            prerequisites=["arrays", "linked-lists", "recursion"],
            difficulty="advanced"
        ),
        "dynamic-programming": Topic(
            id="dynamic-programming",
            name="Dynamic Programming",
            domain="dsa",
            description="An optimization technique that solves complex problems by breaking them into overlapping subproblems.",
            prerequisites=["recursion", "arrays"],
            difficulty="advanced"
        ),
        "hash-tables": Topic(
            id="hash-tables",
            name="Hash Tables",
            domain="dsa",
            description="A data structure that implements an associative array using a hash function for O(1) average lookups.",
            prerequisites=["arrays"],
            difficulty="intermediate"
        )
    },
    "systems": {
        "operating-systems": Topic(
            id="operating-systems",
            name="Operating Systems",
            domain="systems",
            description="Software that manages computer hardware and provides services for running applications.",
            prerequisites=[],
            difficulty="intermediate"
        ),
        "memory-management": Topic(
            id="memory-management",
            name="Memory Management",
            domain="systems",
            description="How operating systems allocate, manage, and optimize memory for running processes.",
            prerequisites=["operating-systems"],
            difficulty="advanced"
        ),
        "computer-networks": Topic(
            id="computer-networks",
            name="Computer Networks",
            domain="systems",
            description="How computers communicate over networks using protocols like TCP/IP, HTTP, and DNS.",
            prerequisites=[],
            difficulty="intermediate"
        ),
        "databases": Topic(
            id="databases",
            name="Databases",
            domain="systems",
            description="Systems for storing, organizing, and retrieving large amounts of structured data efficiently.",
            prerequisites=[],
            difficulty="intermediate"
        )
    },
    "ml": {
        "neural-networks": Topic(
            id="neural-networks",
            name="Neural Networks",
            domain="ml",
            description="Computing systems inspired by biological neural networks that learn patterns from data.",
            prerequisites=["linear-algebra", "calculus"],
            difficulty="advanced"
        ),
        "linear-algebra": Topic(
            id="linear-algebra",
            name="Linear Algebra",
            domain="ml",
            description="Mathematical foundations for ML: vectors, matrices, transformations, and eigenvalues.",
            prerequisites=[],
            difficulty="intermediate"
        ),
        "calculus": Topic(
            id="calculus",
            name="Calculus for ML",
            domain="ml",
            description="Derivatives, gradients, and optimization techniques essential for training ML models.",
            prerequisites=[],
            difficulty="intermediate"
        ),
        "deep-learning": Topic(
            id="deep-learning",
            name="Deep Learning",
            domain="ml",
            description="Neural networks with many layers that learn hierarchical representations of data.",
            prerequisites=["neural-networks"],
            difficulty="advanced"
        )
    },
    "web": {
        "html-css": Topic(
            id="html-css",
            name="HTML & CSS",
            domain="web",
            description="The foundational technologies for building and styling web pages.",
            prerequisites=[],
            difficulty="beginner"
        ),
        "javascript": Topic(
            id="javascript",
            name="JavaScript",
            domain="web",
            description="The programming language of the web, enabling interactive and dynamic content.",
            prerequisites=["html-css"],
            difficulty="beginner"
        ),
        "react": Topic(
            id="react",
            name="React",
            domain="web",
            description="A JavaScript library for building user interfaces with reusable components.",
            prerequisites=["javascript"],
            difficulty="intermediate"
        ),
        "backend-development": Topic(
            id="backend-development",
            name="Backend Development",
            domain="web",
            description="Server-side programming, APIs, and database integration for web applications.",
            prerequisites=["javascript"],
            difficulty="intermediate"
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

# VieK Architecture

**VieK = Visualize and Interactize Every Knowledge**

## Overview

VieK is built with a modern, scalable architecture designed for maintainability and extensibility.

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend                              │
│   React 18 + Vite + Tailwind CSS + Framer Motion           │
│   ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐         │
│   │  Home   │ │ Topics  │ │  Arena  │ │Progress │         │
│   └─────────┘ └─────────┘ └─────────┘ └─────────┘         │
│                       │                                     │
└───────────────────────┼─────────────────────────────────────┘
                        │ HTTP/REST
┌───────────────────────┼─────────────────────────────────────┐
│                    Backend                                   │
│              FastAPI (Python 3.11+)                         │
│   ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐         │
│   │ Preview │ │  Arena  │ │Knowledge│ │Progress │         │
│   │  API    │ │   API   │ │   API   │ │   API   │         │
│   └─────────┘ └─────────┘ └─────────┘ └─────────┘         │
│                       │                                     │
└───────────────────────┼─────────────────────────────────────┘
                        │
┌───────────────────────┼─────────────────────────────────────┐
│                   Data Layer                                 │
│   ┌─────────────────┐     ┌─────────────────┐              │
│   │   PostgreSQL    │     │     Redis       │              │
│   │  (persistent)   │     │   (caching)     │              │
│   └─────────────────┘     └─────────────────┘              │
└─────────────────────────────────────────────────────────────┘
```

## Directory Structure

```
viek/
├── backend/                 # FastAPI backend
│   ├── main.py             # Application entry point
│   ├── api/
│   │   └── routes/         # API route handlers
│   │       ├── preview.py  # Topic previews
│   │       ├── arena.py    # Voting system
│   │       └── knowledge.py # Knowledge graph
│   ├── services/           # Business logic
│   │   ├── knowledge_parser.py
│   │   └── visualization_gen.py
│   ├── db/
│   │   └── schema.sql     # Database schema
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── domains/        # Topic visualizations by domain
│   │   │   └── dsa/
│   │   │       └── binary-search-tree/
│   │   │           ├── BinarySearchTree.jsx
│   │   │           ├── ApproachA.jsx
│   │   │           ├── ApproachB.jsx
│   │   │           └── ApproachC.jsx
│   │   ├── components/     # Shared UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utility functions
│   │   ├── pages/          # Page components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── Dockerfile
│
├── docs/                   # Documentation
│   ├── PROGRESS.md        # Development progress
│   ├── ARCHITECTURE.md    # This file
│   └── portals/           # Portal analysis docs
│
└── docker-compose.yml     # Container orchestration
```

## Tech Stack

### Frontend
- **React 18**: Modern React with hooks and concurrent features
- **Vite**: Fast build tool with HMR
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Production-ready animation library
- **React Router**: Client-side routing
- **Lucide React**: Icon library

### Backend
- **FastAPI**: High-performance Python web framework
- **Pydantic**: Data validation with Python type hints
- **uvicorn**: ASGI server with hot reload
- **asyncpg**: Async PostgreSQL driver
- **redis-py**: Redis client for caching

### Database
- **PostgreSQL 15**: Primary data store
- **Redis 7**: Caching and session storage

### DevOps
- **Docker Compose**: Local development environment
- **Nginx**: Production reverse proxy (planned)

## Design Patterns

### Frontend Patterns

1. **Component Composition**
   - Small, focused components
   - Props for configuration
   - Compound components for complex UIs

2. **Custom Hooks**
   - Reusable stateful logic
   - Separation of concerns
   - Easy testing

3. **Domain Organization**
   - Topics grouped by knowledge domain
   - Consistent 3-approach pattern
   - Shared component library

### Backend Patterns

1. **Router-based API**
   - Logical grouping of endpoints
   - Clear URL patterns
   - OpenAPI documentation

2. **Service Layer**
   - Business logic separated from routes
   - Testable components
   - Dependency injection

3. **Repository Pattern** (planned)
   - Database abstraction
   - Easy testing with mocks
   - Flexibility to change storage

## Data Flow

### Topic Visualization
```
User selects topic
       │
       ▼
React Router navigates to /domain/topic
       │
       ▼
TopicPage loads appropriate approach
       │
       ▼
Approach component manages local state
       │
       ▼
User interactions update visualization
       │
       ▼
Progress saved to localStorage
```

### Arena Voting
```
User views arena comparison
       │
       ▼
Frontend fetches random match from backend
       │
       ▼
User votes for preferred approach
       │
       ▼
Vote submitted to backend API
       │
       ▼
Backend updates vote counts in database
       │
       ▼
Frontend fetches updated standings
```

## Security Considerations

1. **CORS**: Configured for frontend origins only
2. **Input Validation**: Pydantic models validate all input
3. **SQL Injection**: Parameterized queries with asyncpg
4. **XSS**: React's automatic escaping + CSP headers (planned)

## Scalability

### Horizontal Scaling
- Stateless backend allows multiple instances
- Redis for session/cache sharing
- PostgreSQL read replicas for high read load

### Caching Strategy
- Redis for hot data (leaderboards, standings)
- Browser caching for static assets
- Service worker for offline capability (planned)

## Monitoring (Planned)

- Prometheus metrics endpoint
- Grafana dashboards
- Error tracking with Sentry
- Request logging with structured JSON

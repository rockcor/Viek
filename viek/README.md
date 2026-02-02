# VieK - Visualize and Interactize Every Knowledge

<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-blue" alt="React">
  <img src="https://img.shields.io/badge/FastAPI-0.109-green" alt="FastAPI">
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="License">
</p>

Transform human knowledge into interactive, gamified learning experiences.

## 🎯 Vision

VieK makes learning feel like playing a game. For every topic in human knowledge, we create **three distinct visualization approaches**:

- 🎬 **Animated Demonstration** - Watch step-by-step animations
- 🧪 **Interactive Playground** - Build and experiment hands-on
- 🎮 **Challenge Mode** - Test your skills with gamified challenges

Different people learn differently. VieK lets you discover your optimal learning style.

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development without Docker)
- Python 3.11+ (for local development without Docker)

### Run with Docker (Recommended)

```bash
# Clone the repository
git clone https://github.com/viek/viek.git
cd viek

# Start all services
docker-compose up

# Access the application
# Frontend: http://localhost:5173
# Backend API: http://localhost:8000
# Progress: http://localhost:8000/progress
# API Docs: http://localhost:8000/docs
```

### Run Locally (Development)

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 📚 Available Topics

### Data Structures & Algorithms
- ✅ Binary Search Trees
- 🔜 Arrays (Coming soon)
- 🔜 Linked Lists (Coming soon)
- 🔜 Graphs (Coming soon)

### System Programming
- 🔜 Process Memory Layout (Coming soon)
- 🔜 Virtual Memory (Coming soon)

### Vim
- 🔜 Modal Editing (Coming soon)
- 🔜 Text Objects (Coming soon)

## 🎨 Design System

VieK uses a consistent design system across all topics:

- **Colors**: Sky blue primary (#0ea5e9) with domain-specific accents
- **Typography**: System font stack for optimal readability
- **Animations**: Spring-based with reduced motion support
- **Accessibility**: WCAG 2.1 AA compliant

## 🏗️ Architecture

```
viek/
├── backend/          # FastAPI backend
│   ├── api/routes/   # API endpoints
│   ├── services/     # Business logic
│   └── db/           # Database schema
├── frontend/         # React frontend
│   ├── src/
│   │   ├── domains/  # Topic visualizations
│   │   ├── components/ # Shared UI
│   │   └── hooks/    # Custom hooks
├── docs/             # Documentation
└── docker-compose.yml
```

See [ARCHITECTURE.md](docs/ARCHITECTURE.md) for details.

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Add new topics**: Create visualizations for new knowledge areas
2. **Improve existing topics**: Enhance visualizations, fix bugs
3. **Documentation**: Help others understand the codebase
4. **Design**: Create better UI/UX for learning

### Adding a New Topic

1. Analyze a portal document (csdiy.wiki, visualgo.net, etc.)
2. Document your analysis in `/docs/portals/`
3. Create the topic directory in `/frontend/src/domains/`
4. Implement all 3 approaches (Animated, Interactive, Challenge)
5. Add preview route in backend
6. Update PROGRESS.md

## 📊 Progress Tracking

Visit [/progress](http://localhost:8000/progress) to see the development progress.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [VisuAlgo](https://visualgo.net) - Inspiration for algorithm visualizations
- [Explorable Explanations](https://explorabl.es) - Interactive learning philosophy
- [Duolingo](https://duolingo.com) - Gamification patterns
- [LMSys Arena](https://chat.lmsys.org) - Arena voting concept

---

**Build something amazing!** 🚀

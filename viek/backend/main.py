"""
VieK Backend - FastAPI Application
Visualize and Interactize Every Knowledge
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, JSONResponse
from pathlib import Path
import markdown

from api.routes import preview, arena, knowledge, ratings, users, feedback

app = FastAPI(
    title="VieK API",
    description="Backend for VieK - Visualize and Interactize Every Knowledge",
    version="0.1.0"
)

# CORS middleware for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(preview.router, prefix="/preview", tags=["preview"])
app.include_router(arena.router, prefix="/arena", tags=["arena"])
app.include_router(knowledge.router, prefix="/knowledge", tags=["knowledge"])
app.include_router(ratings.router, prefix="/ratings", tags=["ratings"])
app.include_router(users.router, prefix="/users", tags=["users"])
app.include_router(feedback.router, prefix="/feedback", tags=["feedback"])


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "viek-backend"}


@app.get("/progress", response_class=HTMLResponse)
async def view_progress():
    """Serve PROGRESS.md as nicely formatted HTML"""
    progress_path = Path(__file__).parent.parent / "docs" / "PROGRESS.md"
    
    if not progress_path.exists():
        return HTMLResponse(content="""
        <!DOCTYPE html>
        <html>
        <head>
            <title>VieK Progress</title>
            <style>
                body { font-family: system-ui; max-width: 800px; margin: 0 auto; padding: 40px; }
                h1 { color: #0ea5e9; }
            </style>
        </head>
        <body>
            <h1>📊 VieK Progress</h1>
            <p>No progress file found yet. Start building to track progress!</p>
            <a href="/preview">← Back to Preview Index</a>
        </body>
        </html>
        """)
    
    content = progress_path.read_text()
    html_content = markdown.markdown(content, extensions=['tables', 'fenced_code'])
    
    return HTMLResponse(content=f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>VieK Progress</title>
        <style>
            body {{
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                max-width: 900px;
                margin: 0 auto;
                padding: 40px 20px;
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                min-height: 100vh;
            }}
            .container {{
                background: white;
                border-radius: 16px;
                padding: 40px;
                box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
            }}
            h1 {{ color: #0369a1; margin-bottom: 8px; }}
            h2 {{ color: #0284c7; border-bottom: 2px solid #e0f2fe; padding-bottom: 8px; margin-top: 32px; }}
            h3 {{ color: #0ea5e9; }}
            code {{
                background: #f3f4f6;
                padding: 2px 6px;
                border-radius: 4px;
                font-size: 0.9em;
            }}
            pre {{
                background: #1f2937;
                color: #f9fafb;
                padding: 16px;
                border-radius: 8px;
                overflow-x: auto;
            }}
            pre code {{
                background: none;
                padding: 0;
                color: inherit;
            }}
            a {{ color: #0ea5e9; text-decoration: none; }}
            a:hover {{ text-decoration: underline; }}
            .nav {{
                margin-bottom: 24px;
                padding-bottom: 16px;
                border-bottom: 1px solid #e5e7eb;
            }}
            .nav a {{
                margin-right: 16px;
                padding: 8px 16px;
                background: #f3f4f6;
                border-radius: 8px;
            }}
            .nav a:hover {{
                background: #e0f2fe;
            }}
            ul {{ padding-left: 24px; }}
            li {{ margin: 8px 0; }}
            table {{
                width: 100%;
                border-collapse: collapse;
                margin: 16px 0;
            }}
            th, td {{
                border: 1px solid #e5e7eb;
                padding: 12px;
                text-align: left;
            }}
            th {{ background: #f9fafb; }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="nav">
                <a href="/">🏠 Home</a>
                <a href="/preview">📚 Preview Index</a>
                <a href="/health">❤️ Health</a>
            </div>
            <h1>📊 VieK Development Progress</h1>
            {html_content}
        </div>
    </body>
    </html>
    """)


@app.get("/", response_class=HTMLResponse)
async def root():
    """Root endpoint with project overview"""
    return HTMLResponse(content="""
    <!DOCTYPE html>
    <html>
    <head>
        <title>VieK API</title>
        <style>
            body {
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 40px 20px;
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                min-height: 100vh;
            }
            .container {
                background: white;
                border-radius: 16px;
                padding: 40px;
                box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
                text-align: center;
            }
            h1 {
                font-size: 3rem;
                background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 8px;
            }
            .tagline { color: #6b7280; font-size: 1.2rem; margin-bottom: 32px; }
            .links {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
                justify-content: center;
                margin-top: 24px;
            }
            a {
                display: inline-block;
                padding: 12px 24px;
                background: linear-gradient(135deg, #0ea5e9, #0284c7);
                color: white;
                text-decoration: none;
                border-radius: 12px;
                font-weight: 600;
                transition: transform 0.2s, box-shadow 0.2s;
            }
            a:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(14, 165, 233, 0.4);
            }
            .secondary {
                background: #f3f4f6;
                color: #374151;
            }
            .secondary:hover {
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🎓 VieK</h1>
            <p class="tagline">Visualize and Interactize Every Knowledge</p>
            <p>Transform human knowledge into interactive, gamified learning experiences.</p>
            <div class="links">
                <a href="/preview">📚 Preview Topics</a>
                <a href="/progress">📊 Progress</a>
                <a href="/docs" class="secondary">📖 API Docs</a>
                <a href="/health" class="secondary">❤️ Health</a>
            </div>
        </div>
    </body>
    </html>
    """)

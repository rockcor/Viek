"""
Preview routes for development - browse and preview all topics
"""
from fastapi import APIRouter
from fastapi.responses import HTMLResponse
from pathlib import Path
import os

router = APIRouter()

# Define available domains and topics
TOPICS = {
    "dsa": {
        "name": "Data Structures & Algorithms",
        "color": "#10b981",
        "gradient": "from-green-50 to-emerald-100",
        "topics": {
            "binary-search-tree": {
                "name": "Binary Search Trees",
                "description": "Learn BST operations through interactive visualizations",
                "approaches": {
                    "a": "Animated Demonstration - Watch step-by-step animations",
                    "b": "Interactive Playground - Code and visualize in real-time",
                    "c": "Challenge Mode - Test your skills with gamified challenges"
                }
            }
        }
    },
    "system-programming": {
        "name": "System Programming",
        "color": "#f59e0b",
        "gradient": "from-orange-50 to-amber-100",
        "topics": {}
    },
    "vim": {
        "name": "Vim",
        "color": "#8b5cf6",
        "gradient": "from-purple-50 to-violet-100",
        "topics": {}
    }
}


@router.get("/", response_class=HTMLResponse)
async def preview_index():
    """List all available domains and topics"""
    
    domains_html = ""
    for domain_id, domain in TOPICS.items():
        topics_html = ""
        if domain["topics"]:
            for topic_id, topic in domain["topics"].items():
                topics_html += f"""
                <div class="topic-card">
                    <h4>{topic['name']}</h4>
                    <p>{topic['description']}</p>
                    <a href="/preview/{domain_id}/{topic_id}" class="btn">Explore →</a>
                </div>
                """
        else:
            topics_html = "<p class='coming-soon'>Coming soon...</p>"
        
        domains_html += f"""
        <div class="domain-section" style="--domain-color: {domain['color']}">
            <h3 style="color: {domain['color']}">{domain['name']}</h3>
            <div class="topics-grid">
                {topics_html}
            </div>
        </div>
        """
    
    return HTMLResponse(content=f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>VieK - Preview Index</title>
        <style>
            * {{ box-sizing: border-box; }}
            body {{
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                margin: 0;
                padding: 40px 20px;
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                min-height: 100vh;
            }}
            .container {{
                max-width: 1200px;
                margin: 0 auto;
            }}
            header {{
                text-align: center;
                margin-bottom: 48px;
            }}
            h1 {{
                font-size: 3rem;
                background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                margin-bottom: 8px;
            }}
            .tagline {{ color: #6b7280; font-size: 1.2rem; }}
            .domain-section {{
                background: white;
                border-radius: 16px;
                padding: 32px;
                margin-bottom: 24px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
                border-left: 4px solid var(--domain-color);
            }}
            .domain-section h3 {{
                margin: 0 0 24px 0;
                font-size: 1.5rem;
            }}
            .topics-grid {{
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                gap: 20px;
            }}
            .topic-card {{
                background: #f9fafb;
                border-radius: 12px;
                padding: 24px;
                transition: transform 0.2s, box-shadow 0.2s;
            }}
            .topic-card:hover {{
                transform: translateY(-4px);
                box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
            }}
            .topic-card h4 {{
                margin: 0 0 8px 0;
                color: #111827;
            }}
            .topic-card p {{
                color: #6b7280;
                margin: 0 0 16px 0;
                font-size: 0.95rem;
            }}
            .btn {{
                display: inline-block;
                padding: 8px 16px;
                background: linear-gradient(135deg, #0ea5e9, #0284c7);
                color: white;
                text-decoration: none;
                border-radius: 8px;
                font-weight: 600;
                font-size: 0.9rem;
                transition: transform 0.2s;
            }}
            .btn:hover {{
                transform: scale(1.05);
            }}
            .coming-soon {{
                color: #9ca3af;
                font-style: italic;
            }}
            .nav {{
                display: flex;
                gap: 12px;
                justify-content: center;
                margin-bottom: 32px;
            }}
            .nav a {{
                padding: 8px 16px;
                background: white;
                color: #374151;
                text-decoration: none;
                border-radius: 8px;
                font-weight: 500;
            }}
            .nav a:hover {{
                background: #e0f2fe;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <header>
                <h1>📚 VieK Preview</h1>
                <p class="tagline">Explore all available learning topics</p>
            </header>
            
            <div class="nav">
                <a href="/">🏠 Home</a>
                <a href="/progress">📊 Progress</a>
                <a href="/docs">📖 API Docs</a>
            </div>
            
            {domains_html}
        </div>
    </body>
    </html>
    """)


@router.get("/{domain}/{topic}", response_class=HTMLResponse)
async def preview_topic(domain: str, topic: str):
    """Preview page showing all 3 approaches for a topic"""
    
    if domain not in TOPICS or topic not in TOPICS[domain]["topics"]:
        return HTMLResponse(content="""
        <html>
        <body style="font-family: system-ui; padding: 40px; text-align: center;">
            <h1>Topic Not Found</h1>
            <p>The requested topic doesn't exist yet.</p>
            <a href="/preview">← Back to Preview Index</a>
        </body>
        </html>
        """, status_code=404)
    
    domain_info = TOPICS[domain]
    topic_info = TOPICS[domain]["topics"][topic]
    
    approaches_html = ""
    approach_labels = {"a": "A", "b": "B", "c": "C"}
    approach_styles = {
        "a": ("Visual Learners", "🎬", "#10b981"),
        "b": ("Kinesthetic Learners", "🧪", "#0ea5e9"),
        "c": ("Competitive Learners", "🎮", "#8b5cf6")
    }
    
    for approach_id, description in topic_info["approaches"].items():
        style = approach_styles[approach_id]
        approaches_html += f"""
        <div class="approach-card" style="--approach-color: {style[2]}">
            <div class="approach-header">
                <span class="approach-icon">{style[1]}</span>
                <h3>Approach {approach_labels[approach_id]}</h3>
            </div>
            <p class="approach-target">Best for: {style[0]}</p>
            <p class="approach-desc">{description}</p>
            <a href="http://localhost:5173/{domain}/{topic}?approach={approach_id}" class="launch-btn" style="background: {style[2]}">
                Launch Visualization →
            </a>
        </div>
        """
    
    return HTMLResponse(content=f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>VieK - {topic_info['name']}</title>
        <style>
            * {{ box-sizing: border-box; }}
            body {{
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                margin: 0;
                padding: 40px 20px;
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                min-height: 100vh;
            }}
            .container {{
                max-width: 1000px;
                margin: 0 auto;
            }}
            .back-link {{
                display: inline-block;
                margin-bottom: 24px;
                color: #0ea5e9;
                text-decoration: none;
            }}
            .back-link:hover {{ text-decoration: underline; }}
            header {{
                background: white;
                border-radius: 16px;
                padding: 32px;
                margin-bottom: 24px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            }}
            h1 {{
                margin: 0 0 8px 0;
                font-size: 2.5rem;
                color: #111827;
            }}
            .domain-badge {{
                display: inline-block;
                padding: 4px 12px;
                background: {domain_info['color']}20;
                color: {domain_info['color']};
                border-radius: 20px;
                font-size: 0.85rem;
                font-weight: 600;
                margin-bottom: 12px;
            }}
            .description {{ color: #6b7280; font-size: 1.1rem; margin: 0; }}
            h2 {{
                color: #374151;
                margin: 32px 0 24px 0;
            }}
            .approaches-grid {{
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 24px;
            }}
            .approach-card {{
                background: white;
                border-radius: 16px;
                padding: 28px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
                border-top: 4px solid var(--approach-color);
                transition: transform 0.2s, box-shadow 0.2s;
            }}
            .approach-card:hover {{
                transform: translateY(-4px);
                box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
            }}
            .approach-header {{
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 12px;
            }}
            .approach-icon {{ font-size: 2rem; }}
            .approach-header h3 {{
                margin: 0;
                color: #111827;
            }}
            .approach-target {{
                color: var(--approach-color);
                font-weight: 600;
                font-size: 0.9rem;
                margin: 0 0 8px 0;
            }}
            .approach-desc {{
                color: #6b7280;
                margin: 0 0 20px 0;
                line-height: 1.6;
            }}
            .launch-btn {{
                display: inline-block;
                padding: 12px 24px;
                color: white;
                text-decoration: none;
                border-radius: 10px;
                font-weight: 600;
                transition: transform 0.2s, box-shadow 0.2s;
            }}
            .launch-btn:hover {{
                transform: scale(1.05);
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <a href="/preview" class="back-link">← Back to Preview Index</a>
            
            <header>
                <span class="domain-badge">{domain_info['name']}</span>
                <h1>{topic_info['name']}</h1>
                <p class="description">{topic_info['description']}</p>
            </header>
            
            <h2>Choose Your Learning Approach</h2>
            <p style="color: #6b7280; margin-bottom: 24px;">
                Different people learn differently. Try each approach and discover what works best for you!
            </p>
            
            <div class="approaches-grid">
                {approaches_html}
            </div>
        </div>
    </body>
    </html>
    """)

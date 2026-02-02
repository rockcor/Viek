"""
Visualization Generator - Generate visualization configurations for topics
"""
from typing import Dict, List, Optional
from dataclasses import dataclass
from enum import Enum


class VisualizationType(Enum):
    ANIMATED = "animated"
    INTERACTIVE = "interactive"
    GAMIFIED = "gamified"


@dataclass
class AnimationConfig:
    duration_ms: int
    easing: str
    steps: List[Dict]
    controls: List[str]  # play, pause, step, speed


@dataclass
class InteractiveConfig:
    code_language: str
    initial_code: str
    test_cases: List[Dict]
    sync_points: List[str]


@dataclass
class GamifiedConfig:
    levels: int
    scoring_rules: Dict
    achievements: List[Dict]
    leaderboard_enabled: bool


@dataclass
class VisualizationSpec:
    topic_id: str
    viz_type: VisualizationType
    title: str
    description: str
    config: Dict
    assets_needed: List[str]
    estimated_dev_hours: float


def generate_animation_spec(topic_id: str, operations: List[str]) -> VisualizationSpec:
    """Generate specification for an animated demonstration"""
    
    steps = []
    for i, op in enumerate(operations):
        steps.append({
            "index": i,
            "operation": op,
            "description": f"Step {i+1}: {op}",
            "duration_ms": 800,
            "highlight": True
        })
    
    return VisualizationSpec(
        topic_id=topic_id,
        viz_type=VisualizationType.ANIMATED,
        title=f"{topic_id.replace('-', ' ').title()} - Animated Demo",
        description="Watch step-by-step animations with full playback control",
        config={
            "animation": AnimationConfig(
                duration_ms=800,
                easing="easeInOut",
                steps=steps,
                controls=["play", "pause", "step_forward", "step_back", "speed"]
            ).__dict__
        },
        assets_needed=["svg_nodes", "svg_edges", "highlight_effects"],
        estimated_dev_hours=8
    )


def generate_interactive_spec(topic_id: str, language: str = "javascript") -> VisualizationSpec:
    """Generate specification for an interactive playground"""
    
    return VisualizationSpec(
        topic_id=topic_id,
        viz_type=VisualizationType.INTERACTIVE,
        title=f"{topic_id.replace('-', ' ').title()} - Interactive Playground",
        description="Write code and see it visualized in real-time",
        config={
            "interactive": InteractiveConfig(
                code_language=language,
                initial_code="// Start coding here\n",
                test_cases=[
                    {"input": "example", "expected": "result", "difficulty": "easy"}
                ],
                sync_points=["insert", "delete", "search", "traverse"]
            ).__dict__
        },
        assets_needed=["code_editor", "visualization_canvas", "debugger_panel"],
        estimated_dev_hours=16
    )


def generate_gamified_spec(topic_id: str, max_levels: int = 10) -> VisualizationSpec:
    """Generate specification for a gamified challenge mode"""
    
    achievements = [
        {"id": "first_win", "name": "First Victory", "description": "Complete your first challenge"},
        {"id": "speed_demon", "name": "Speed Demon", "description": "Complete a challenge under 30 seconds"},
        {"id": "perfectionist", "name": "Perfectionist", "description": "Complete all levels with 100% accuracy"},
        {"id": "persistent", "name": "Persistent", "description": "Try a level 10 times before winning"},
    ]
    
    return VisualizationSpec(
        topic_id=topic_id,
        viz_type=VisualizationType.GAMIFIED,
        title=f"{topic_id.replace('-', ' ').title()} - Challenge Mode",
        description="Test your skills with progressive challenges and compete for high scores",
        config={
            "gamified": GamifiedConfig(
                levels=max_levels,
                scoring_rules={
                    "correct_answer": 100,
                    "speed_bonus": 50,
                    "no_hints": 25,
                    "streak_multiplier": 1.5
                },
                achievements=achievements,
                leaderboard_enabled=True
            ).__dict__
        },
        assets_needed=["progress_system", "leaderboard_api", "achievement_badges"],
        estimated_dev_hours=20
    )

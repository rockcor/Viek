-- VieK Database Schema
-- PostgreSQL

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (for tracking progress and preferences)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    username VARCHAR(50) UNIQUE,
    email VARCHAR(255) UNIQUE,
    preferred_approach VARCHAR(1) CHECK (preferred_approach IN ('a', 'b', 'c')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Topics table
CREATE TABLE IF NOT EXISTS topics (
    id VARCHAR(100) PRIMARY KEY,
    domain VARCHAR(50) NOT NULL,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    difficulty VARCHAR(20) CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
    visualization_count INTEGER DEFAULT 3,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Topic prerequisites (self-referencing many-to-many)
CREATE TABLE IF NOT EXISTS topic_prerequisites (
    topic_id VARCHAR(100) REFERENCES topics(id) ON DELETE CASCADE,
    prerequisite_id VARCHAR(100) REFERENCES topics(id) ON DELETE CASCADE,
    PRIMARY KEY (topic_id, prerequisite_id)
);

-- User progress tracking
CREATE TABLE IF NOT EXISTS user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    topic_id VARCHAR(100) REFERENCES topics(id) ON DELETE CASCADE,
    approach VARCHAR(1) CHECK (approach IN ('a', 'b', 'c')),
    progress_percent INTEGER CHECK (progress_percent >= 0 AND progress_percent <= 100),
    completed BOOLEAN DEFAULT FALSE,
    score INTEGER DEFAULT 0,
    time_spent_seconds INTEGER DEFAULT 0,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE,
    UNIQUE (user_id, topic_id, approach)
);

-- Arena votes
CREATE TABLE IF NOT EXISTS arena_votes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    topic_id VARCHAR(100) REFERENCES topics(id) ON DELETE CASCADE,
    winner_approach VARCHAR(1) CHECK (winner_approach IN ('a', 'b', 'c')),
    loser_approach VARCHAR(1) CHECK (loser_approach IN ('a', 'b', 'c')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CHECK (winner_approach != loser_approach)
);

-- Achievements
CREATE TABLE IF NOT EXISTS achievements (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    rarity VARCHAR(20) CHECK (rarity IN ('common', 'uncommon', 'rare', 'epic', 'legendary'))
);

-- User achievements (many-to-many)
CREATE TABLE IF NOT EXISTS user_achievements (
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    achievement_id VARCHAR(50) REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, achievement_id)
);

-- Leaderboard scores (denormalized for performance)
CREATE TABLE IF NOT EXISTS leaderboard (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    topic_id VARCHAR(100) REFERENCES topics(id) ON DELETE CASCADE,
    approach VARCHAR(1) CHECK (approach IN ('a', 'b', 'c')),
    score INTEGER NOT NULL,
    time_seconds INTEGER,
    achieved_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, topic_id, approach)
);

-- Create indexes for common queries
CREATE INDEX idx_user_progress_user ON user_progress(user_id);
CREATE INDEX idx_user_progress_topic ON user_progress(topic_id);
CREATE INDEX idx_arena_votes_topic ON arena_votes(topic_id);
CREATE INDEX idx_leaderboard_topic_score ON leaderboard(topic_id, score DESC);

-- Insert initial topics
INSERT INTO topics (id, domain, name, description, difficulty) VALUES
('binary-search-tree', 'dsa', 'Binary Search Trees', 'A tree data structure where each node has at most two children, with left child smaller and right child larger than the parent.', 'intermediate'),
('arrays', 'dsa', 'Arrays', 'A fundamental data structure that stores elements in contiguous memory locations.', 'beginner'),
('recursion', 'dsa', 'Recursion', 'A programming technique where a function calls itself to solve smaller instances of the same problem.', 'beginner')
ON CONFLICT (id) DO NOTHING;

-- Insert prerequisites
INSERT INTO topic_prerequisites (topic_id, prerequisite_id) VALUES
('binary-search-tree', 'arrays'),
('binary-search-tree', 'recursion')
ON CONFLICT DO NOTHING;

-- Insert initial achievements
INSERT INTO achievements (id, name, description, icon, rarity) VALUES
('first_victory', 'First Victory', 'Complete your first challenge', '🏆', 'common'),
('speed_demon', 'Speed Demon', 'Complete a challenge under 30 seconds', '⚡', 'uncommon'),
('perfectionist', 'Perfectionist', 'Complete all levels with 100% accuracy', '💎', 'rare'),
('persistent', 'Persistent', 'Try a level 10 times before winning', '🔥', 'uncommon'),
('explorer', 'Explorer', 'Try all three approaches for a topic', '🧭', 'common'),
('master', 'Master', 'Complete all approaches for a topic', '👑', 'epic')
ON CONFLICT (id) DO NOTHING;

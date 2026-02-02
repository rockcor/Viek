/**
 * VieK Design System Constants
 * 
 * Central place for all design tokens used across the application.
 * Keep these in sync with tailwind.config.js and index.css
 */

// Primary color palette
export const COLORS = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  // Domain accent colors
  domains: {
    dsa: '#10b981',
    systems: '#f59e0b',
    vim: '#8b5cf6',
    math: '#ec4899',
  },
  // Semantic colors
  success: '#10b981',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
  // Neutrals
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  }
};

// Domain metadata
export const DOMAINS = {
  dsa: {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    color: COLORS.domains.dsa,
    gradient: 'from-green-50 to-emerald-100',
    icon: '🌳'
  },
  systems: {
    id: 'systems',
    name: 'System Programming',
    color: COLORS.domains.systems,
    gradient: 'from-orange-50 to-amber-100',
    icon: '⚙️'
  },
  vim: {
    id: 'vim',
    name: 'Vim',
    color: COLORS.domains.vim,
    gradient: 'from-purple-50 to-violet-100',
    icon: '📝'
  },
  math: {
    id: 'math',
    name: 'Mathematics',
    color: COLORS.domains.math,
    gradient: 'from-pink-50 to-rose-100',
    icon: '📐'
  }
};

// Standard spacing values (in pixels)
export const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96];

// Animation durations (in seconds)
export const ANIMATION_DURATIONS = {
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
  demo: 0.5,
  celebration: 2,
};

// Responsive breakpoints (in pixels)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// Approach metadata
export const APPROACHES = {
  a: {
    id: 'a',
    name: 'Animated Demonstration',
    icon: '🎬',
    color: '#10b981',
    targetLearner: 'Visual learners',
    description: 'Watch step-by-step animations with full playback control'
  },
  b: {
    id: 'b',
    name: 'Interactive Playground',
    icon: '🧪',
    color: '#0ea5e9',
    targetLearner: 'Kinesthetic learners',
    description: 'Write code and see it visualized in real-time'
  },
  c: {
    id: 'c',
    name: 'Challenge Mode',
    icon: '🎮',
    color: '#8b5cf6',
    targetLearner: 'Competitive learners',
    description: 'Test your skills with gamified challenges'
  }
};

// Difficulty levels
export const DIFFICULTY_LEVELS = {
  easy: { label: 'Easy', color: '#10b981' },
  medium: { label: 'Medium', color: '#f59e0b' },
  hard: { label: 'Hard', color: '#ef4444' }
};

// API endpoints
export const API_ENDPOINTS = {
  health: '/api/health',
  progress: '/api/progress',
  preview: '/api/preview',
  arena: '/api/arena',
  knowledge: '/api/knowledge',
};

// Local storage keys
export const STORAGE_KEYS = {
  userProgress: 'viek-progress',
  preferences: 'viek-preferences',
  highScores: 'viek-high-scores',
};

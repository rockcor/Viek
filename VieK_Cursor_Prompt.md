# VieK Project Implementation Prompt for Cursor AI

Copy this entire prompt into Cursor to guide the AI in building the VieK platform.

---

## Project Context

You are building **VieK** (Visualize and Interactize Every Knowledge), an open-source platform that transforms human knowledge into interactive, gamified learning experiences.

### Core Mission
For every topic in human knowledge (Wikipedia and beyond), create engaging web visualizations that make learning feel like playing a game. Users can choose between 3 different visualization approaches (like LLM arena), allowing them to discover their preferred learning style.

---

## Architecture Principles

Build with these three pillars in mind:
1. **Concise** - Minimal abstraction, clear separation of concerns
2. **Maintainable** - Self-documenting code, comprehensive testing
3. **Expandable** - Plugin architecture for new domains and visualization types

### Tech Stack
```
Frontend: React 18 + Vite + Tailwind CSS + Framer Motion
Backend: FastAPI (Python 3.11+) + PostgreSQL + Redis
Dev: Docker Compose for local development
```

---

## Project Structure

Create this file structure:
```
viek/
├── backend/
│   ├── main.py                    # FastAPI app
│   ├── api/
│   │   └── routes/
│   │       ├── preview.py         # Preview routes for dev
│   │       ├── arena.py           # Arena comparison
│   │       └── knowledge.py       # Knowledge graph API
│   ├── services/
│   │   ├── knowledge_parser.py    # Portal doc analyzer
│   │   └── visualization_gen.py   # Viz generation
│   └── db/
│       └── schema.sql
├── frontend/
│   ├── src/
│   │   ├── domains/               # Knowledge domain components
│   │   │   ├── dsa/              # Data Structures & Algorithms
│   │   │   │   └── binary-search-tree/
│   │   │   │       ├── ApproachA.jsx
│   │   │   │       ├── ApproachB.jsx
│   │   │   │       ├── ApproachC.jsx
│   │   │   │       ├── components/
│   │   │   │       └── README.md
│   │   │   ├── system-programming/
│   │   │   └── vim/
│   │   ├── components/
│   │   │   ├── Arena.jsx         # Side-by-side comparison
│   │   │   ├── ProgressBar.jsx   # Gamification UI
│   │   │   └── KnowledgeGraph.jsx
│   │   └── App.jsx
│   └── public/
├── docs/
│   ├── PROGRESS.md                # Track progress here
│   ├── ARCHITECTURE.md
│   └── portals/                   # Analyzed portal docs
├── docker-compose.yml
└── README.md
```

---

## Implementation Workflow

### Phase 0: Foundation Setup (Do This First)

1. **Create project structure** with all directories above
2. **Initialize FastAPI backend** with:
   - Health check: `GET /health`
   - Progress viewer: `GET /progress` (serves PROGRESS.md as nice HTML)
   - Preview index: `GET /preview` (lists all topics)
3. **Initialize React frontend** with:
   - Vite + React 18
   - Tailwind CSS configured
   - React Router
   - Home page with project description
4. **Create Docker setup**:
   - docker-compose.yml with: backend, frontend, postgres, redis
   - Hot reload enabled
   - README with setup instructions
5. **Create PROGRESS.md** template for tracking development

**Everything should work with `docker-compose up`**

---

### Phase 1: First Topic Implementation (Binary Search Trees)

Before implementing, ALWAYS:
1. Analyze the portal document (e.g., csdiy.wiki, visualgo.net)
2. Extract key concepts and prerequisites
3. Document analysis in `/docs/portals/[domain]-analysis.md`
4. Update PROGRESS.md with findings

Then implement **3 distinct visualization approaches**:

#### Approach A: Animated Demonstration
**For:** Visual learners who need to see it happen  
**Features:**
- Step-by-step animation of operations
- Playback controls (play, pause, step forward/back, speed)
- Annotations explaining each decision
- Multiple examples (easy/medium/hard)

#### Approach B: Interactive Playground
**For:** Kinesthetic learners who need to try it  
**Features:**
- Code editor with syntax highlighting
- Live visualization synchronized with code
- Test cases for validation
- Debugger showing current state

#### Approach C: Game/Challenge Mode
**For:** Competitive learners motivated by goals  
**Features:**
- Clear objective and scoring system
- Progressive difficulty levels (10 levels)
- Timer and constraints
- Achievements and leaderboards

---

## Critical Requirements for Every Visualization

### Performance
- Load time **< 3 seconds** on 3G connection
- Smooth 60fps animations
- Works offline after first load

### Accessibility
- Full keyboard navigation (Tab, Enter, Space, Arrows)
- ARIA labels on interactive elements
- WCAG 2.1 AA contrast ratios
- Reduced motion support (`prefers-reduced-motion`)
- Screen reader compatible

### Mobile
- Touch-optimized controls (larger hit targets)
- Responsive design (works at 375px, 768px, 1920px)
- Gesture support where appropriate
- Tested on mid-range devices

### Gamification (Psychological Engagement)
Each approach must include at least 2 of these:

**Dopamine (Achievement):**
- Immediate visual feedback on interactions
- Progress indicators (%, steps completed)
- Success animations (confetti, glow, particles)
- "What's next" teasers

**Serotonin (Status):**
- Difficulty level displayed
- Personal best tracking
- Subtle comparison to others
- Badges for milestones

**Curiosity (Drive):**
- Mystery elements that unlock
- "What happens if..." scenarios
- Easter eggs for exploration
- Preview of harder challenges

**Endorphins (Triumph):**
- Deliberately challenging moments (not frustrating)
- "Aha moment" celebrations
- Encouraging retry after mistakes
- Sense of conquerable difficulty

---

## Design System (CRITICAL: Maintain Consistency)

**Product Principle:** VieK must feel like ONE cohesive product, not a collection of disparate visualizations. Every topic should feel familiar while remaining unique.

### Visual Design Standards

#### Color Palette (Use Across All Topics)
```css
/* Primary Colors - Use for main UI elements */
--primary-50: #f0f9ff;
--primary-100: #e0f2fe;
--primary-500: #0ea5e9;
--primary-600: #0284c7;
--primary-700: #0369a1;

/* Accent Colors - Use for domain differentiation */
--accent-dsa: #10b981;        /* Green - Data Structures */
--accent-systems: #f59e0b;    /* Orange - Systems */
--accent-vim: #8b5cf6;        /* Purple - Vim */
--accent-math: #ec4899;       /* Pink - Math */

/* Semantic Colors - Use consistently */
--success: #10b981;
--error: #ef4444;
--warning: #f59e0b;
--info: #3b82f6;

/* Neutrals */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-600: #4b5563;
--gray-900: #111827;
```

#### Typography Scale (Use Everywhere)
```css
/* Headings */
h1: 3.5rem (56px), font-weight: 800
h2: 2.25rem (36px), font-weight: 700
h3: 1.875rem (30px), font-weight: 600
h4: 1.5rem (24px), font-weight: 600

/* Body */
body-large: 1.125rem (18px), line-height: 1.75
body-regular: 1rem (16px), line-height: 1.5
body-small: 0.875rem (14px), line-height: 1.5
caption: 0.75rem (12px), line-height: 1.5

/* Font Family */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
```

#### Spacing System (Use for ALL margins/paddings)
```
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px
(Use only these values - no arbitrary spacing)
```

#### Border Radius Standards
```
Small elements: 8px
Medium elements: 12px
Large cards: 16px
Extra large: 24px
Pills/Badges: 9999px
```

#### Shadow Hierarchy
```css
/* Use consistently for elevation */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
```

### Component Library (Reuse These Everywhere)

#### Standard Button Styles
```jsx
/* Primary Action */
className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 
           text-white rounded-xl font-semibold hover:shadow-lg 
           transform hover:scale-105 transition duration-200"

/* Secondary Action */
className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl 
           font-semibold hover:bg-gray-200 transition duration-200"

/* Danger Action */
className="px-6 py-3 bg-red-500 text-white rounded-xl 
           font-semibold hover:bg-red-600 transition duration-200"
```

#### Standard Card Component
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="bg-white rounded-2xl shadow-xl p-8"
>
  {children}
</motion.div>
```

#### Standard Progress Bar
```jsx
<div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
  <motion.div
    className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
    initial={{ width: 0 }}
    animate={{ width: `${progress}%` }}
    transition={{ duration: 0.5, ease: "easeOut" }}
  />
</div>
```

#### Standard Input Field
```jsx
<input
  type="text"
  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl
             focus:border-primary-500 focus:ring-2 focus:ring-primary-200
             outline-none transition duration-200"
  placeholder="Enter value..."
/>
```

### Interaction Patterns (Use Consistently)

#### Hover States
**All interactive elements must have hover feedback:**
```jsx
// Scale up slightly
className="transform hover:scale-105 transition duration-200"

// Brighten/darken
className="hover:brightness-110 transition duration-200"

// Lift with shadow
className="hover:shadow-lg transform hover:-translate-y-1 transition duration-200"
```

#### Click/Tap Feedback
**All buttons must have active state:**
```jsx
className="active:scale-95 transition duration-100"
```

#### Loading States
**Standard spinner across all topics:**
```jsx
<div className="flex items-center justify-center">
  <div className="animate-spin rounded-full h-12 w-12 border-4 
                  border-gray-200 border-t-primary-500"></div>
</div>
```

#### Success Feedback (Use This Exact Pattern)
```jsx
// Confetti celebration
import confetti from 'canvas-confetti';

const celebrate = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
};

// Success toast
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  className="fixed top-4 right-4 bg-success text-white px-6 py-3 
             rounded-xl shadow-lg flex items-center gap-3"
>
  <span className="text-2xl">✓</span>
  <span className="font-semibold">Great job!</span>
</motion.div>
```

### Animation Standards (Consistent Timing)

#### Standard Transition Durations
```jsx
// Quick interactions (hover, click)
duration: 0.15

// UI state changes (tabs, toggles)
duration: 0.2

// Content transitions (panels, modals)
duration: 0.3

// Demonstrations (algorithm steps)
duration: 0.5-0.8

// Celebrations (confetti, success)
duration: 2-3
```

#### Standard Easing Functions
```jsx
// Entrances
ease: "easeOut"

// Exits
ease: "easeIn"

// Interactions
ease: "easeInOut"

// Playful/bouncy (celebrations only)
ease: [0.68, -0.55, 0.265, 1.55]
```

#### Page Entrance Animation (Use on Every Topic)
```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, ease: "easeOut" }}
>
  {/* Page content */}
</motion.div>
```

### Layout Patterns (Consistent Structure)

#### Standard Page Layout
```jsx
<div className="min-h-screen bg-gradient-to-br from-[domain-color-50] to-[domain-color-100]">
  <div className="max-w-7xl mx-auto p-8">
    {/* Header */}
    <motion.div className="mb-8">
      <h1 className="text-5xl font-bold text-gray-900 mb-3">
        {topicName}
      </h1>
      <p className="text-xl text-gray-600">
        {oneLineDescription}
      </p>
    </motion.div>
    
    {/* Progress indicator */}
    <ProgressBar value={progress} className="mb-8" />
    
    {/* Main content card */}
    <motion.div className="bg-white rounded-3xl shadow-2xl p-12 mb-8">
      {/* Visualization area */}
    </motion.div>
    
    {/* Controls section */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Left controls */}
      {/* Right info/stats */}
    </div>
  </div>
</div>
```

#### Standard Control Panel Layout
```jsx
<div className="bg-white rounded-2xl shadow-lg p-6">
  <h3 className="text-2xl font-bold text-gray-800 mb-6">
    Controls
  </h3>
  
  {/* Control groups */}
  <div className="space-y-4">
    {/* Each control */}
  </div>
  
  {/* Action buttons at bottom */}
  <div className="mt-6 pt-6 border-t flex gap-3">
    <button className="...">Execute</button>
    <button className="...">Reset</button>
  </div>
</div>
```

### Icon Usage (Consistent Emoji Strategy)

**Use emojis consistently across topics:**
```
Success: ✓, ✅, 🎉, 🎊
Error: ✗, ❌, ⚠️
Info: ℹ️, 💡, 📌
Progress: ▶️, ⏸️, ⏮️, ⏭️
Achievement: 🏆, 🎖️, ⭐, 🔥
Learning: 📚, 🎓, 🧠, 💡
```

**For technical icons, use lucide-react consistently:**
```jsx
import { Play, Pause, SkipForward, SkipBack, Settings, Info } from 'lucide-react';
```

### Domain Color Coding (Maintain Consistency)

**Each domain has its accent color - use in:**
- Background gradients
- Progress bars
- Accent borders
- Domain icon backgrounds

```jsx
// Data Structures & Algorithms
bg-gradient-to-br from-green-50 to-emerald-100

// System Programming  
bg-gradient-to-br from-orange-50 to-amber-100

// Vim/Editors
bg-gradient-to-br from-purple-50 to-violet-100

// Mathematics
bg-gradient-to-br from-pink-50 to-rose-100
```

### Responsive Breakpoints (Use These Exactly)

```css
/* Mobile */
@media (max-width: 640px) { /* sm */ }

/* Tablet */
@media (min-width: 768px) { /* md */ }

/* Desktop */
@media (min-width: 1024px) { /* lg */ }

/* Large Desktop */
@media (min-width: 1280px) { /* xl */ }
```

### Accessibility Standards (Non-Negotiable)

#### Focus States (Every Interactive Element)
```jsx
className="focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
```

#### ARIA Labels (Every Icon Button)
```jsx
<button aria-label="Play animation">
  <Play />
</button>
```

#### Keyboard Shortcuts (Document Consistently)
```jsx
// Every topic should have this keyboard shortcuts panel
<div className="bg-gray-100 rounded-2xl p-6">
  <h4 className="font-semibold text-gray-800 mb-3">⌨️ Keyboard Shortcuts</h4>
  <div className="space-y-2 text-sm text-gray-600">
    <div className="flex justify-between">
      <span>Play/Pause</span>
      <kbd className="px-2 py-1 bg-white rounded shadow">Space</kbd>
    </div>
    {/* More shortcuts */}
  </div>
</div>
```

### Voice & Tone (Writing Standards)

#### UI Copy Guidelines
**Buttons:**
- "Start Learning" not "Begin" or "Start"
- "Try Again" not "Retry" or "Reset"
- "Next Challenge" not "Continue" or "Proceed"

**Success Messages:**
- "Great job!" or "Excellent!" not "Correct" or "Success"
- "You got it!" not "That's right"
- "Perfect!" not "Good"

**Error Messages:**
- "Not quite - try again!" not "Wrong" or "Incorrect"  
- "Almost there!" not "Error"
- "Let's try a different approach" not "Failed"

**Instructions:**
- Conversational, encouraging, brief
- "Click any node to explore" not "Select node"
- "Drag to rearrange" not "User can drag elements"

### Consistency Checklist

Before implementing ANY topic, verify:

**Visual Consistency:**
- [ ] Uses color palette from design system
- [ ] Uses standard typography scale
- [ ] Uses standard spacing (8px increments)
- [ ] Uses standard border radius
- [ ] Uses standard shadows

**Component Consistency:**
- [ ] Reuses standard button styles
- [ ] Reuses standard card component
- [ ] Reuses standard input fields
- [ ] Uses consistent icon set (lucide-react + emoji)

**Interaction Consistency:**
- [ ] Hover states on all interactive elements
- [ ] Active states on all buttons
- [ ] Standard loading indicators
- [ ] Standard success feedback (confetti + toast)

**Animation Consistency:**
- [ ] Uses standard durations
- [ ] Uses standard easing functions
- [ ] Page entrance animation present
- [ ] Respects reduced motion preference

**Layout Consistency:**
- [ ] Follows standard page layout
- [ ] Uses domain-specific color gradient
- [ ] Progress bar in consistent position
- [ ] Control panel in consistent position

**Content Consistency:**
- [ ] Encouraging, positive tone
- [ ] Consistent button labels
- [ ] Keyboard shortcuts documented
- [ ] Same terminology across topics

### Anti-Patterns to Avoid

**❌ DON'T:**
- Use different shades of blue/green/etc. than defined
- Create custom spacing values (17px, 23px, etc.)
- Use different animation durations arbitrarily
- Mix different icon styles (emoji + FontAwesome + custom)
- Create inconsistent button sizes/styles
- Use different terminology for same actions
- Create one-off component variations
- Skip hover/focus states
- Use different border radius on similar elements

**✅ DO:**
- Reference the design system constantly
- Reuse components from previous topics
- Maintain the same visual weight
- Use the shared component library
- Keep voice and tone consistent
- Test alongside other topics to ensure cohesion

---

## Shared Component Library (Build These First)

Before implementing any topics, create these reusable components in `/frontend/src/components/`:

### Core Components

#### ProgressBar.jsx
```jsx
import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ value, milestones = [], className = '' }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>Progress</span>
        <span className="font-semibold">{Math.round(value)}%</span>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden relative">
        {/* Milestone markers */}
        {milestones.map((milestone, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-0.5 bg-gray-400"
            style={{ left: `${milestone}%` }}
          />
        ))}
        
        {/* Progress fill */}
        <motion.div
          className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      
      {/* Milestone labels */}
      {milestones.length > 0 && (
        <div className="flex justify-between text-xs text-gray-500">
          {milestones.map((milestone, i) => (
            <span key={i} className={value >= milestone ? 'text-primary-600 font-semibold' : ''}>
              {milestone}%
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
```

#### SuccessToast.jsx
```jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SuccessToast = ({ show, message, onClose }) => {
  React.useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);
  
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-4 right-4 z-50 bg-success text-white px-6 py-3 
                     rounded-xl shadow-lg flex items-center gap-3"
        >
          <span className="text-2xl">✓</span>
          <span className="font-semibold">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SuccessToast;
```

#### LoadingSpinner.jsx
```jsx
import React from 'react';

const LoadingSpinner = ({ size = 'md' }) => {
  const sizes = {
    sm: 'h-6 w-6 border-2',
    md: 'h-12 w-12 border-4',
    lg: 'h-16 w-16 border-4',
  };
  
  return (
    <div className="flex items-center justify-center">
      <div className={`animate-spin rounded-full ${sizes[size]} 
                      border-gray-200 border-t-primary-500`}></div>
    </div>
  );
};

export default LoadingSpinner;
```

#### Button.jsx (Standard Button Component)
```jsx
import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  onClick,
  className = '',
  ...props 
}) => {
  const baseStyles = 'font-semibold rounded-xl transition duration-200 active:scale-95';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg transform hover:scale-105',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    danger: 'bg-red-500 text-white hover:bg-red-600',
    success: 'bg-green-500 text-white hover:bg-green-600',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed hover:scale-100' : '';
  
  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
```

#### Card.jsx
```jsx
import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '',
  animate = true,
  delay = 0 
}) => {
  const Component = animate ? motion.div : 'div';
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: 'easeOut' }
  } : {};
  
  return (
    <Component
      {...animationProps}
      className={`bg-white rounded-2xl shadow-xl p-8 ${className}`}
    >
      {children}
    </Component>
  );
};

export default Card;
```

#### KeyboardShortcuts.jsx
```jsx
import React from 'react';

const KeyboardShortcuts = ({ shortcuts }) => {
  return (
    <div className="bg-gray-100 rounded-2xl p-6">
      <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>⌨️</span>
        <span>Keyboard Shortcuts</span>
      </h4>
      <div className="space-y-2 text-sm text-gray-600">
        {shortcuts.map((shortcut, index) => (
          <div key={index} className="flex justify-between items-center">
            <span>{shortcut.action}</span>
            <kbd className="px-2 py-1 bg-white rounded shadow text-xs font-mono">
              {shortcut.key}
            </kbd>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyboardShortcuts;
```

#### DifficultySelector.jsx
```jsx
import React from 'react';

const DifficultySelector = ({ value, onChange, className = '' }) => {
  const levels = ['easy', 'medium', 'hard'];
  
  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-2xl font-bold text-gray-800 mb-4">Difficulty</h3>
      <div className="flex gap-3">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => onChange(level)}
            className={`flex-1 py-3 rounded-xl font-semibold transition duration-200 ${
              value === level
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DifficultySelector;
```

#### StatsCard.jsx
```jsx
import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ stats, gradient = 'from-purple-500 to-pink-500', className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className={`bg-gradient-to-br ${gradient} rounded-2xl shadow-lg p-6 text-white ${className}`}
    >
      <h3 className="text-2xl font-bold mb-4">Your Progress</h3>
      <div className="space-y-3">
        {stats.map((stat, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-white/80">{stat.label}:</span>
            <motion.span 
              className="text-3xl font-bold"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
            >
              {stat.value}
            </motion.span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default StatsCard;
```

### Hook Library

Create these custom hooks in `/frontend/src/hooks/`:

#### useConfetti.js
```jsx
import { useCallback } from 'react';
import confetti from 'canvas-confetti';

export const useConfetti = () => {
  const celebrate = useCallback((options = {}) => {
    const defaults = {
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    };
    
    confetti({ ...defaults, ...options });
  }, []);
  
  const celebrateBig = useCallback(() => {
    const duration = 3000;
    const end = Date.now() + duration;
    
    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#0ea5e9', '#10b981', '#8b5cf6']
      });
      
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#0ea5e9', '#10b981', '#8b5cf6']
      });
      
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    
    frame();
  }, []);
  
  return { celebrate, celebrateBig };
};
```

#### useKeyboardShortcuts.js
```jsx
import { useEffect } from 'react';

export const useKeyboardShortcuts = (shortcuts) => {
  useEffect(() => {
    const handleKeyPress = (event) => {
      // Don't trigger if user is typing in an input
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
      }
      
      const shortcut = shortcuts[event.key.toLowerCase()] || shortcuts[event.code];
      if (shortcut && typeof shortcut === 'function') {
        event.preventDefault();
        shortcut();
      }
    };
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [shortcuts]);
};

// Usage example:
// useKeyboardShortcuts({
//   ' ': togglePlay,        // Space
//   'ArrowRight': stepForward,
//   'ArrowLeft': stepBackward,
//   'r': reset
// });
```

#### useLocalStorage.js
```jsx
import { useState, useEffect } from 'react';

export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };
  
  return [storedValue, setValue];
};
```

### Utility Functions

Create these in `/frontend/src/utils/`:

#### animations.js
```javascript
// Standard animation variants for Framer Motion
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3 }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
  transition: { duration: 0.2, ease: 'easeOut' }
};

export const slideInFromLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

export const slideInFromRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3, ease: 'easeOut' }
};
```

#### constants.js
```javascript
// Design system constants
export const COLORS = {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
  },
  domains: {
    dsa: '#10b981',
    systems: '#f59e0b',
    vim: '#8b5cf6',
    math: '#ec4899',
  },
};

export const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96];

export const ANIMATION_DURATIONS = {
  fast: 0.15,
  normal: 0.2,
  slow: 0.3,
  demo: 0.5,
};

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};
```

---

## File Templates

### React Component Template
```jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * [Approach Name] for [Topic]
 * 
 * Design Philosophy: [Why this approach works]
 * Target Learning Style: [Visual/Kinesthetic/Competitive]
 * Psychological Hooks: [List engagement elements]
 */
const ApproachA = () => {
  const [progress, setProgress] = useState(0);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header with progress */}
        <h1 className="text-4xl font-bold mb-2">[Topic Name]</h1>
        <p className="text-gray-600 mb-6">[One-line description]</p>
        
        {/* Progress bar */}
        <ProgressBar value={progress} className="mb-8" />
        
        {/* Main visualization */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          {/* Your visualization here */}
        </motion.div>
        
        {/* Interactive controls */}
        <div className="mt-8 flex gap-4">
          {/* Control buttons */}
        </div>
      </div>
    </div>
  );
};

export default ApproachA;
```

### Topic README Template
```markdown
# [Topic Name]

## Overview
[2-3 sentence description]

## Prerequisites
- [Prerequisite 1]
- [Prerequisite 2]

## Learning Objectives
- [Objective 1]
- [Objective 2]
- [Objective 3]

## Visualization Approaches

### Approach A: [Name]
**Learning Style:** Visual  
**Description:** [What this shows]  
**Best For:** [Target learner type]  
**Psychological Hooks:** [Engagement elements]

### Approach B: [Name]
**Learning Style:** Kinesthetic  
**Description:** [What this enables]  
**Best For:** [Target learner type]

### Approach C: [Name]
**Learning Style:** Competitive  
**Description:** [What this challenges]  
**Best For:** [Target learner type]

## Design Decisions
- **Animation Library:** [Choice and rationale]
- **Color Palette:** [Choices and accessibility notes]
- **Interaction Pattern:** [Why this works]
- **Difficulty Curve:** [How complexity increases]
```

### FastAPI Preview Route Template
```python
from fastapi import APIRouter
from fastapi.responses import HTMLResponse

router = APIRouter()

@router.get("/preview/{domain}/{topic}", response_class=HTMLResponse)
async def preview_topic(domain: str, topic: str):
    """Preview page showing all 3 approaches with descriptions"""
    return HTMLResponse(content=f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>VieK Preview: {topic}</title>
        <style>
            body {{ font-family: system-ui; padding: 20px; }}
            .approach {{ margin: 20px 0; padding: 20px; border: 1px solid #ddd; }}
        </style>
    </head>
    <body>
        <h1>{topic} - Choose Your Approach</h1>
        
        <div class="approach">
            <h2>Approach A: [Name]</h2>
            <p>[Description]</p>
            <a href="/preview/{domain}/{topic}/a">Launch →</a>
        </div>
        
        <div class="approach">
            <h2>Approach B: [Name]</h2>
            <p>[Description]</p>
            <a href="/preview/{domain}/{topic}/b">Launch →</a>
        </div>
        
        <div class="approach">
            <h2>Approach C: [Name]</h2>
            <p>[Description]</p>
            <a href="/preview/{domain}/{topic}/c">Launch →</a>
        </div>
        
        <hr>
        <a href="/progress">← Back to Progress</a>
    </body>
    </html>
    """)
```

---

## Progress Tracking

After completing each significant milestone, update `PROGRESS.md`:

```markdown
## [YYYY-MM-DD HH:MM] - [Milestone Name]

### ✅ Completed
- [Task 1]
- [Task 2]

### 🚧 In Progress
- [Current task]
- ETA: [Time estimate]

### 🔴 Blocked
- [Blocker description]
- Need: [What's needed to unblock]

### 📝 Design Decisions
- **Decision:** [What you decided]
- **Rationale:** [Why this choice]
- **Alternatives:** [Other options considered]

### 🎯 Next Steps
1. [Next immediate task]
2. [Following task]
3. [After that]

---
```

---

## Domain Expansion Process

When adding a new domain (e.g., System Programming, Vim):

### Step 1: Portal Analysis
Given a portal document (like csdiy.wiki):
1. Read and analyze thoroughly
2. Extract:
   - Domain scope and boundaries
   - Topic list (categorized: Beginner/Intermediate/Advanced)
   - Prerequisite relationships
   - Learning objectives
3. Document in `/docs/portals/[domain]-analysis.md`
4. Identify best starting topic and explain why

### Step 2: Topic Selection
Choose first topic based on:
- Fundamental importance to domain
- Clear visual representation potential
- Good difficulty curve opportunities
- Strong gamification possibilities

### Step 3: Implementation
Follow the 3-approach pattern for each topic

### Step 4: Iteration
After first topic, gather feedback and refine before moving to next

---

## Design Pattern Library

### Animation Timing Guidelines
- **Micro-interactions:** < 300ms (clicks, toggles)
- **Transitions:** 300-500ms (panels, modals)
- **Demonstrations:** 500ms-2s (algorithm steps)
- **Sequences:** 2s+ (complex orchestrations)

### Color Psychology
Use colors purposefully:
- 🔵 Blue: Trust, logic, calm (foundations)
- 🟢 Green: Success, growth, correct
- 🔴 Red: Error, attention needed
- 🟡 Yellow: Highlight, important
- 🟣 Purple: Advanced, creative
- 🟠 Orange: Energy, action

**Always ensure 4.5:1 contrast ratio**

### Difficulty Curve Design
- **Easy:** 1-2 variables, unlimited retries, hints available
- **Medium:** 3-4 variables, delayed feedback, hints cost points
- **Hard:** 5+ variables, discover feedback, no hints, constraints

---

## Quality Checklist

Before marking any topic complete, verify:

### Functionality
- [ ] All 3 approaches work without errors
- [ ] Loads in < 3 seconds
- [ ] Works in Chrome, Firefox, Safari, Edge
- [ ] Mobile responsive

### UX
- [ ] Clear instructions
- [ ] Immediate feedback on interactions
- [ ] Visible progress
- [ ] Gradual difficulty increase
- [ ] Celebrations on success
- [ ] Encouraging on failure

### Accessibility
- [ ] Keyboard navigable
- [ ] ARIA labels present
- [ ] WCAG AA contrast
- [ ] Reduced motion option
- [ ] Screen reader tested

### Gamification
- [ ] 2+ dopamine triggers
- [ ] 1+ serotonin trigger
- [ ] Clear goal/win condition
- [ ] Immediate feedback loop
- [ ] Intrinsic motivation present

### Documentation
- [ ] Topic README complete
- [ ] Design decisions documented
- [ ] Code comments for complex logic
- [ ] PROGRESS.md updated
- [ ] Preview route working

---

## Starting Points by Domain

### Data Structures & Algorithms
**Portal:** https://csdiy.wiki/, https://visualgo.net/  
**First Topic:** Binary Search Trees  
**Why:** Fundamental structure, excellent visual potential, clear difficulty progression

**More Topics:** Arrays, Linked Lists, Hash Tables, Graphs, Sorting Algorithms, Dynamic Programming

### System Programming
**Portal:** https://pages.cs.wisc.edu/~remzi/OSTEP/  
**First Topic:** Process Memory Layout  
**Why:** Visual concept, foundation for understanding systems

**More Topics:** Virtual Memory, File Systems, Concurrency, Scheduling

### Vim
**Portal:** https://www.openvim.com/, vimtutor  
**First Topic:** Modal Editing Fundamentals  
**Why:** Core concept, interactive potential, immediate practice value

**More Topics:** Text Objects, Macros, Buffers/Windows/Tabs

---

## Common Pitfalls to Avoid

### ❌ DON'T:
1. Over-animate (distracting bouncing/spinning)
2. Skip accessibility
3. Make assumptions (always document)
4. Duplicate code (reuse components)
5. Ignore mobile
6. Complex dependencies between topics
7. Skip documentation

### ✅ DO:
1. Start simple, add polish later
2. Progressive enhancement (works without JS)
3. Measure performance
4. Think in reusable components
5. Celebrate small wins
6. Show progress clearly
7. Enable experimentation

---

## Development Commands

```bash
# Start development environment
docker-compose up

# Access services
Frontend: http://localhost:3000
Backend: http://localhost:8000
Progress: http://localhost:8000/progress
Preview: http://localhost:8000/preview

# Hot reload is enabled for both frontend and backend
```

---

## Success Metrics

### Engagement
- Average time on topic: > 5 minutes
- Interaction rate: > 70%
- Return rate (7-day): > 40%

### Learning
- Self-reported understanding: > 4/5
- Quiz pass rate: > 70%
- Retention (7-day): > 60%

### Community
- Arena votes per topic: > 100/month
- Topic requests: > 10/week
- External contributors: > 5 by month 6

---

## Important Notes

1. **Portal Analysis First:** ALWAYS analyze portal docs before implementing any topic
2. **Three Distinct Approaches:** Each must serve a different learning style
3. **Gamification is Key:** Boring = failure. Make it engaging.
4. **Progress Tracking:** Update PROGRESS.md after every significant change
5. **Mobile Matters:** Over 50% of users are on mobile
6. **Accessibility is Non-Negotiable:** Everyone deserves to learn
7. **Performance Matters:** Slow = abandoned

---

## When You're Ready to Start

1. Set up the foundation (Phase 0)
2. Analyze csdiy.wiki for Data Structures & Algorithms
3. Implement Binary Search Trees with 3 approaches
4. Create preview routes
5. Update PROGRESS.md
6. Iterate based on what works

---

## Context for LLM

This is an ambitious open-source project aimed at making knowledge beautiful and interactive. The goal is to eventually cover thousands of topics across dozens of domains, with community contributions and AI-generated visualizations.

The key insight: Different people learn differently. By providing 3 distinct approaches and letting users vote (arena-style), we discover what works best while accommodating diverse learning styles.

Think of it as:
- **Duolingo** (gamification) + **Explorable Explanations** (interaction) + **LLM Arena** (comparison) for all human knowledge

Be creative, make it delightful, and always keep the learner's experience at the center of every decision.

---

**Now build something amazing! 🚀**

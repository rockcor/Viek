# VI (Visualization and Interaction) Types Reference for VieK

This document catalogs all VI types used in the VieK platform, mapped to the theoretical frameworks from the reference papers.

---

## VI Type Classification System

Based on **AI4VIS (Wu et al., 2021)** and **Knowledge Visualization (Meyer/Burkhard, 2008)**

---

## 1. KNOWLEDGE PAGE VI TYPES

### 1.1 Knowledge Tree Overview
| Aspect | Description |
|--------|-------------|
| **VI Category** | MAP (Knowledge Structure Map) |
| **AI4VIS Task** | Querying, Reasoning |
| **Burkhard Function** | Overview, Attention, Coordination |
| **Knowledge Type** | Know-What, Know-Where |
| **Interaction Pattern** | Hover → Highlight, Click → Navigate, Zoom → Detail |

```
Visualization Elements:
├── Central Node: "All Knowledge" (focal point)
├── Domain Nodes: Radial layout around center
├── Topic Nodes: Clustered under domains
├── Connection Lines: Hierarchical relationships
└── Visual Encoding:
    ├── Color: Domain differentiation
    ├── Size: Importance/popularity
    ├── Position: Hierarchical level
    └── Animation: Attention, state changes
```

### 1.2 Search Bar with Suggestions
| Aspect | Description |
|--------|-------------|
| **VI Category** | INTERACTIVE VISUALIZATION |
| **AI4VIS Task** | Querying |
| **Burkhard Function** | Attention, Navigation |
| **Knowledge Type** | Know-Where |
| **Interaction Pattern** | Type → Filter, Select → Navigate |

```
Visualization Elements:
├── Input Field: Query entry point
├── Dropdown Panel: Results display
├── Suggestion Items: Ranked matches
├── Category Tags: Domain labels
└── Visual Encoding:
    ├── Icon: Content type indicator
    ├── Highlight: Match emphasis
    └── Animation: Entry/exit transitions
```

### 1.3 Trending Topics (Hottest Knowledge)
| Aspect | Description |
|--------|-------------|
| **VI Category** | DIAGRAM + IMAGE |
| **AI4VIS Task** | Recommendation, Assessment |
| **Burkhard Function** | Attention, Motivation |
| **Knowledge Type** | Know-What |
| **Interaction Pattern** | Scan → Select, Hover → Preview |

```
Visualization Elements:
├── Topic Cards: Grid layout
├── Stats Display: Learners, ratings, trends
├── Tags: Categorization chips
├── Hot Badge: Popularity indicator
└── Visual Encoding:
    ├── Color: Domain association
    ├── Icon: Trend direction (↑/↓)
    ├── Number: Quantitative metrics
    └── Animation: Entrance stagger
```

---

## 2. ARENA PAGE VI TYPES

### 2.1 Comparison View (Battle Interface)
| Aspect | Description |
|--------|-------------|
| **VI Category** | DIAGRAM (Comparative) |
| **AI4VIS Task** | Comparison, Assessment |
| **Burkhard Function** | Elaboration, New Insights |
| **Knowledge Type** | Know-What, Know-Why |
| **Interaction Pattern** | Compare → Vote → Feedback |

```
Visualization Elements:
├── Side-by-Side Layout: Two approaches
├── Approach Cards: Content containers
├── Vote Buttons: Action triggers
├── Progress Indicator: Session state
└── Visual Encoding:
    ├── Position: Left vs Right comparison
    ├── Border: Selection state
    ├── Animation: Vote confirmation
    └── Color: Winner/loser feedback
```

### 2.2 Standings/Leaderboard
| Aspect | Description |
|--------|-------------|
| **VI Category** | DIAGRAM (Ranked List) |
| **AI4VIS Task** | Assessment, Mining |
| **Burkhard Function** | Recall, Motivation |
| **Knowledge Type** | Know-What |
| **Interaction Pattern** | Scan → Identify patterns |

```
Visualization Elements:
├── Ranked List: Ordered by score
├── Score Display: Numeric value
├── Win/Loss Record: Performance metrics
├── Progress Bars: Visual proportion
└── Visual Encoding:
    ├── Position: Rank indicator
    ├── Color: Performance level (gold/silver/bronze)
    ├── Size: Score magnitude
    └── Icon: Rank badge
```

---

## 3. TOPIC PAGE VI TYPES (e.g., Binary Search Tree)

### 3.1 Approach A: Animated Demo
| Aspect | Description |
|--------|-------------|
| **VI Category** | INTERACTIVE VISUALIZATION + VISION/STORY |
| **AI4VIS Task** | Reasoning, Transformation |
| **Burkhard Function** | Attention, Elaboration |
| **Knowledge Type** | Know-How, Know-Why |
| **Interaction Pattern** | Watch → Understand → Control playback |

```
Visualization Elements:
├── Tree Structure: SVG node-link diagram
├── Animation Timeline: Step progression
├── Highlight States: Current operation
├── Code Panel: Algorithm correspondence
└── Visual Encoding:
    ├── Color: Node state (active/visited/default)
    ├── Motion: Insertion/traversal animation
    ├── Line style: Edge relationships
    └── Timing: Animation pacing
```

### 3.2 Approach B: Interactive Playground
| Aspect | Description |
|--------|-------------|
| **VI Category** | INTERACTIVE VISUALIZATION |
| **AI4VIS Task** | Recommendation (guidance), Reasoning |
| **Burkhard Function** | Elaboration, New Insights |
| **Knowledge Type** | Know-How |
| **Interaction Pattern** | Input → Execute → Observe → Iterate |

```
Visualization Elements:
├── Tree Canvas: Interactive SVG
├── Input Controls: Operation triggers
├── Operation Log: Action history
├── Stats Panel: Tree metrics
└── Visual Encoding:
    ├── Color: Operation type
    ├── Animation: State transitions
    ├── Position: Tree balance
    └── Feedback: Success/error states
```

### 3.3 Approach C: Challenge Mode
| Aspect | Description |
|--------|-------------|
| **VI Category** | INTERACTIVE VISUALIZATION + DIAGRAM |
| **AI4VIS Task** | Assessment |
| **Burkhard Function** | Motivation, Recall |
| **Knowledge Type** | Know-How, Know-What |
| **Interaction Pattern** | Challenge → Attempt → Feedback → Progress |

```
Visualization Elements:
├── Challenge Display: Problem statement
├── Interactive Tree: Solution workspace
├── Timer: Time pressure
├── Score/Progress: Achievement tracking
└── Visual Encoding:
    ├── Color: Correct/incorrect feedback
    ├── Animation: Celebration effects
    ├── Progress: Completion percentage
    └── Difficulty: Visual indicators
```

---

## 4. SHARED COMPONENT VI TYPES

### 4.1 Progress Bar
| VI Category | DIAGRAM (Bar chart, simplified) |
| Function | Recall, Motivation |
| Encoding | Length → Completion, Color → State |

### 4.2 Success Toast
| VI Category | IMAGE (Icon) + TEXT |
| Function | Attention, Motivation |
| Encoding | Color → Success/Error, Animation → Attention |

### 4.3 Stats Card
| VI Category | DIAGRAM (KPI) |
| Function | Recall, Overview |
| Encoding | Number → Metric, Icon → Category |

### 4.4 Difficulty Selector
| VI Category | DIAGRAM (Segmented control) |
| Function | Coordination, Navigation |
| Encoding | Color → Level, Position → Order |

---

## 5. INTERACTION PATTERNS CATALOG

### Navigation Interactions
- **Click to Navigate**: Direct topic access
- **Hover to Preview**: Contextual information
- **Keyboard Shortcuts**: Power user efficiency (⌘K search)

### Exploration Interactions
- **Zoom**: Detail on demand
- **Pan**: Spatial navigation
- **Filter**: Reduce complexity
- **Search**: Direct access

### Manipulation Interactions
- **Drag & Drop**: Direct manipulation (future)
- **Input Values**: Data entry
- **Toggle States**: Binary choices
- **Slider Controls**: Continuous values

### Learning Interactions
- **Play/Pause**: Animation control
- **Step Through**: Discrete progression
- **Reset**: Return to initial state
- **Compare**: Side-by-side analysis

---

## 6. VISUAL ENCODING REFERENCE

### Color Semantics
| Color | Meaning |
|-------|---------|
| Indigo (#6366f1) | Primary action, current |
| Purple (#8b5cf6) | Secondary, hover |
| Emerald (#10b981) | Success, correct |
| Rose (#f43f5e) | Error, incorrect |
| Amber (#f59e0b) | Warning, attention |
| Cyan (#22d3ee) | Info, highlight |

### Animation Purposes
| Animation | Purpose |
|-----------|---------|
| Fade in/out | State changes |
| Scale | Attention, selection |
| Slide | Navigation, entry |
| Spring | Organic feel, engagement |
| Stagger | Sequential reveal |

### Spatial Encoding
| Position | Meaning |
|----------|---------|
| Top | Primary, important |
| Center | Focus, current |
| Left → Right | Time, sequence |
| Top → Bottom | Hierarchy, rank |

---

## 7. FRAMEWORK ALIGNMENT CHECKLIST

### For Each New Feature, Verify:

- [ ] **AI4VIS Task**: Which task(s) does this support?
- [ ] **Burkhard Function**: What knowledge function?
- [ ] **Knowledge Type**: What kind of knowledge?
- [ ] **Recipient Type**: Individual, group, or collaborative?
- [ ] **Complementary**: Does it combine with other VI types?
- [ ] **Progressive Disclosure**: Attention → Detail flow?

---

## References

1. Wu, A. et al. (2021). AI4VIS: Survey on AI Approaches for Data Visualization
2. Meyer, R. (2008). Knowledge Visualization (Burkhard framework)
3. Card, S.K. et al. (1999). Readings in Information Visualization
4. Shneiderman, B. (1996). The Eyes Have It: Visual Information-Seeking Mantra

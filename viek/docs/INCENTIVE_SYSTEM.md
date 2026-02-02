# VieK Incentive System Design

**VieK = Visualize and Interactize Every Knowledge**

## Vision Statement

> **"Learn to become stronger. Equip knowledge. Beat AI. Push the frontier."**

VieK transforms learning from passive consumption into active empowerment. Users don't just learn - they **accumulate power**, **equip abilities**, and ultimately **challenge the boundaries of human knowledge**.

---

## Core Incentive Loop

```
    ┌─────────────────────────────────────────────────────────┐
    │                                                         │
    │   LEARN → EARN → EQUIP → CHALLENGE → DISCOVER → LEARN  │
    │     ↓       ↓      ↓         ↓           ↓              │
    │   Topics  Points  Skills   Beat AI   New Questions      │
    │                                                         │
    └─────────────────────────────────────────────────────────┘
```

---

## 1. Account & Identity System

### User Profile
```
┌────────────────────────────────────────────┐
│  [Avatar]  Username                        │
│            Level 42 Knowledge Explorer     │
│                                            │
│  ⚡ 12,450 XP    💎 2,340 Points           │
│  🔥 15-day Streak                          │
│                                            │
│  ┌─ Equipped Knowledge ─────────────────┐  │
│  │ 🌳 BST Mastery      [████████░░] 80% │  │
│  │ 🔄 Sorting Expert   [██████████] 100%│  │
│  │ 📊 Graph Navigator  [████░░░░░░] 40% │  │
│  └──────────────────────────────────────┘  │
│                                            │
│  Titles: "Algorithm Slayer" "AI Challenger"│
└────────────────────────────────────────────┘
```

### Progression Tiers
| Tier | Title | XP Required | Abilities Unlocked |
|------|-------|-------------|-------------------|
| 1 | Novice Learner | 0 | Basic topics |
| 2 | Knowledge Seeker | 500 | Challenge Mode |
| 3 | Skill Collector | 2,000 | Arena access |
| 4 | Pattern Master | 5,000 | AI Challenge Mode |
| 5 | Knowledge Warrior | 15,000 | Create questions |
| 6 | Frontier Explorer | 50,000 | Research proposals |
| 7 | Boundary Pusher | 100,000 | Unsolved problems |
| 8 | Knowledge Pioneer | 500,000 | Define new concepts |

---

## 2. Points & Currency System

### Point Types

| Currency | Symbol | Earned By | Used For |
|----------|--------|-----------|----------|
| **XP** | ⚡ | All learning activities | Level progression |
| **Points** | 💎 | Challenges, Arena wins | Unlock content, cosmetics |
| **Contribution** | 🌟 | Creating content, solving unsolved | Special recognition |

### XP Earning Activities
```
┌────────────────────────────────────────────────────────┐
│  Activity                          │ XP Earned        │
├────────────────────────────────────┼──────────────────┤
│  Complete Approach A (Watch)       │ +50 XP           │
│  Complete Approach B (Practice)    │ +100 XP          │
│  Complete Approach C (Challenge)   │ +150 XP          │
│  Perfect Score on Challenge        │ +200 XP (bonus)  │
│  Win Arena Vote                    │ +25 XP           │
│  Daily Login                       │ +20 XP           │
│  Streak Multiplier (7 days)        │ 1.5x             │
│  Streak Multiplier (30 days)       │ 2.0x             │
│  Beat AI on a topic                │ +500 XP          │
│  Solve an unsolved question        │ +5000 XP         │
│  Propose accepted new concept      │ +10000 XP        │
└────────────────────────────────────────────────────────┘
```

---

## 3. Knowledge Equipment System

### Concept: Knowledge as Equipment

Like an RPG character equips armor and weapons, VieK users **equip knowledge skills** that grant abilities.

```
┌─────────────────────────────────────────────────────────┐
│                    KNOWLEDGE INVENTORY                   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  [HEAD] Algorithmic Thinking                            │
│         └─ Grants: +20% problem decomposition speed     │
│                                                         │
│  [BODY] Data Structure Mastery                          │
│         └─ Grants: Access to advanced challenges        │
│                                                         │
│  [HANDS] Code Implementation                            │
│         └─ Grants: Playground advanced features         │
│                                                         │
│  [WEAPON] BST Operations                                │
│         └─ Grants: Can challenge AI on BST topics       │
│                                                         │
│  [ACCESSORY] Mathematical Foundations                   │
│         └─ Grants: Unlock Math-heavy topics             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Skill Trees as Equipment Sets

```
                    ┌─────────────┐
                    │  DSA Master │
                    │   Set (5/5) │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
   ┌────┴────┐       ┌─────┴─────┐      ┌────┴────┐
   │  Trees  │       │  Graphs   │      │  DP     │
   │  ████   │       │  ███░     │      │  ██░░   │
   └─────────┘       └───────────┘      └─────────┘
        │
   ┌────┴────┐
   │   BST   │ ← Fully mastered = Equipped
   │ ████████│
   └─────────┘
```

### Set Bonuses
| Set | Pieces | Bonus |
|-----|--------|-------|
| DSA Master | 3/5 | +10% XP on algorithm challenges |
| DSA Master | 5/5 | Unlock "AI Battle: Algorithms" |
| System Sage | 3/4 | Access OS internals topics |
| Math Wizard | 4/6 | Mathematical proofs challenges |
| Full Stack | 5/5 | Build real projects mode |

---

## 4. Beat AI Challenge System

### Philosophy
> Human intelligence has unique strengths. By understanding where humans can outperform AI, users discover the **true value of deep knowledge**.

### AI Challenge Modes

#### Mode 1: Speed Challenge
```
┌─────────────────────────────────────────────┐
│         ⚔️ HUMAN vs AI: BST Operations      │
├─────────────────────────────────────────────┤
│                                             │
│  Question: Insert [5,3,7,1,9] into BST.     │
│            What's the height?               │
│                                             │
│  🧑 Human: ___  (Timer: 15s)               │
│  🤖 AI:    Thinking...                      │
│                                             │
│  [Submit Answer]                            │
│                                             │
└─────────────────────────────────────────────┘
```

**Human Advantages**:
- Pattern recognition intuition
- Edge case awareness from practice
- Creative problem approaches

#### Mode 2: Explanation Challenge
```
┌─────────────────────────────────────────────┐
│      📝 EXPLAIN BETTER THAN AI              │
├─────────────────────────────────────────────┤
│                                             │
│  Topic: Why is BST search O(log n)?         │
│                                             │
│  🤖 AI Explanation:                         │
│  "BST search is O(log n) because each       │
│   comparison eliminates half the tree..."   │
│                                             │
│  🧑 Your Explanation:                       │
│  [Write a better explanation]               │
│                                             │
│  👥 Community votes for better explanation  │
│                                             │
└─────────────────────────────────────────────┘
```

**Human Advantages**:
- Metaphors and analogies
- Emotional connection
- Teaching intuition

#### Mode 3: Creative Problem
```
┌─────────────────────────────────────────────┐
│      🎨 CREATIVE CHALLENGE                  │
├─────────────────────────────────────────────┤
│                                             │
│  Design a data structure that:              │
│  - O(1) insert                              │
│  - O(1) delete                              │
│  - O(1) random access                       │
│                                             │
│  🤖 AI Solution: [Standard approach]        │
│  🧑 Your Solution: [Be creative!]           │
│                                             │
│  Innovation Score: Based on novelty         │
│                                             │
└─────────────────────────────────────────────┘
```

**Human Advantages**:
- Novel combinations
- Real-world constraints awareness
- "Thinking outside the box"

### AI Battle Leaderboard
```
┌─────────────────────────────────────────────┐
│        🏆 AI CHALLENGERS HALL OF FAME       │
├─────────────────────────────────────────────┤
│  1. 🥇 AlgoMaster      - Beat AI 156 times  │
│  2. 🥈 CodeNinja       - Beat AI 142 times  │
│  3. 🥉 TreeHugger      - Beat AI 138 times  │
│  ...                                        │
│  🧑 You: Rank #47      - Beat AI 23 times   │
└─────────────────────────────────────────────┘
```

---

## 5. Frontier Discovery System

### Philosophy
> The greatest incentive: **contribute to human knowledge itself**.

### Tier 1: Solve Unsolved Questions

```
┌─────────────────────────────────────────────────────────┐
│           🔬 UNSOLVED QUESTIONS BOARD                   │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  [HOT] Can we sort in O(n) without knowing range?       │
│        Status: Open | Attempts: 234 | Reward: 5000 XP   │
│                                                         │
│  [NEW] Is there a BST variant with O(1) rebalance?      │
│        Status: Open | Attempts: 12 | Reward: 3000 XP    │
│                                                         │
│  [SOLVED ✓] Optimal BST for skewed distributions        │
│        Solved by: @TreeMaster on 2026-01-15             │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Tier 2: Raise New Questions

```
┌─────────────────────────────────────────────────────────┐
│           💡 PROPOSE A QUESTION                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Your Question:                                         │
│  [What if we combined BST with hash tables?]            │
│                                                         │
│  Category: Data Structures                              │
│  Difficulty: Advanced                                   │
│                                                         │
│  Why is this interesting?                               │
│  [Could provide O(1) average with O(log n) worst...]    │
│                                                         │
│  [Submit for Review]                                    │
│                                                         │
│  If accepted: +1000 XP + "Question Pioneer" badge       │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Tier 3: Define New Concepts

```
┌─────────────────────────────────────────────────────────┐
│           🌟 CONCEPT PROPOSAL                           │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  Concept Name: "Adaptive BST"                           │
│                                                         │
│  Definition:                                            │
│  A BST that restructures based on access patterns...    │
│                                                         │
│  Formal Specification:                                  │
│  [Mathematical definition]                              │
│                                                         │
│  Example Implementation:                                │
│  [Code or pseudocode]                                   │
│                                                         │
│  Comparison with existing:                              │
│  [How it differs from Splay Trees, etc.]               │
│                                                         │
│  [Submit for Peer Review]                               │
│                                                         │
│  If accepted: +10000 XP + Named after you!              │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Knowledge Frontier Map
```
            ┌─────────────────────────────────────────────┐
            │           HUMAN KNOWLEDGE FRONTIER          │
            │                                             │
            │    Known ████████████████░░░░░░ Unknown     │
            │                         ↑                   │
            │                    You are here             │
            │                                             │
            │  Recent Discoveries:                        │
            │  • "Quantum Sort" by @QuantumCoder          │
            │  • "Graph Neural BST" by @MLEngineer        │
            │  • "Distributed Consensus Tree" by @SysArch │
            │                                             │
            └─────────────────────────────────────────────┘
```

---

## 6. Psychological Hooks Integration

### Mapped to 72 Effects

| Effect | Implementation |
|--------|---------------|
| **Flow Theory** | Difficulty adapts to keep challenge optimal |
| **Dopamine Loop** | Points, XP, unlocks provide constant rewards |
| **Zeigarnik Effect** | "Incomplete sets" drive completion |
| **Serotonin** | Leaderboards, titles, recognition |
| **Curiosity** | "Beat AI" mystery, frontier unknown |
| **Loss Aversion** | Streak protection, saved progress |
| **Endowment Effect** | "Your" equipped knowledge feels valuable |
| **Social Proof** | "X users learned this", "Y beat AI" |
| **Peak-End Rule** | Celebration on AI defeat, discoveries |
| **Maslow's Hierarchy** | Self-actualization through frontier contribution |

---

## 7. Implementation Roadmap

### Phase 1: Foundation
- [ ] User authentication system
- [ ] Basic XP and Points tracking
- [ ] Profile page with progress

### Phase 2: Equipment System
- [ ] Knowledge inventory UI
- [ ] Skill trees with mastery levels
- [ ] Set bonuses for completed trees

### Phase 3: AI Challenges
- [ ] Speed challenge mode
- [ ] Explanation challenge with voting
- [ ] AI Battle leaderboard

### Phase 4: Frontier Features
- [ ] Unsolved questions board
- [ ] Question proposal system
- [ ] Peer review for concepts
- [ ] Frontier visualization

---

## Summary

**VieK Incentive Pillars:**

```
         LEARN            COMPETE           DISCOVER
           │                 │                  │
     ┌─────┴─────┐     ┌─────┴─────┐     ┌─────┴─────┐
     │ Equip     │     │ Beat AI   │     │ Push      │
     │ Knowledge │     │ Challenges│     │ Frontier  │
     └───────────┘     └───────────┘     └───────────┘
           │                 │                  │
           └─────────────────┴──────────────────┘
                           │
                    ┌──────┴──────┐
                    │   MEANING   │
                    │             │
                    │ "I'm not    │
                    │  just       │
                    │  learning,  │
                    │  I'm        │
                    │  growing."  │
                    └─────────────┘
```

> **"Knowledge is not just information. It's equipment. It's power. It's your contribution to humanity's frontier."**

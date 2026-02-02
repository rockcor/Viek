# Knowledge Visualization

**Author:** Robert Meyer

**Source:** https://www.medien.ifi.lmu.de/lehre/ws0809/hs/docs/meyer.pdf

**Year:** 2008 (University of Munich)

---

## Abstract

Knowledge Visualization is a relatively new field of research that focuses on the creation and transfer of knowledge by visualizations with and without the help of computers. It is ought to be a mediator between different disciplines. This paper gives an overview of the concept of Knowledge Visualization, especially regarding the definition of Remo A. Burkhard.

---

## Key Definitions

### Data → Information → Knowledge Hierarchy

```
┌─────────────────────────────────────────────────────────┐
│  KNOWLEDGE                                              │
│  "Information cognitively processed and integrated      │
│   into existing human knowledge structure"              │
│  (Inside the brain)                                     │
├─────────────────────────────────────────────────────────┤
│  INFORMATION                                            │
│  "Data that has been interpreted/processed,             │
│   contains meaning, answers who/what/where/why/when"    │
│  (Outside the brain)                                    │
├─────────────────────────────────────────────────────────┤
│  DATA                                                   │
│  "Symbols and facts, isolated and not interpreted"      │
│  (No meaning of itself)                                 │
└─────────────────────────────────────────────────────────┘
```

### Knowledge Visualization Definition (Burkhard)
> "Examines the use of visual representations to improve the transfer and creation of knowledge between at least two persons."

---

## Seven Types of Knowledge Visualization (VI Types)

### 1. SKETCH
- **Description**: Simple drawings for key features and main ideas
- **Purpose**: Quick visualization, debatable, stimulates creativity
- **Interaction**: Group reflections, brainstorming
- **VieK Application**: Quick concept exploration, whiteboard mode

### 2. DIAGRAM
- **Description**: Abstract, schematic representations
- **Purpose**: Display relationships, reduce complexity, amplify cognition
- **Examples**: Bar charts, pie charts, Gantt diagrams, process diagrams
- **VieK Application**: Algorithm visualization, performance comparisons

### 3. MAP
- **Description**: Present entities on different scales, 2D from 3D
- **Purpose**: Overview + detail, structure information, establish common story
- **Subtypes**:
  - **Knowledge Maps**: Guide to repositories/sources
  - **Concept Maps**: Node-link meaningful relationships
- **VieK Application**: Knowledge tree, topic relationships, learning paths

### 4. IMAGE
- **Description**: Renderings, photographs, paintings
- **Purpose**: Address emotions, inspire, motivate, visual metaphors
- **VieK Application**: Topic illustrations, engagement elements

### 5. OBJECT
- **Description**: Physical/3D models
- **Purpose**: Multiple perspectives, attract recipients, foster learning
- **VieK Application**: 3D data structure visualizations, interactive models

### 6. INTERACTIVE VISUALIZATION
- **Description**: Computer-based, explore/control/manipulate data
- **Purpose**: Fascinate recipients, enable collaboration, create insights
- **VieK Application**: Core approach - BST playground, animations

### 7. VISIONS / STORIES
- **Description**: Non-physical, imaginary mental visualizations
- **Purpose**: Transfer knowledge across time/space, establish shared vision
- **VieK Application**: Learning narratives, gamification stories

---

## Knowledge Visualization Framework (Burkhard)

### Four Perspectives

| Perspective | Types | Description |
|-------------|-------|-------------|
| **Function Type** | Coordination, Attention, Recall, Motivation, Elaboration, New Insights | What should be achieved |
| **Knowledge Type** | Know-What, Know-How, Know-Why, Know-Where, Know-Who | Content to transfer |
| **Recipient Type** | Individual, Group, Organization, Network | Target audience |
| **Visualization Type** | Sketch, Diagram, Map, Image, Object, Interactive, Vision | Transport medium |

### Knowledge Visualization Model

```
┌──────────────┐     ┌─────────────────────────┐     ┌──────────────┐
│   SENDER     │     │    VISUAL MEDIUM        │     │   RECEIVER   │
│              │     │                         │     │              │
│  Mental      │────▶│  1. Catch Attention     │────▶│  Mental      │
│  Model       │     │  2. Illustrate Context  │     │  Model       │
│              │     │  3. Show Overview       │     │              │
│              │◀────│  4. Provide Options     │◀────│              │
│              │     │  5. Present Details     │     │              │
└──────────────┘     └─────────────────────────┘     └──────────────┘
                              │
                              ▼
                     Feedback Loop
```

---

## Comparison: Information Visualization vs Knowledge Visualization

| Aspect | Information Visualization | Knowledge Visualization |
|--------|--------------------------|------------------------|
| **Goal** | Computer apps on large data for insights | Visual representations for knowledge transfer |
| **Benefit** | Improves data access/exploration | Augments knowledge-intensive processes |
| **Content** | Explicit data, facts, numbers | Experiences, insights, assumptions |
| **Recipients** | Individuals | Individuals, groups, collaborative |
| **Means** | Computer-supported only | Computer + non-computer methods |
| **Contribution** | Innovation-oriented (technical) | Solution-oriented (apply to problems) |

---

## Knowledge Map Types (Eppler)

1. **Knowledge Source Maps**: Structure population of experts
2. **Knowledge Asset Maps**: Qualify existing knowledge stock
3. **Knowledge Structure Maps**: Outline global architecture of domain
4. **Knowledge Application Maps**: Show knowledge for process stages
5. **Knowledge Development Maps**: Depict stages to develop competence

---

## Periodic Table of Visualization Methods

Classification dimensions:
- **Groups** (Application area): Data, Information, Concept, Metaphor, Strategy, Compound
- **Periods** (Complexity): Low to High
- **Properties**: 
  - Task (Detail/Overview/Both)
  - Cognitive process (Convergent/Divergent)
  - Information type (Structure/Process)

---

## Relevance to VieK Project

### Direct Applications

| VieK Feature | VI Type | Framework Aspect |
|--------------|---------|------------------|
| Knowledge Tree | Map (Knowledge Map) | Know-What, Overview |
| BST Playground | Interactive Visualization | Know-How, Elaboration |
| Arena Voting | Diagram + Interactive | Comparison, New Insights |
| Learning Approaches | Multiple Complementary | All function types |
| Progress Tracking | Diagram | Know-Where, Motivation |
| Topic Cards | Image + Map | Attention, Know-What |

### Design Principles from Paper

1. **Complementary Visualizations**: Use different VI types for different stages
2. **Progressive Disclosure**: Attention → Context → Overview → Options → Details
3. **Feedback Loops**: Allow receiver to request clarification
4. **Reduce Cognitive Load**: Externalize knowledge through visualization
5. **Address Multiple Knowledge Types**: Cover What/How/Why/Where/Who

---

## Key References

- Burkhard, R.A. (2005) - Knowledge Visualization dissertation
- Eppler, M.J. (2004) - Knowledge Communication
- Novak, J.D. & Gowin, D.B. (1985) - Learning How to Learn
- Card, S.K. et al. (1999) - Information Visualization

---

## Tags
`#knowledge-visualization` `#visual-learning` `#knowledge-transfer` `#concept-maps` `#VieK-reference`

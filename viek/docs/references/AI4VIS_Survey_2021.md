# AI4VIS: Survey on Artificial Intelligence Approaches for Data Visualization

**Authors:** Aoyu Wu, Yun Wang, Xinhuan Shu, Dominik Moritz, Weiwei Cui, Haidong Zhang, Dongmei Zhang, and Huamin Qu

**Source:** https://arxiv.org/pdf/2102.01330

**Year:** 2021

---

## Abstract

Visualizations themselves have become a data format. Akin to other data formats such as text and images, visualizations are increasingly created, stored, shared, and (re-)used with artificial intelligence (AI) techniques. This survey probes the underlying vision of formalizing visualizations as an emerging data format and reviews the recent advance in applying AI techniques to visualization data (AI4VIS).

---

## Key VI (Visualization and Interaction) Types Identified

### 1. Visualization Data Formats
- **Graphics** (Raster/Vector): Natural and expressive content format
- **Programs** (Imperative/Declarative): Retain information to construct visualization
- **Hybrid**: Combine benefits of both graphics and programs

### 2. Seven Core AI4VIS Tasks

| Task | Description | VI Application |
|------|-------------|----------------|
| **Transformation** | Convert visualization data between modalities (e.g., graphics ↔ program) | Reverse engineering, chart recognition |
| **Assessment** | Measure absolute/relative quality of visualizations | Scoring, ranking, quality metrics |
| **Comparison** | Estimate similarity/difference between visualizations | Distance-based, difference-based metrics |
| **Querying** | Find relevant visualizations from collections | Search engines, retrieval systems |
| **Reasoning** | Interpret visualizations to derive high-level information | Visual QA, chart summarization, perceptual learning |
| **Recommendation** | Automate visualization creation | Data/encoding/hybrid recommendation |
| **Mining** | Discover insights from visualization databases | Design patterns, data patterns |

### 3. Feature Representations for ML

| Category | Engineering | Learning |
|----------|-------------|----------|
| **Graphics** | Image descriptors, element positions, styles | CNN, autoencoder |
| **Program** | Parameters, communicative signals, design rules | Autoencoder |
| **Text** | Statistical models (TF-IDF, bag-of-words) | Embedding models |
| **Data** | Statistics, one-hot vectors | Autoencoder |

### 4. Visualization Goals

```
┌─────────────────────────────────────────────────────────┐
│                    AI4VIS Goals                         │
├─────────────────────────────────────────────────────────┤
│  Visualization Generation                               │
│    ├── Data-based generation                           │
│    ├── Anchor-based generation                         │
│    ├── Design-based generation                         │
│    └── Context-based generation                        │
├─────────────────────────────────────────────────────────┤
│  Visualization Enhancement                              │
│    ├── Retargeting                                     │
│    ├── Summarization                                   │
│    ├── Question Answering                              │
│    └── Adding Interactions                             │
├─────────────────────────────────────────────────────────┤
│  Visualization Analysis                                 │
│    ├── Retrieval                                       │
│    ├── Mining                                          │
│    └── Visual Analytics                                │
└─────────────────────────────────────────────────────────┘
```

### 5. Internal Representations

- **Logic Programming**: Express specifications as logical facts (e.g., Draco)
- **Relational Programming**: Visualizations as database queries
- **Set-theoretic Programming**: Charts as sets of visual elements

---

## Relevance to VieK Project

### Knowledge Visualization Applications
1. **Interactive Tree/Graph**: Knowledge domain exploration
2. **Animated Transitions**: Learning state changes
3. **Comparison Views**: Arena voting interface
4. **Progressive Disclosure**: Overview → Detail navigation
5. **Visual Encoding**: Color, position, size for data representation

### Recommended VI Patterns for VieK
- Use **multiple coordinated views** for complex knowledge
- Implement **brushing and linking** for exploration
- Apply **semantic zoom** for knowledge hierarchies
- Support **query-by-example** for knowledge search
- Enable **collaborative annotation** for knowledge creation

---

## Key Citations

1. Card, S.K. et al. (1999) - Readings in information visualization
2. Moritz, D. et al. (2018) - Draco: Formalizing visualization design knowledge
3. Hu, K. et al. (2019) - VizML: Machine learning for visualization
4. Satyanarayan, A. et al. (2016) - Vega-Lite grammar

---

## Tags
`#visualization` `#AI` `#machine-learning` `#data-visualization` `#survey` `#VieK-reference`

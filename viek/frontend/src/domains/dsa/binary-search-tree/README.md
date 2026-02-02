# Binary Search Trees

## Overview

A Binary Search Tree (BST) is a tree data structure where each node has at most two children (left and right), with the property that all values in the left subtree are smaller than the node's value, and all values in the right subtree are larger.

BSTs enable efficient searching, insertion, and deletion operations with average time complexity of O(log n).

## Prerequisites

- **Arrays**: Understanding of basic data storage
- **Recursion**: Many BST operations use recursive approaches

## Learning Objectives

After completing this topic, you will be able to:

1. Understand the BST property and why it enables efficient operations
2. Implement the insert operation correctly
3. Implement the search operation and understand its efficiency
4. Implement the delete operation (including all three cases)
5. Perform tree traversals (in-order, pre-order, post-order)

## Visualization Approaches

### Approach A: Animated Demonstration

**Learning Style:** Visual  
**Description:** Watch step-by-step animations showing how nodes are inserted, searched, and deleted in a BST. Includes playback controls to pause, rewind, and adjust speed.  
**Best For:** Learners who benefit from seeing the process unfold  
**Psychological Hooks:**
- Progress tracking through animation steps
- Immediate visual feedback
- Difficulty levels with increasingly complex trees

### Approach B: Interactive Playground

**Learning Style:** Kinesthetic  
**Description:** Build your own BST by inserting nodes, searching for values, and deleting nodes. See the tree update in real-time with an operation log.  
**Best For:** Learners who need hands-on experience  
**Psychological Hooks:**
- Direct manipulation of the tree
- Operation history for learning from actions
- Statistics tracking (insertions, searches, deletions)

### Approach C: Challenge Mode

**Learning Style:** Competitive  
**Description:** Test your BST knowledge with timed challenges. Progress through levels with increasing difficulty, earn points, and compete for high scores.  
**Best For:** Learners motivated by goals and competition  
**Psychological Hooks:**
- Progressive difficulty (10 levels)
- Time pressure for engagement
- Points and achievements system
- Leaderboard competition

## Design Decisions

- **Animation Library:** Framer Motion for smooth, spring-based animations
- **Color Palette:** Green domain color (#10b981) with semantic highlighting for operations
- **Interaction Pattern:** Direct manipulation with immediate visual feedback
- **Difficulty Curve:** 
  - Easy: 5 nodes, simple operations
  - Medium: 7 nodes, more complex scenarios
  - Hard: 15+ nodes, all operation types

## Operations Covered

1. **Insert**: Add a new node while maintaining BST property
2. **Search**: Find a node by value, following the BST path
3. **Delete**: Remove a node (leaf, one child, two children cases)
4. **Traversal**: In-order, pre-order, post-order

## Time Complexity

| Operation | Average | Worst Case |
|-----------|---------|------------|
| Search    | O(log n)| O(n)       |
| Insert    | O(log n)| O(n)       |
| Delete    | O(log n)| O(n)       |

Note: Worst case occurs when tree becomes a linked list (e.g., inserting sorted values).

## Related Topics

- **AVL Trees**: Self-balancing BST
- **Red-Black Trees**: Another self-balancing variant
- **B-Trees**: Used in databases and file systems

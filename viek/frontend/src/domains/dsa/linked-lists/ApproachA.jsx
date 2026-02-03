/**
 * @fileoverview Linked Lists - Approach A: Animated Demonstration with Code Tracing
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE VISUALIZATION + VISION/STORY + CODE TRACE
 * 
 * Features:
 * - Step-by-step node operations visualization
 * - Line-by-line code execution highlighting
 * - Practical knowledge about real-world implementations
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  RotateCcw, 
  SkipForward,
  Plus,
  Trash2,
  Search,
  Code2,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  RotateCw
} from 'lucide-react';

// Code definitions with line descriptions
const OPERATIONS = {
  insertHead: {
    name: 'Insert at Head',
    color: 'from-cyan-500 to-blue-500',
    code: `def insert_head(self, value):
    new_node = Node(value)
    new_node.next = self.head
    self.head = new_node
    self.size += 1`,
    codeLines: [
      { line: 0, text: 'def insert_head(self, value):', desc: 'Function definition' },
      { line: 1, text: '    new_node = Node(value)', desc: 'Create new node with value' },
      { line: 2, text: '    new_node.next = self.head', desc: 'Point new node to current head' },
      { line: 3, text: '    self.head = new_node', desc: 'Update head to new node' },
      { line: 4, text: '    self.size += 1', desc: 'Increment list size' },
    ],
    practical: {
      realWorld: 'Browser history (back button), undo operations in editors',
      pythonEquiv: 'collections.deque.appendleft() - O(1)',
      bestUseCase: 'Stack implementation, most recent items first',
      hardwareNotes: 'Single pointer update - excellent cache behavior for this operation'
    }
  },
  insertTail: {
    name: 'Insert at Tail',
    color: 'from-purple-500 to-pink-500',
    code: `def insert_tail(self, value):
    new_node = Node(value)
    if not self.head:
        self.head = new_node
        return
    current = self.head
    while current.next:
        current = current.next
    current.next = new_node
    self.size += 1`,
    codeLines: [
      { line: 0, text: 'def insert_tail(self, value):', desc: 'Function definition' },
      { line: 1, text: '    new_node = Node(value)', desc: 'Create new node' },
      { line: 2, text: '    if not self.head:', desc: 'Check if list is empty' },
      { line: 3, text: '        self.head = new_node', desc: 'Set as head if empty' },
      { line: 4, text: '        return', desc: 'Early return' },
      { line: 5, text: '    current = self.head', desc: 'Start at head' },
      { line: 6, text: '    while current.next:', desc: 'Traverse to last node' },
      { line: 7, text: '        current = current.next', desc: 'Move to next node' },
      { line: 8, text: '    current.next = new_node', desc: 'Link last node to new node' },
      { line: 9, text: '    self.size += 1', desc: 'Increment size' },
    ],
    practical: {
      realWorld: 'Queue implementation, append operations',
      pythonEquiv: 'list.append() - O(1) amortized, deque.append() - O(1)',
      bestUseCase: 'FIFO queues, maintaining order of insertion',
      hardwareNotes: 'O(n) traversal without tail pointer; keep tail pointer for O(1)'
    }
  },
  delete: {
    name: 'Delete Node',
    color: 'from-red-500 to-orange-500',
    code: `def delete(self, value):
    if not self.head:
        return False
    if self.head.value == value:
        self.head = self.head.next
        return True
    current = self.head
    while current.next:
        if current.next.value == value:
            current.next = current.next.next
            return True
        current = current.next
    return False`,
    codeLines: [
      { line: 0, text: 'def delete(self, value):', desc: 'Delete node by value' },
      { line: 1, text: '    if not self.head:', desc: 'Check if list empty' },
      { line: 2, text: '        return False', desc: 'Nothing to delete' },
      { line: 3, text: '    if self.head.value == value:', desc: 'Check if head matches' },
      { line: 4, text: '        self.head = self.head.next', desc: 'Remove head node' },
      { line: 5, text: '        return True', desc: 'Deletion successful' },
      { line: 6, text: '    current = self.head', desc: 'Start traversal' },
      { line: 7, text: '    while current.next:', desc: 'Iterate through list' },
      { line: 8, text: '        if current.next.value == value:', desc: 'Found node to delete' },
      { line: 9, text: '            current.next = current.next.next', desc: 'Skip the node' },
      { line: 10, text: '            return True', desc: 'Deletion successful' },
      { line: 11, text: '        current = current.next', desc: 'Move to next' },
      { line: 12, text: '    return False', desc: 'Value not found' },
    ],
    practical: {
      realWorld: 'LRU cache eviction, removing items from playlists',
      pythonEquiv: 'list.remove() - O(n), deque doesn\'t support O(1) arbitrary deletion',
      bestUseCase: 'When frequent deletions from middle are needed',
      hardwareNotes: 'No shifting required unlike arrays; just pointer update'
    }
  },
  reverse: {
    name: 'Reverse List',
    color: 'from-emerald-500 to-teal-500',
    code: `def reverse(self):
    prev = None
    current = self.head
    while current:
        next_node = current.next
        current.next = prev
        prev = current
        current = next_node
    self.head = prev`,
    codeLines: [
      { line: 0, text: 'def reverse(self):', desc: 'Reverse the list in-place' },
      { line: 1, text: '    prev = None', desc: 'Initialize previous pointer' },
      { line: 2, text: '    current = self.head', desc: 'Start at head' },
      { line: 3, text: '    while current:', desc: 'Iterate through list' },
      { line: 4, text: '        next_node = current.next', desc: 'Save next node' },
      { line: 5, text: '        current.next = prev', desc: 'Reverse the link' },
      { line: 6, text: '        prev = current', desc: 'Move prev forward' },
      { line: 7, text: '        current = next_node', desc: 'Move current forward' },
      { line: 8, text: '    self.head = prev', desc: 'Update head to new front' },
    ],
    practical: {
      realWorld: 'String reversal, palindrome checking, reversing number digits',
      pythonEquiv: 'list[::-1] or list.reverse() - O(n)',
      bestUseCase: 'Classic interview question, understanding pointer manipulation',
      hardwareNotes: 'In-place O(1) space; excellent for memory-constrained systems'
    }
  },
  detectCycle: {
    name: 'Detect Cycle (Floyd\'s)',
    color: 'from-amber-500 to-yellow-500',
    code: `def has_cycle(self):
    if not self.head:
        return False
    slow = self.head
    fast = self.head
    while fast and fast.next:
        slow = slow.next       # Move 1 step
        fast = fast.next.next  # Move 2 steps
        if slow == fast:
            return True        # Cycle found!
    return False               # No cycle`,
    codeLines: [
      { line: 0, text: 'def has_cycle(self):', desc: 'Floyd\'s cycle detection' },
      { line: 1, text: '    if not self.head:', desc: 'Empty list check' },
      { line: 2, text: '        return False', desc: 'No cycle in empty list' },
      { line: 3, text: '    slow = self.head', desc: 'Slow pointer (tortoise)' },
      { line: 4, text: '    fast = self.head', desc: 'Fast pointer (hare)' },
      { line: 5, text: '    while fast and fast.next:', desc: 'Traverse while possible' },
      { line: 6, text: '        slow = slow.next       # Move 1 step', desc: 'Slow moves one node' },
      { line: 7, text: '        fast = fast.next.next  # Move 2 steps', desc: 'Fast moves two nodes' },
      { line: 8, text: '        if slow == fast:', desc: 'Pointers meet?' },
      { line: 9, text: '            return True        # Cycle found!', desc: 'Cycle detected!' },
      { line: 10, text: '    return False               # No cycle', desc: 'Fast reached end - no cycle' },
    ],
    practical: {
      realWorld: 'Detecting infinite loops, memory leak detection, deadlock detection',
      pythonEquiv: 'No built-in - must implement (common interview question)',
      bestUseCase: 'Validating linked list integrity, debugging infinite loops',
      hardwareNotes: 'O(1) space complexity - no hash set needed, just two pointers'
    }
  }
};

// Practical knowledge about linked lists
const PRACTICAL_KNOWLEDGE = {
  realWorld: [
    'Operating system memory allocation (free lists)',
    'Browser back/forward navigation history',
    'Music player playlists (previous/next)',
    'Undo/redo functionality in applications',
    'Hash table collision handling (chaining)',
    'LRU Cache implementation (with hash map)',
  ],
  pythonUsage: {
    package: 'No built-in linked list in Python stdlib',
    alternatives: [
      { name: 'collections.deque', desc: 'Doubly linked list - O(1) ends' },
      { name: 'list', desc: 'Dynamic array - O(1) end, O(n) start' },
      { name: 'llist', desc: 'pip install llist - actual linked list' },
    ],
    note: 'Python lists are dynamic arrays, not linked lists!'
  },
  vsArrays: {
    linkedList: ['O(1) insertion/deletion at known position', 'Dynamic size', 'No contiguous memory needed', 'Extra memory for pointers'],
    array: ['O(1) random access', 'Cache-friendly', 'Less memory overhead', 'Fixed or costly resize'],
  }
};

// Linked list node class
class ListNode {
  constructor(value, id) {
    this.value = value;
    this.next = null;
    this.id = id;
  }
}

// Generate operations with steps
function* insertHeadGenerator(list, value, nodeId) {
  yield { list: [...list], line: 0, message: `Insert ${value} at head`, highlight: [] };
  
  const newNode = { value, id: nodeId, next: null };
  yield { list: [...list], line: 1, message: `Create new node with value ${value}`, newNode, highlight: [] };
  
  if (list.length > 0) {
    newNode.nextId = list[0].id;
    yield { list: [...list], line: 2, message: `Point new node to current head (${list[0].value})`, newNode, highlight: [list[0].id] };
  }
  
  const newList = [newNode, ...list.map(n => ({ ...n }))];
  yield { list: newList, line: 3, message: `Update head to new node`, highlight: [nodeId] };
  
  yield { list: newList, line: 4, message: `Size is now ${newList.length}`, highlight: [], done: true };
}

function* insertTailGenerator(list, value, nodeId) {
  yield { list: [...list], line: 0, message: `Insert ${value} at tail`, highlight: [] };
  
  const newNode = { value, id: nodeId, next: null };
  yield { list: [...list], line: 1, message: `Create new node with value ${value}`, newNode, highlight: [] };
  
  if (list.length === 0) {
    yield { list: [...list], line: 2, message: `List is empty`, highlight: [] };
    const newList = [newNode];
    yield { list: newList, line: 3, message: `Set as head`, highlight: [nodeId], done: true };
    return;
  }
  
  yield { list: [...list], line: 5, message: `Start at head`, highlight: [list[0].id] };
  
  for (let i = 0; i < list.length - 1; i++) {
    yield { list: [...list], line: 6, message: `Node ${list[i].value} has next`, highlight: [list[i].id] };
    yield { list: [...list], line: 7, message: `Move to next node`, highlight: [list[i + 1].id] };
  }
  
  yield { list: [...list], line: 6, message: `Node ${list[list.length - 1].value} is last (no next)`, highlight: [list[list.length - 1].id] };
  
  const newList = [...list.map(n => ({ ...n })), newNode];
  yield { list: newList, line: 8, message: `Link last node to new node`, highlight: [nodeId], done: true };
}

function* deleteGenerator(list, value) {
  yield { list: [...list], line: 0, message: `Delete node with value ${value}`, highlight: [] };
  
  if (list.length === 0) {
    yield { list: [...list], line: 1, message: `List is empty`, highlight: [] };
    yield { list: [...list], line: 2, message: `Nothing to delete`, highlight: [], done: true };
    return;
  }
  
  if (list[0].value === value) {
    yield { list: [...list], line: 3, message: `Head value matches ${value}`, highlight: [list[0].id], deleting: list[0].id };
    const newList = list.slice(1).map(n => ({ ...n }));
    yield { list: newList, line: 4, message: `Remove head node`, highlight: newList.length > 0 ? [newList[0].id] : [], done: true };
    return;
  }
  
  yield { list: [...list], line: 6, message: `Start at head`, highlight: [list[0].id] };
  
  for (let i = 0; i < list.length - 1; i++) {
    yield { list: [...list], line: 7, message: `Check next node`, highlight: [list[i].id, list[i + 1].id] };
    
    if (list[i + 1].value === value) {
      yield { list: [...list], line: 8, message: `Found ${value}!`, highlight: [list[i + 1].id], deleting: list[i + 1].id };
      const newList = [...list.slice(0, i + 1), ...list.slice(i + 2)].map(n => ({ ...n }));
      yield { list: newList, line: 9, message: `Skip the node (update pointer)`, highlight: [list[i].id], done: true };
      return;
    }
    
    yield { list: [...list], line: 11, message: `Move to next`, highlight: [list[i + 1].id] };
  }
  
  yield { list: [...list], line: 12, message: `Value ${value} not found`, highlight: [], done: true };
}

function* reverseGenerator(list) {
  yield { list: [...list], line: 0, message: `Reverse the list`, highlight: [] };
  
  if (list.length === 0) {
    yield { list: [...list], line: 8, message: `List is empty, nothing to reverse`, highlight: [], done: true };
    return;
  }
  
  let workingList = list.map(n => ({ ...n }));
  let prevIndex = -1;
  let currentIndex = 0;
  
  yield { list: workingList, line: 1, message: `Initialize prev = None`, highlight: [], prevIndex };
  yield { list: workingList, line: 2, message: `current = head (${workingList[0].value})`, highlight: [workingList[0].id], currentIndex };
  
  const reversedList = [];
  const originalIds = workingList.map(n => n.id);
  
  while (currentIndex < workingList.length) {
    yield { list: workingList, line: 3, message: `current exists`, highlight: [originalIds[currentIndex]], currentIndex, prevIndex };
    
    const nextIndex = currentIndex + 1;
    if (nextIndex < workingList.length) {
      yield { list: workingList, line: 4, message: `Save next = ${workingList[nextIndex].value}`, highlight: [originalIds[nextIndex]], currentIndex, nextIndex };
    } else {
      yield { list: workingList, line: 4, message: `Save next = None`, highlight: [], currentIndex };
    }
    
    yield { list: workingList, line: 5, message: `Reverse: ${workingList[currentIndex].value}.next = ${prevIndex >= 0 ? workingList[prevIndex].value : 'None'}`, highlight: [originalIds[currentIndex]], currentIndex, prevIndex, reversing: true };
    
    reversedList.unshift({ ...workingList[currentIndex] });
    
    yield { list: workingList, line: 6, message: `prev = ${workingList[currentIndex].value}`, highlight: [originalIds[currentIndex]], prevIndex: currentIndex };
    
    prevIndex = currentIndex;
    currentIndex = nextIndex;
    
    if (currentIndex < workingList.length) {
      yield { list: workingList, line: 7, message: `current = ${workingList[currentIndex].value}`, highlight: [originalIds[currentIndex]], currentIndex };
    }
  }
  
  yield { list: reversedList, line: 8, message: `Update head to ${reversedList[0].value}`, highlight: [reversedList[0].id], done: true };
}

function* detectCycleGenerator(list, hasCycle = false, cycleStart = 2) {
  // For demo purposes, we'll simulate both scenarios
  yield { list: [...list], line: 0, message: `Detect cycle using Floyd's algorithm`, highlight: [] };
  
  if (list.length === 0) {
    yield { list: [...list], line: 1, message: `Empty list - checking head`, highlight: [] };
    yield { list: [...list], line: 2, message: `No cycle in empty list`, highlight: [], done: true, result: false };
    return;
  }
  
  yield { list: [...list], line: 3, message: `Initialize slow pointer at head (${list[0].value})`, highlight: [list[0].id], slow: 0 };
  yield { list: [...list], line: 4, message: `Initialize fast pointer at head (${list[0].value})`, highlight: [list[0].id], slow: 0, fast: 0 };
  
  let slow = 0;
  let fast = 0;
  let step = 0;
  const maxSteps = hasCycle ? list.length * 2 : list.length;
  
  while (step < maxSteps && fast < list.length && (hasCycle || fast + 1 < list.length)) {
    yield { list: [...list], line: 5, message: `Check: fast(${list[fast]?.value}) and fast.next exist`, highlight: [], slow, fast };
    
    // Move slow one step
    const oldSlow = slow;
    slow = (slow + 1) % (hasCycle ? list.length : list.length + 1);
    if (slow >= list.length) break;
    
    yield { 
      list: [...list], 
      line: 6, 
      message: `Slow moves: ${list[oldSlow].value} → ${list[slow].value}`, 
      highlight: [list[slow].id], 
      slow, 
      fast,
      slowPath: true
    };
    
    // Move fast two steps
    const oldFast = fast;
    fast = (fast + 2) % (hasCycle ? list.length : list.length + 2);
    if (fast >= list.length && !hasCycle) {
      yield { 
        list: [...list], 
        line: 10, 
        message: `Fast pointer reached end - No cycle!`, 
        highlight: [], 
        slow, 
        fast: list.length - 1,
        done: true,
        result: false
      };
      return;
    }
    fast = Math.min(fast, list.length - 1);
    
    yield { 
      list: [...list], 
      line: 7, 
      message: `Fast moves: ${list[oldFast].value} → ${list[fast].value}`, 
      highlight: [list[fast].id], 
      slow, 
      fast,
      fastPath: true
    };
    
    // Check if they meet (cycle detection)
    if (slow === fast && hasCycle) {
      yield { 
        list: [...list], 
        line: 8, 
        message: `slow == fast at ${list[slow].value}!`, 
        highlight: [list[slow].id], 
        slow, 
        fast,
        meeting: true
      };
      yield { 
        list: [...list], 
        line: 9, 
        message: `🔄 CYCLE DETECTED at node ${list[slow].value}!`, 
        highlight: [list[slow].id], 
        slow, 
        fast,
        done: true,
        result: true
      };
      return;
    }
    
    yield { 
      list: [...list], 
      line: 8, 
      message: `slow(${list[slow].value}) != fast(${list[fast].value}), continue...`, 
      highlight: [list[slow].id, list[fast].id], 
      slow, 
      fast 
    };
    
    step++;
  }
  
  yield { 
    list: [...list], 
    line: 10, 
    message: `Fast pointer reached end - No cycle!`, 
    highlight: [], 
    done: true,
    result: false
  };
}

// Visualization component
function LinkedListVisualizer({ list, state, operationKey }) {
  const op = OPERATIONS[operationKey];
  
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-sm">{op?.name || 'Linked List'}</h4>
        <span className="text-xs text-gray-500">Nodes: {list.length}</span>
      </div>
      
      <div className="flex items-center gap-2 min-h-[120px] overflow-x-auto pb-2">
        {state?.newNode && !list.find(n => n.id === state.newNode.id) && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center"
          >
            <div className="relative">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-500/30 to-green-600/30 border-2 border-green-500 flex items-center justify-center font-bold text-lg">
                {state.newNode.value}
              </div>
              <span className="absolute -top-2 -right-2 text-xs bg-green-500 text-white px-2 py-0.5 rounded-full">new</span>
            </div>
            <motion.div
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-8 h-0.5 bg-green-500"
            />
          </motion.div>
        )}
        
        {list.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-500 text-sm">
            Empty List - Head → NULL
          </div>
        ) : (
          <>
            <span className="text-xs text-gray-500 mr-2">Head →</span>
            {list.map((node, index) => {
              const isHighlighted = state?.highlight?.includes(node.id);
              const isDeleting = state?.deleting === node.id;
              const isCurrent = state?.currentIndex === index;
              const isPrev = state?.prevIndex === index;
              const isSlow = state?.slow === index;
              const isFast = state?.fast === index;
              const isMeeting = state?.meeting && isSlow && isFast;
              
              return (
                <motion.div
                  key={node.id}
                  layout
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: isDeleting ? 0.3 : 1, 
                    scale: isDeleting ? 0.8 : (isMeeting ? 1.1 : 1),
                    y: isHighlighted ? -8 : 0
                  }}
                  exit={{ opacity: 0, scale: 0 }}
                  className="flex items-center"
                >
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center font-bold text-lg transition-all
                      ${isMeeting ? 'bg-gradient-to-br from-amber-500/50 to-red-500/50 border-2 border-amber-400 animate-pulse' :
                        isSlow && isFast ? 'bg-gradient-to-br from-blue-500/30 to-purple-500/30 border-2 border-purple-400' :
                        isSlow ? 'bg-gradient-to-br from-blue-500/30 to-blue-600/30 border-2 border-blue-400' :
                        isFast ? 'bg-gradient-to-br from-purple-500/30 to-purple-600/30 border-2 border-purple-400' :
                        isHighlighted ? 'bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border-2 border-cyan-400' : 
                        isDeleting ? 'bg-red-500/20 border-2 border-red-500' :
                        'bg-white/10 border border-white/20'}`}
                    >
                      {node.value}
                    </div>
                    {isCurrent && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs bg-cyan-500 text-white px-2 py-0.5 rounded-full">cur</span>
                    )}
                    {isPrev && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs bg-purple-500 text-white px-2 py-0.5 rounded-full">prev</span>
                    )}
                    {isSlow && !isFast && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">slow</span>
                    )}
                    {isFast && !isSlow && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs bg-purple-500 text-white px-2 py-0.5 rounded-full">fast</span>
                    )}
                    {isSlow && isFast && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full animate-bounce">both!</span>
                    )}
                  </div>
                  {index < list.length - 1 ? (
                    <motion.div 
                      className={`w-8 flex items-center justify-center ${state?.reversing && isCurrent ? 'text-orange-500' : 'text-gray-500'}`}
                      animate={state?.reversing && isCurrent ? { rotateY: 180 } : {}}
                    >
                      →
                    </motion.div>
                  ) : (
                    <span className="ml-2 text-xs text-gray-500">→ NULL</span>
                  )}
                </motion.div>
              );
            })}
          </>
        )}
      </div>
      
      {/* Status message */}
      {state?.message && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-center"
        >
          <span className="px-3 py-1 rounded-full text-xs bg-cyan-500/20 text-cyan-300">
            {state.message}
          </span>
        </motion.div>
      )}
      
      {state?.done && (
        <div className="mt-3 text-center">
          <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400">
            ✓ Operation Complete!
          </span>
        </div>
      )}
    </div>
  );
}

// Python syntax highlighter
function highlightPython(code, isActive, accentColor = 'cyan') {
  if (!code) return null;
  
  const keywords = ['def', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'and', 'or', 'not', 'True', 'False', 'None', 'class', 'import', 'from', 'as', 'try', 'except', 'finally', 'with', 'lambda', 'pass', 'break', 'continue', 'yield', 'global', 'nonlocal', 'assert', 'raise', 'is'];
  const builtins = ['len', 'range', 'print', 'int', 'str', 'float', 'list', 'dict', 'set', 'tuple', 'sum', 'min', 'max', 'abs', 'sorted', 'reversed', 'enumerate', 'zip', 'map', 'filter', 'any', 'all', 'isinstance', 'type'];
  
  const parts = [];
  let current = '';
  let inString = false;
  let stringChar = '';
  
  for (let i = 0; i < code.length; i++) {
    const char = code[i];
    
    if (char === '#' && !inString) {
      if (current) parts.push({ type: 'code', text: current });
      parts.push({ type: 'comment', text: code.slice(i) });
      break;
    }
    
    if ((char === '"' || char === "'") && !inString) {
      if (current) parts.push({ type: 'code', text: current });
      current = char;
      inString = true;
      stringChar = char;
    } else if (inString && char === stringChar) {
      current += char;
      parts.push({ type: 'string', text: current });
      current = '';
      inString = false;
    } else {
      current += char;
    }
  }
  
  if (current) parts.push({ type: inString ? 'string' : 'code', text: current });
  
  return parts.map((part, partIndex) => {
    if (part.type === 'string') {
      return <span key={partIndex} className="text-green-400">{part.text}</span>;
    }
    if (part.type === 'comment') {
      return <span key={partIndex} className="text-gray-500 italic">{part.text}</span>;
    }
    
    const tokens = [];
    const regex = /(\s+|[^\s\w]|\w+)/g;
    let match;
    while ((match = regex.exec(part.text)) !== null) {
      tokens.push(match[0]);
    }
    
    const activeColor = accentColor === 'cyan' ? 'text-cyan-300' : 'text-orange-300';
    const activeColorLight = accentColor === 'cyan' ? 'text-cyan-200' : 'text-orange-200';
    
    return tokens.map((token, tokenIndex) => {
      const trimmed = token.trim();
      if (/^\d+$/.test(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className="text-amber-400">{token}</span>;
      if (keywords.includes(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className="text-purple-400 font-semibold">{token}</span>;
      if (builtins.includes(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className="text-cyan-400">{token}</span>;
      if (/^\w+$/.test(trimmed) && tokens[tokenIndex + 1] === '(') return <span key={`${partIndex}-${tokenIndex}`} className="text-blue-400">{token}</span>;
      if (/^[+\-*/%=<>!&|^~:,\[\](){}\.]+$/.test(token)) return <span key={`${partIndex}-${tokenIndex}`} className={isActive ? activeColor : "text-gray-500"}>{token}</span>;
      if (/^\w+$/.test(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className={isActive ? activeColorLight : "text-gray-300"}>{token}</span>;
      return <span key={`${partIndex}-${tokenIndex}`}>{token}</span>;
    });
  });
}

// Code panel component
function CodePanel({ operation, currentLine }) {
  const op = OPERATIONS[operation];
  if (!op) return null;
  
  return (
    <div className="rounded-xl bg-gray-900 border border-white/10 overflow-hidden">
      <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex items-center gap-2">
        <Code2 size={16} className="text-cyan-400" />
        <span className="text-sm font-medium">{op.name}</span>
      </div>
      <div className="p-4 font-mono text-sm max-h-[400px] overflow-y-auto">
        {op.codeLines.map((codeLine, index) => {
          const isActive = currentLine === codeLine.line;
          return (
            <motion.div
              key={index}
              animate={{
                backgroundColor: isActive ? 'rgba(34, 211, 238, 0.1)' : 'transparent',
                borderLeftColor: isActive ? '#22d3ee' : 'transparent',
              }}
              className="flex items-start gap-4 py-1 px-2 -mx-2 border-l-2 transition-colors"
            >
              <span className="text-gray-600 w-6 text-right select-none">{codeLine.line}</span>
              <pre className={`flex-1 whitespace-pre ${isActive ? 'text-cyan-300' : 'text-gray-400'}`}>
                {highlightPython(codeLine.text, isActive, 'cyan')}
              </pre>
              {isActive && codeLine.desc && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-cyan-500 text-xs whitespace-nowrap"
                >
                  ← {codeLine.desc}
                </motion.span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// Practical knowledge panel
function PracticalPanel({ operation }) {
  const [expanded, setExpanded] = useState(false);
  const op = OPERATIONS[operation];
  
  return (
    <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-3 flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <Lightbulb size={16} className="text-amber-400" />
          <span className="font-medium text-sm">Practical Knowledge</span>
        </div>
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3 text-sm">
              {op?.practical && (
                <>
                  <div>
                    <span className="text-gray-500">Real-world use:</span>
                    <p className="text-gray-300">{op.practical.realWorld}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Python equivalent:</span>
                    <p className="text-cyan-400 font-mono text-xs">{op.practical.pythonEquiv}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Best use case:</span>
                    <p className="text-gray-300">{op.practical.bestUseCase}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Hardware notes:</span>
                    <p className="text-gray-400 text-xs">{op.practical.hardwareNotes}</p>
                  </div>
                </>
              )}
              
              <div className="pt-2 border-t border-white/10">
                <span className="text-gray-500">General Linked List Uses:</span>
                <ul className="mt-1 space-y-1">
                  {PRACTICAL_KNOWLEDGE.realWorld.slice(0, 4).map((use, i) => (
                    <li key={i} className="text-gray-400 text-xs flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-cyan-500"></span>
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ApproachA({ onBack }) {
  const [list, setList] = useState([
    { value: 5, id: 'node-1' },
    { value: 12, id: 'node-2' },
    { value: 8, id: 'node-3' },
    { value: 3, id: 'node-4' }
  ]);
  const [operation, setOperation] = useState('insertHead');
  const [inputValue, setInputValue] = useState('7');
  const [isPlaying, setIsPlaying] = useState(false);
  const [state, setState] = useState(null);
  const [speed, setSpeed] = useState(1000);
  const [nodeIdCounter, setNodeIdCounter] = useState(5);
  
  const generatorRef = useRef(null);
  const intervalRef = useRef(null);
  
  const startOperation = useCallback(() => {
    const value = parseInt(inputValue) || Math.floor(Math.random() * 20) + 1;
    
    switch (operation) {
      case 'insertHead':
        generatorRef.current = insertHeadGenerator(list, value, `node-${nodeIdCounter}`);
        setNodeIdCounter(prev => prev + 1);
        break;
      case 'insertTail':
        generatorRef.current = insertTailGenerator(list, value, `node-${nodeIdCounter}`);
        setNodeIdCounter(prev => prev + 1);
        break;
      case 'delete':
        generatorRef.current = deleteGenerator(list, value);
        break;
      case 'reverse':
        generatorRef.current = reverseGenerator(list);
        break;
      case 'detectCycle':
        // Demo with simulated cycle detection (no actual cycle)
        generatorRef.current = detectCycleGenerator(list, false);
        break;
      default:
        return;
    }
    
    setIsPlaying(true);
  }, [list, operation, inputValue, nodeIdCounter]);
  
  const step = useCallback(() => {
    if (!generatorRef.current) return;
    
    const result = generatorRef.current.next();
    
    if (result.done) {
      setIsPlaying(false);
      generatorRef.current = null;
    } else {
      setState(result.value);
      if (result.value.list) {
        setList(result.value.list);
      }
      if (result.value.done) {
        setIsPlaying(false);
        generatorRef.current = null;
      }
    }
  }, []);
  
  useEffect(() => {
    if (isPlaying && generatorRef.current) {
      intervalRef.current = setInterval(step, speed);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed, step]);
  
  const reset = () => {
    setIsPlaying(false);
    generatorRef.current = null;
    setState(null);
    setList([
      { value: 5, id: 'node-1' },
      { value: 12, id: 'node-2' },
      { value: 8, id: 'node-3' },
      { value: 3, id: 'node-4' }
    ]);
    setNodeIdCounter(5);
  };
  
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-semibold">Linked Lists - Watch & Learn</h1>
              <p className="text-sm text-gray-400">Animated demonstration with code tracing</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Controls */}
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <select
            value={operation}
            onChange={(e) => setOperation(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-800 border border-white/10 text-white [&>option]:bg-gray-800 [&>option]:text-white"
          >
            {Object.entries(OPERATIONS).map(([key, op]) => (
              <option key={key} value={key} className="bg-gray-800 text-white">{op.name}</option>
            ))}
          </select>
          
          {operation !== 'reverse' && (
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Value"
              className="w-24 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white"
            />
          )}
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => isPlaying ? setIsPlaying(false) : startOperation()}
              disabled={isPlaying && !generatorRef.current}
              className="p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>
            <button
              onClick={step}
              disabled={isPlaying || !generatorRef.current}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
            >
              <SkipForward size={20} />
            </button>
            <button
              onClick={reset}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <RotateCcw size={20} />
            </button>
          </div>
          
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm text-gray-400">Speed:</span>
            <input
              type="range"
              min="200"
              max="2000"
              step="100"
              value={2200 - speed}
              onChange={(e) => setSpeed(2200 - parseInt(e.target.value))}
              className="w-24"
            />
          </div>
        </div>

        {/* Main visualization grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Visualization */}
          <div className="space-y-4">
            <LinkedListVisualizer 
              list={list} 
              state={state} 
              operationKey={operation}
            />
            <PracticalPanel operation={operation} />
          </div>
          
          {/* Code panel */}
          <CodePanel 
            operation={operation} 
            currentLine={state?.line}
          />
        </div>
      </main>
    </div>
  );
}

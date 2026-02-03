/**
 * @fileoverview Sorting Algorithms - Approach A: Animated Comparison with Code Execution
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE VISUALIZATION + VISION/STORY + CODE TRACE
 * 
 * Features:
 * - Side-by-side algorithm visualization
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
  Shuffle,
  Zap,
  Code2,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  ExternalLink
} from 'lucide-react';

// Algorithm definitions with code and metadata
const ALGORITHMS = {
  bubble: {
    name: 'Bubble Sort',
    color: 'from-red-500 to-orange-500',
    description: 'Repeatedly swaps adjacent elements if they are in wrong order',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
    codeLines: [
      { line: 0, text: 'def bubble_sort(arr):', desc: 'Function definition' },
      { line: 1, text: '    n = len(arr)', desc: 'Get array length' },
      { line: 2, text: '    for i in range(n - 1):', desc: 'Outer loop: n-1 passes' },
      { line: 3, text: '        for j in range(n - i - 1):', desc: 'Inner loop: compare adjacent pairs' },
      { line: 4, text: '            if arr[j] > arr[j + 1]:', desc: 'Compare adjacent elements' },
      { line: 5, text: '                arr[j], arr[j + 1] = arr[j + 1], arr[j]', desc: 'Swap if out of order' },
      { line: 6, text: '    return arr', desc: 'Return sorted array' },
    ],
    practical: {
      realWorld: 'Rarely used in practice due to O(n²) complexity',
      pythonEquiv: null,
      bestUseCase: 'Educational purposes, tiny arrays, or nearly sorted data with early termination optimization',
      hardwareNotes: 'Poor cache performance due to many swaps; branch prediction suffers from random comparisons'
    }
  },
  insertion: {
    name: 'Insertion Sort',
    color: 'from-green-500 to-emerald-500',
    description: 'Builds sorted array one element at a time by insertion',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    code: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
    codeLines: [
      { line: 0, text: 'def insertion_sort(arr):', desc: 'Function definition' },
      { line: 1, text: '    for i in range(1, len(arr)):', desc: 'Start from 2nd element' },
      { line: 2, text: '        key = arr[i]', desc: 'Store element to insert' },
      { line: 3, text: '        j = i - 1', desc: 'Start comparing from left' },
      { line: 4, text: '        while j >= 0 and arr[j] > key:', desc: 'Find insertion position' },
      { line: 5, text: '            arr[j + 1] = arr[j]', desc: 'Shift element right' },
      { line: 6, text: '            j -= 1', desc: 'Move to next position' },
      { line: 7, text: '        arr[j + 1] = key', desc: 'Insert at correct position' },
      { line: 8, text: '    return arr', desc: 'Return sorted array' },
    ],
    practical: {
      realWorld: 'Used as part of Timsort for small subarrays (<64 elements)',
      pythonEquiv: 'Used internally by Python\'s sorted() and list.sort()',
      bestUseCase: 'Small arrays, nearly sorted data, online sorting (streaming data)',
      hardwareNotes: 'Excellent cache locality due to sequential access; low overhead makes it faster than O(n log n) algorithms for small n'
    }
  },
  quick: {
    name: 'Quick Sort',
    color: 'from-blue-500 to-cyan-500',
    description: 'Divides array using a pivot, recursively sorts partitions',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    stable: false,
    code: `def quick_sort(arr, low, high):
    if low < high:
        pivot = arr[high]
        i = low - 1
        for j in range(low, high):
            if arr[j] < pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
        arr[i + 1], arr[high] = arr[high], arr[i + 1]
        pi = i + 1
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)`,
    codeLines: [
      { line: 0, text: 'def quick_sort(arr, low, high):', desc: 'Recursive function with bounds' },
      { line: 1, text: '    if low < high:', desc: 'Base case check' },
      { line: 2, text: '        pivot = arr[high]', desc: 'Choose last element as pivot' },
      { line: 3, text: '        i = low - 1', desc: 'Index of smaller element' },
      { line: 4, text: '        for j in range(low, high):', desc: 'Partition loop' },
      { line: 5, text: '            if arr[j] < pivot:', desc: 'Compare with pivot' },
      { line: 6, text: '                i += 1', desc: 'Increment smaller index' },
      { line: 7, text: '                arr[i], arr[j] = arr[j], arr[i]', desc: 'Swap to left partition' },
      { line: 8, text: '        arr[i + 1], arr[high] = arr[high], arr[i + 1]', desc: 'Place pivot in position' },
      { line: 9, text: '        pi = i + 1', desc: 'Partition index' },
      { line: 10, text: '        quick_sort(arr, low, pi - 1)', desc: 'Sort left partition' },
      { line: 11, text: '        quick_sort(arr, pi + 1, high)', desc: 'Sort right partition' },
    ],
    practical: {
      realWorld: 'C stdlib qsort(), Java Arrays.sort() for primitives',
      pythonEquiv: null,
      bestUseCase: 'General-purpose sorting, when average case matters more than worst case',
      hardwareNotes: 'Good cache performance due to in-place partitioning; tail recursion optimization reduces stack usage; pivot selection strategies (median-of-three) avoid worst case'
    }
  },
  merge: {
    name: 'Merge Sort',
    color: 'from-purple-500 to-pink-500',
    description: 'Divides array in half, recursively sorts and merges',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    code: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
    codeLines: [
      { line: 0, text: 'def merge_sort(arr):', desc: 'Main recursive function' },
      { line: 1, text: '    if len(arr) <= 1:', desc: 'Base case: single element' },
      { line: 2, text: '        return arr', desc: 'Already sorted' },
      { line: 3, text: '    mid = len(arr) // 2', desc: 'Find middle index' },
      { line: 4, text: '    left = merge_sort(arr[:mid])', desc: 'Recursively sort left half' },
      { line: 5, text: '    right = merge_sort(arr[mid:])', desc: 'Recursively sort right half' },
      { line: 6, text: '    return merge(left, right)', desc: 'Merge sorted halves' },
      { line: 7, text: '', desc: '' },
      { line: 8, text: 'def merge(left, right):', desc: 'Merge two sorted arrays' },
      { line: 9, text: '    # Compare and merge elements', desc: 'Two-pointer technique' },
    ],
    practical: {
      realWorld: 'Used as part of Timsort, external sorting (files too large for memory)',
      pythonEquiv: 'Used internally by Python\'s sorted() and list.sort()',
      bestUseCase: 'When stable sort needed, linked lists, external sorting, parallel processing',
      hardwareNotes: 'Predictable O(n log n) but requires O(n) extra memory; excellent for parallel implementations; used in external sorting due to sequential access patterns'
    }
  }
};

// Timsort practical knowledge
const TIMSORT_INFO = {
  name: 'Timsort',
  description: 'Python\'s built-in sorting algorithm (since 2002)',
  package: 'Built into Python: sorted() and list.sort()',
  author: 'Tim Peters',
  design: [
    'Hybrid of Merge Sort + Insertion Sort',
    'Identifies naturally occurring "runs" (sorted subsequences)',
    'Uses Insertion Sort for small runs (< 64 elements)',
    'Merges runs using optimized merge with galloping mode',
    'Adaptive: O(n) for already sorted data'
  ],
  hardwareOptimizations: [
    'Minrun size (32-64) chosen to fit in CPU cache',
    'Galloping mode reduces comparisons for partially sorted data',
    'Memory allocation reused across merges',
    'Branch prediction friendly due to run detection'
  ],
  complexity: {
    best: 'O(n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)'
  },
  usedBy: ['Python sorted()', 'Python list.sort()', 'Java Arrays.sort() for objects', 'Android', 'Swift']
};

function generateArray(size = 12) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 80) + 20);
}

// Python syntax highlighter
function highlightPython(code, isActive) {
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
    if (part.type === 'string') return <span key={partIndex} className="text-green-400">{part.text}</span>;
    if (part.type === 'comment') return <span key={partIndex} className="text-gray-500 italic">{part.text}</span>;
    
    const tokens = [];
    const regex = /(\s+|[^\s\w]|\w+)/g;
    let match;
    while ((match = regex.exec(part.text)) !== null) tokens.push(match[0]);
    
    return tokens.map((token, tokenIndex) => {
      const trimmed = token.trim();
      if (/^\d+$/.test(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className="text-amber-400">{token}</span>;
      if (keywords.includes(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className="text-purple-400 font-semibold">{token}</span>;
      if (builtins.includes(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className="text-cyan-400">{token}</span>;
      if (/^\w+$/.test(trimmed) && tokens[tokenIndex + 1] === '(') return <span key={`${partIndex}-${tokenIndex}`} className="text-blue-400">{token}</span>;
      if (/^[+\-*/%=<>!&|^~:,\[\](){}\.]+$/.test(token)) return <span key={`${partIndex}-${tokenIndex}`} className={isActive ? "text-yellow-300" : "text-gray-500"}>{token}</span>;
      if (/^\w+$/.test(trimmed)) return <span key={`${partIndex}-${tokenIndex}`} className={isActive ? "text-yellow-200" : "text-gray-300"}>{token}</span>;
      return <span key={`${partIndex}-${tokenIndex}`}>{token}</span>;
    });
  });
}

// Code panel component
function CodePanel({ algorithm, currentLine, isPlaying }) {
  const algo = ALGORITHMS[algorithm];
  
  return (
    <div className="rounded-xl bg-gray-900 border border-white/10 overflow-hidden">
      <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex items-center gap-2">
        <Code2 size={16} className="text-gray-400" />
        <span className="text-sm font-medium">{algo.name} - Python</span>
      </div>
      <div className="p-4 font-mono text-sm overflow-x-auto max-h-[400px] overflow-y-auto">
        {algo.codeLines.map((line, idx) => {
          const isActive = currentLine === idx;
          return (
            <div
              key={idx}
              className={`flex items-start gap-3 px-2 py-1 rounded transition-all duration-200 ${
                isActive 
                  ? 'bg-yellow-500/20 border-l-2 border-yellow-500' 
                  : 'border-l-2 border-transparent'
              }`}
            >
              <span className="text-gray-600 w-6 text-right select-none">{idx + 1}</span>
              <pre className={`flex-1 whitespace-pre ${isActive ? 'text-yellow-300' : 'text-gray-300'}`}>
                {highlightPython(line.text, isActive)}
              </pre>
              {isActive && line.desc && (
                <span className="text-xs text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded whitespace-nowrap">
                  {line.desc}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Practical knowledge panel
function PracticalKnowledgePanel({ algorithm, showTimsort, setShowTimsort }) {
  const algo = ALGORITHMS[algorithm];
  
  return (
    <div className="space-y-4">
      {/* Algorithm practical info */}
      <div className="rounded-xl bg-white/5 border border-white/10 p-4">
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <Lightbulb size={16} className="text-yellow-400" />
          Practical Knowledge: {algo.name}
        </h4>
        
        <div className="space-y-3 text-sm">
          <div>
            <span className="text-gray-500">Real-world usage:</span>
            <p className="text-gray-300">{algo.practical.realWorld}</p>
          </div>
          
          {algo.practical.pythonEquiv && (
            <div>
              <span className="text-gray-500">Python equivalent:</span>
              <p className="text-cyan-400 font-mono">{algo.practical.pythonEquiv}</p>
            </div>
          )}
          
          <div>
            <span className="text-gray-500">Best use case:</span>
            <p className="text-gray-300">{algo.practical.bestUseCase}</p>
          </div>
          
          <div>
            <span className="text-gray-500">Hardware considerations:</span>
            <p className="text-gray-300">{algo.practical.hardwareNotes}</p>
          </div>
          
          <div className="flex gap-4 text-xs">
            <span className="px-2 py-1 rounded bg-white/5">
              Stable: <span className={algo.stable ? 'text-green-400' : 'text-red-400'}>
                {algo.stable ? 'Yes' : 'No'}
              </span>
            </span>
            <span className="px-2 py-1 rounded bg-white/5">
              Space: <span className="text-purple-400">{algo.spaceComplexity}</span>
            </span>
          </div>
        </div>
      </div>
      
      {/* Timsort section */}
      <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 overflow-hidden">
        <button
          onClick={() => setShowTimsort(!showTimsort)}
          className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🐍</span>
            <span className="font-medium">Python's sorted() - How It Really Works</span>
          </div>
          {showTimsort ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        
        <AnimatePresence>
          {showTimsort && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-cyan-500/20"
            >
              <div className="p-4 space-y-4 text-sm">
                <div>
                  <h5 className="font-semibold text-cyan-400 mb-1">{TIMSORT_INFO.name}</h5>
                  <p className="text-gray-400">{TIMSORT_INFO.description}</p>
                  <code className="block mt-2 px-3 py-2 rounded bg-gray-900 text-green-400">
                    # This is what runs when you call:<br/>
                    sorted(my_list)  # or<br/>
                    my_list.sort()
                  </code>
                </div>
                
                <div>
                  <h5 className="text-gray-400 mb-2">Algorithm Design:</h5>
                  <ul className="space-y-1">
                    {TIMSORT_INFO.design.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <span className="text-cyan-400 mt-1">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h5 className="text-gray-400 mb-2">Hardware Optimizations:</h5>
                  <ul className="space-y-1">
                    {TIMSORT_INFO.hardwareOptimizations.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-300">
                        <span className="text-yellow-400 mt-1">⚡</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs text-gray-500">Also used by:</span>
                  {TIMSORT_INFO.usedBy.map((platform, i) => (
                    <span key={i} className="px-2 py-0.5 text-xs rounded bg-white/5 text-gray-400">
                      {platform}
                    </span>
                  ))}
                </div>
                
                <a
                  href="https://github.com/python/cpython/blob/main/Objects/listsort.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 text-xs"
                >
                  Read Tim Peters' original description
                  <ExternalLink size={12} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Visualization component with zoom support for Quick Sort
function SortingVisualizer({ array, state, algorithmKey, maxHeight = 180 }) {
  const maxValue = Math.max(...array);
  const algo = ALGORITHMS[algorithmKey];
  const focusRange = state?.focusRange;
  const isZoomed = focusRange && algorithmKey === 'quick';
  
  const getBarColor = (index) => {
    if (state?.sorted?.includes(index)) return 'bg-green-500';
    if (state?.pivotPlaced === index) return 'bg-green-500';
    if (state?.swapping?.includes(index)) return 'bg-red-500';
    if (state?.comparing?.includes(index)) return 'bg-yellow-500';
    if (state?.pivot === index) return 'bg-purple-500';
    if (state?.merged === index) return 'bg-cyan-500';
    return 'bg-gradient-to-t ' + algo.color;
  };
  
  const isInFocus = (index) => {
    if (!focusRange) return true;
    return index >= focusRange[0] && index <= focusRange[1];
  };
  
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium text-sm">{algo.name}</h4>
        <div className="flex items-center gap-2 text-xs">
          {isZoomed && (
            <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 mr-2">
              🔍 Focus: [{focusRange[0]}...{focusRange[1]}]
            </span>
          )}
          <span className="text-gray-500">Time:</span>
          <span className="text-purple-400 font-mono">{algo.timeComplexity.average}</span>
        </div>
      </div>
      
      <div className="flex items-end justify-center gap-1 h-[180px] relative">
        {array.map((value, index) => {
          const inFocus = isInFocus(index);
          const barWidth = isZoomed ? (inFocus ? 'w-8' : 'w-3') : 'w-6';
          const opacity = isZoomed && !inFocus ? 'opacity-30' : 'opacity-100';
          const scale = isZoomed && inFocus ? 1.1 : 1;
          
          return (
            <motion.div
              key={index}
              className={`${barWidth} rounded-t ${getBarColor(index)} transition-all duration-300 ${opacity}`}
              initial={{ height: 0 }}
              animate={{ 
                height: `${(value / maxValue) * maxHeight}px`,
                scale: scale
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <motion.span 
                className={`block text-center text-white/70 -mt-5 transition-all ${isZoomed && inFocus ? 'text-sm font-medium' : 'text-xs'}`}
                animate={{ opacity: isZoomed && !inFocus ? 0.3 : 1 }}
              >
                {value}
              </motion.span>
            </motion.div>
          );
        })}
        
        {/* Focus range indicator */}
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute bottom-0 left-0 right-0 flex justify-center gap-1 pointer-events-none"
          >
            {array.map((_, index) => (
              <div 
                key={index}
                className={`h-1 ${isZoomed ? (isInFocus(index) ? 'w-8' : 'w-3') : 'w-6'} rounded-full transition-all duration-300 ${
                  isInFocus(index) ? 'bg-blue-500/50' : 'bg-transparent'
                }`}
              />
            ))}
          </motion.div>
        )}
      </div>
      
      {/* Status message */}
      {state?.message && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-center"
        >
          <span className="px-3 py-1 rounded-full text-xs bg-blue-500/20 text-blue-300">
            {state.message}
          </span>
        </motion.div>
      )}
      
      {state?.done && (
        <div className="mt-3 text-center">
          <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400">
            ✓ Sorted!
          </span>
        </div>
      )}
    </div>
  );
}

// Sorting generators with line tracking
function* bubbleSortWithLines(arr) {
  const array = [...arr];
  const n = array.length;
  
  yield { array: [...array], line: 1 }; // n = len(arr)
  
  for (let i = 0; i < n - 1; i++) {
    yield { array: [...array], line: 2 }; // for i in range
    
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: [...array], line: 3 }; // for j in range
      yield { array: [...array], comparing: [j, j + 1], line: 4 }; // if comparison
      
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        yield { array: [...array], swapping: [j, j + 1], line: 5 }; // swap
      }
    }
  }
  
  yield { array: [...array], sorted: Array.from({ length: n }, (_, i) => i), line: 6, done: true };
}

function* insertionSortWithLines(arr) {
  const array = [...arr];
  const n = array.length;
  
  for (let i = 1; i < n; i++) {
    yield { array: [...array], line: 1 }; // for i in range
    
    const key = array[i];
    yield { array: [...array], comparing: [i], line: 2 }; // key = arr[i]
    
    let j = i - 1;
    yield { array: [...array], line: 3 }; // j = i - 1
    
    while (j >= 0 && array[j] > key) {
      yield { array: [...array], comparing: [j, j + 1], line: 4 }; // while condition
      
      array[j + 1] = array[j];
      yield { array: [...array], swapping: [j, j + 1], line: 5 }; // shift
      
      j--;
      yield { array: [...array], line: 6 }; // j -= 1
    }
    
    array[j + 1] = key;
    yield { array: [...array], line: 7 }; // insert key
  }
  
  yield { array: [...array], sorted: Array.from({ length: n }, (_, i) => i), line: 8, done: true };
}

function* quickSortWithLines(arr) {
  const array = [...arr];
  const n = array.length;
  const stack = [[0, n - 1]];
  const sortedIndices = new Set();
  
  while (stack.length > 0) {
    const [low, high] = stack.pop();
    
    if (low < high) {
      // ZOOM IN: Focus on current partition range
      yield { array: [...array], line: 1, focusRange: [low, high], zoomIn: true, 
              message: `Focusing on partition [${low}...${high}]` };
      
      const pivot = array[high];
      yield { array: [...array], pivot: high, line: 2, focusRange: [low, high],
              message: `Pivot = ${pivot} (index ${high})` };
      
      let i = low - 1;
      yield { array: [...array], pivot: high, line: 3, focusRange: [low, high] };
      
      for (let j = low; j < high; j++) {
        yield { array: [...array], comparing: [j, high], pivot: high, line: 4, focusRange: [low, high] };
        
        if (array[j] < pivot) {
          yield { array: [...array], comparing: [j, high], pivot: high, line: 5, focusRange: [low, high] };
          
          i++;
          yield { array: [...array], pivot: high, line: 6, focusRange: [low, high] };
          
          [array[i], array[j]] = [array[j], array[i]];
          yield { array: [...array], swapping: [i, j], pivot: high, line: 7, focusRange: [low, high] };
        }
      }
      
      [array[i + 1], array[high]] = [array[high], array[i + 1]];
      yield { array: [...array], swapping: [i + 1, high], line: 8, focusRange: [low, high] };
      
      const pi = i + 1;
      sortedIndices.add(pi); // Pivot is now in final position
      yield { array: [...array], line: 9, focusRange: [low, high], pivotPlaced: pi,
              message: `Pivot ${array[pi]} is now in final position ${pi}` };
      
      // ZOOM OUT: Show full array before recursing
      yield { array: [...array], line: 10, zoomOut: true, sorted: [...sortedIndices],
              message: `Partition complete. Recursing into sub-arrays...` };
      
      if (low < pi - 1) {
        stack.push([low, pi - 1]);
      } else if (low === pi - 1) {
        sortedIndices.add(low);
      }
      
      if (pi + 1 < high) {
        stack.push([pi + 1, high]);
      } else if (pi + 1 === high) {
        sortedIndices.add(high);
      }
    } else if (low === high) {
      sortedIndices.add(low);
    }
  }
  
  yield { array: [...array], sorted: Array.from({ length: n }, (_, i) => i), done: true };
}

function* mergeSortWithLines(arr) {
  const array = [...arr];
  const n = array.length;
  
  for (let size = 1; size < n; size *= 2) {
    for (let left = 0; left < n - 1; left += 2 * size) {
      const mid = Math.min(left + size - 1, n - 1);
      const right = Math.min(left + 2 * size - 1, n - 1);
      
      yield { array: [...array], line: 3 }; // mid calculation
      
      const leftArr = array.slice(left, mid + 1);
      const rightArr = array.slice(mid + 1, right + 1);
      
      yield { array: [...array], line: 4 }; // left half
      yield { array: [...array], line: 5 }; // right half
      
      let i = 0, j = 0, k = left;
      
      while (i < leftArr.length && j < rightArr.length) {
        yield { array: [...array], comparing: [left + i, mid + 1 + j], line: 9 }; // compare
        
        if (leftArr[i] <= rightArr[j]) {
          array[k] = leftArr[i];
          i++;
        } else {
          array[k] = rightArr[j];
          j++;
        }
        yield { array: [...array], merged: k, line: 6 }; // merge
        k++;
      }
      
      while (i < leftArr.length) {
        array[k] = leftArr[i];
        yield { array: [...array], merged: k }; i++; k++;
      }
      
      while (j < rightArr.length) {
        array[k] = rightArr[j];
        yield { array: [...array], merged: k }; j++; k++;
      }
    }
  }
  
  yield { array: [...array], sorted: Array.from({ length: n }, (_, i) => i), done: true };
}

const ALGORITHM_GENERATORS = {
  bubble: bubbleSortWithLines,
  insertion: insertionSortWithLines,
  quick: quickSortWithLines,
  merge: mergeSortWithLines
};

export default function ApproachA({ onBack }) {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubble');
  const [array, setArray] = useState(() => generateArray(12));
  const [state, setState] = useState({ array: [] });
  const [generator, setGenerator] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [currentLine, setCurrentLine] = useState(-1);
  const [showTimsort, setShowTimsort] = useState(false);
  const intervalRef = useRef(null);
  
  const initializeSort = useCallback(() => {
    const newArray = generateArray(12);
    setArray(newArray);
    setState({ array: newArray });
    setGenerator(ALGORITHM_GENERATORS[selectedAlgorithm]([...newArray]));
    setCurrentLine(-1);
    setIsPlaying(false);
  }, [selectedAlgorithm]);
  
  useEffect(() => {
    initializeSort();
  }, [selectedAlgorithm]);
  
  useEffect(() => {
    if (isPlaying && generator) {
      intervalRef.current = setInterval(() => {
        const next = generator.next();
        if (!next.done) {
          setState(next.value);
          setArray(next.value.array);
          if (next.value.line !== undefined) {
            setCurrentLine(next.value.line);
          }
          
          if (next.value.done) {
            setIsPlaying(false);
            clearInterval(intervalRef.current);
          }
        } else {
          setIsPlaying(false);
          clearInterval(intervalRef.current);
        }
      }, 600 - speed * 5);
    }
    
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, generator, speed]);
  
  const step = () => {
    if (generator && !state.done) {
      const next = generator.next();
      if (!next.done) {
        setState(next.value);
        setArray(next.value.array);
        if (next.value.line !== undefined) {
          setCurrentLine(next.value.line);
        }
      }
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
        >
          <ArrowLeft size={20} />
          <span>Back to Sorting</span>
        </button>
        
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold">Approach A: Animated Demo with Code</h1>
            <p className="text-gray-400">Watch the algorithm execute line by line</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={initializeSort}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="Reset & Shuffle"
            >
              <Shuffle size={20} />
            </button>
            
            <button
              onClick={step}
              disabled={isPlaying || state.done}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
              title="Step"
            >
              <SkipForward size={20} />
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={state.done}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors disabled:opacity-50 ${
                isPlaying 
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                  : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
              }`}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5">
              <Zap size={16} className="text-yellow-400" />
              <input
                type="range"
                min="10"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-20"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Algorithm Selection */}
      <div className="max-w-7xl mx-auto mb-6">
        <div className="flex flex-wrap gap-2">
          {Object.entries(ALGORITHMS).map(([key, algo]) => (
            <button
              key={key}
              onClick={() => setSelectedAlgorithm(key)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                selectedAlgorithm === key
                  ? `bg-gradient-to-r ${algo.color} border-transparent text-white`
                  : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
              }`}
            >
              {algo.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Visualization + Code */}
        <div className="space-y-4">
          <SortingVisualizer
            array={array}
            state={state}
            algorithmKey={selectedAlgorithm}
          />
          
          <CodePanel
            algorithm={selectedAlgorithm}
            currentLine={currentLine}
            isPlaying={isPlaying}
          />
        </div>
        
        {/* Right: Practical Knowledge */}
        <div>
          <PracticalKnowledgePanel
            algorithm={selectedAlgorithm}
            showTimsort={showTimsort}
            setShowTimsort={setShowTimsort}
          />
        </div>
      </div>
      
      {/* Legend */}
      <div className="max-w-7xl mx-auto mt-8">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-yellow-500" />
            <span className="text-gray-400">Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-500" />
            <span className="text-gray-400">Swapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-purple-500" />
            <span className="text-gray-400">Pivot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-cyan-500" />
            <span className="text-gray-400">Merging</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-500" />
            <span className="text-gray-400">Sorted</span>
          </div>
        </div>
      </div>
    </div>
  );
}

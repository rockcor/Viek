/**
 * @fileoverview Arrays - Approach A: Animated Demonstration with Code Tracing
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE VISUALIZATION + VISION/STORY + CODE TRACE
 * 
 * Features:
 * - Step-by-step array operation visualization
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
  Code2,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Search,
  RotateCw,
  Target
} from 'lucide-react';

// Operation definitions with code
const OPERATIONS = {
  binarySearch: {
    name: 'Binary Search',
    color: 'from-orange-500 to-rose-500',
    code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
    codeLines: [
      { line: 0, text: 'def binary_search(arr, target):', desc: 'Function definition' },
      { line: 1, text: '    left, right = 0, len(arr) - 1', desc: 'Initialize pointers' },
      { line: 2, text: '    while left <= right:', desc: 'Search while range valid' },
      { line: 3, text: '        mid = (left + right) // 2', desc: 'Calculate middle index' },
      { line: 4, text: '        if arr[mid] == target:', desc: 'Check if found' },
      { line: 5, text: '            return mid', desc: 'Return found index' },
      { line: 6, text: '        elif arr[mid] < target:', desc: 'Target is in right half' },
      { line: 7, text: '            left = mid + 1', desc: 'Move left pointer right' },
      { line: 8, text: '        else:', desc: 'Target is in left half' },
      { line: 9, text: '            right = mid - 1', desc: 'Move right pointer left' },
      { line: 10, text: '    return -1', desc: 'Target not found' },
    ],
    practical: {
      realWorld: 'Database index lookups, dictionary word lookup, version control bisect',
      pythonEquiv: 'bisect.bisect_left() / bisect.bisect_right()',
      bestUseCase: 'Searching in sorted data, finding insertion points',
      hardwareNotes: 'Excellent cache behavior due to halving access pattern'
    }
  },
  twoPointers: {
    name: 'Two Pointers (Find Pair Sum)',
    color: 'from-purple-500 to-pink-500',
    code: `def find_pair_sum(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        current_sum = arr[left] + arr[right]
        if current_sum == target:
            return (left, right)
        elif current_sum < target:
            left += 1
        else:
            right -= 1
    return None`,
    codeLines: [
      { line: 0, text: 'def find_pair_sum(arr, target):', desc: 'Find pair with target sum' },
      { line: 1, text: '    left, right = 0, len(arr) - 1', desc: 'Initialize both ends' },
      { line: 2, text: '    while left < right:', desc: 'Until pointers meet' },
      { line: 3, text: '        current_sum = arr[left] + arr[right]', desc: 'Calculate sum' },
      { line: 4, text: '        if current_sum == target:', desc: 'Found the pair!' },
      { line: 5, text: '            return (left, right)', desc: 'Return indices' },
      { line: 6, text: '        elif current_sum < target:', desc: 'Need larger sum' },
      { line: 7, text: '            left += 1', desc: 'Move left inward' },
      { line: 8, text: '        else:', desc: 'Need smaller sum' },
      { line: 9, text: '            right -= 1', desc: 'Move right inward' },
      { line: 10, text: '    return None', desc: 'No pair found' },
    ],
    practical: {
      realWorld: 'LeetCode Two Sum II, Container With Most Water, 3Sum',
      pythonEquiv: 'No direct equivalent - must implement',
      bestUseCase: 'Sorted array pair problems, palindrome checking',
      hardwareNotes: 'Linear scan - good cache locality'
    }
  },
  rotate: {
    name: 'Array Rotation',
    color: 'from-emerald-500 to-teal-500',
    code: `def rotate_right(arr, k):
    n = len(arr)
    k = k % n  # Handle k > n
    
    # Reverse entire array
    reverse(arr, 0, n - 1)
    # Reverse first k elements
    reverse(arr, 0, k - 1)
    # Reverse remaining elements
    reverse(arr, k, n - 1)
    
    return arr`,
    codeLines: [
      { line: 0, text: 'def rotate_right(arr, k):', desc: 'Rotate array right by k' },
      { line: 1, text: '    n = len(arr)', desc: 'Get array length' },
      { line: 2, text: '    k = k % n  # Handle k > n', desc: 'Normalize k' },
      { line: 3, text: '', desc: '' },
      { line: 4, text: '    # Reverse entire array', desc: 'Step 1: Full reverse' },
      { line: 5, text: '    reverse(arr, 0, n - 1)', desc: 'Reverse all elements' },
      { line: 6, text: '    # Reverse first k elements', desc: 'Step 2: First k' },
      { line: 7, text: '    reverse(arr, 0, k - 1)', desc: 'Reverse [0, k)' },
      { line: 8, text: '    # Reverse remaining elements', desc: 'Step 3: Rest' },
      { line: 9, text: '    reverse(arr, k, n - 1)', desc: 'Reverse [k, n)' },
      { line: 10, text: '', desc: '' },
      { line: 11, text: '    return arr', desc: 'Return rotated array' },
    ],
    practical: {
      realWorld: 'Image rotation, circular buffer operations, cipher algorithms',
      pythonEquiv: 'collections.deque.rotate() or arr[-k:] + arr[:-k]',
      bestUseCase: 'In-place O(1) space rotation',
      hardwareNotes: 'Three reversal technique avoids extra memory allocation'
    }
  },
  slidingWindow: {
    name: 'Sliding Window (Max Sum)',
    color: 'from-blue-500 to-cyan-500',
    code: `def max_subarray_sum(arr, k):
    if len(arr) < k:
        return None
    
    # Initial window sum
    window_sum = sum(arr[:k])
    max_sum = window_sum
    
    # Slide the window
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)
    
    return max_sum`,
    codeLines: [
      { line: 0, text: 'def max_subarray_sum(arr, k):', desc: 'Max sum of k elements' },
      { line: 1, text: '    if len(arr) < k:', desc: 'Check valid input' },
      { line: 2, text: '        return None', desc: 'Not enough elements' },
      { line: 3, text: '', desc: '' },
      { line: 4, text: '    # Initial window sum', desc: 'Calculate first window' },
      { line: 5, text: '    window_sum = sum(arr[:k])', desc: 'Sum first k elements' },
      { line: 6, text: '    max_sum = window_sum', desc: 'Track maximum' },
      { line: 7, text: '', desc: '' },
      { line: 8, text: '    # Slide the window', desc: 'Move window right' },
      { line: 9, text: '    for i in range(k, len(arr)):', desc: 'Iterate remaining' },
      { line: 10, text: '        window_sum += arr[i] - arr[i - k]', desc: 'Add new, remove old' },
      { line: 11, text: '        max_sum = max(max_sum, window_sum)', desc: 'Update max' },
      { line: 12, text: '', desc: '' },
      { line: 13, text: '    return max_sum', desc: 'Return maximum sum' },
    ],
    practical: {
      realWorld: 'Moving averages in stock prices, packet analysis, rate limiting',
      pythonEquiv: 'pandas.rolling() for dataframes',
      bestUseCase: 'Fixed-size subarray problems, streaming data',
      hardwareNotes: 'O(1) per element update - very efficient'
    }
  }
};

// Generator functions for step-by-step execution
function* binarySearchGenerator(arr, target) {
  let left = 0, right = arr.length - 1;
  
  yield { arr, line: 0, message: `Binary search for ${target}`, pointers: {} };
  yield { arr, line: 1, message: `Initialize left=${left}, right=${right}`, pointers: { left, right } };
  
  while (left <= right) {
    yield { arr, line: 2, message: `Check: left(${left}) <= right(${right})`, pointers: { left, right } };
    
    const mid = Math.floor((left + right) / 2);
    yield { arr, line: 3, message: `Calculate mid = ${mid}`, pointers: { left, right, mid }, highlight: [mid] };
    
    if (arr[mid] === target) {
      yield { arr, line: 4, message: `arr[${mid}] = ${arr[mid]} equals target ${target}!`, pointers: { left, right, mid }, highlight: [mid], found: mid };
      yield { arr, line: 5, message: `Found at index ${mid}!`, pointers: { left, right, mid }, highlight: [mid], done: true, found: mid };
      return;
    } else if (arr[mid] < target) {
      yield { arr, line: 6, message: `arr[${mid}] = ${arr[mid]} < target ${target}`, pointers: { left, right, mid }, highlight: [mid], searchRight: true };
      left = mid + 1;
      yield { arr, line: 7, message: `Move left to ${left}`, pointers: { left, right }, eliminated: Array.from({ length: mid + 1 }, (_, i) => i) };
    } else {
      yield { arr, line: 8, message: `arr[${mid}] = ${arr[mid]} > target ${target}`, pointers: { left, right, mid }, highlight: [mid], searchLeft: true };
      right = mid - 1;
      yield { arr, line: 9, message: `Move right to ${right}`, pointers: { left, right }, eliminated: Array.from({ length: arr.length - mid }, (_, i) => mid + i) };
    }
  }
  
  yield { arr, line: 10, message: `Target ${target} not found`, pointers: { left, right }, done: true, notFound: true };
}

function* twoPointersGenerator(arr, target) {
  let left = 0, right = arr.length - 1;
  
  yield { arr, line: 0, message: `Find pair that sums to ${target}`, pointers: {} };
  yield { arr, line: 1, message: `Initialize left=${left}, right=${right}`, pointers: { left, right }, highlight: [left, right] };
  
  while (left < right) {
    yield { arr, line: 2, message: `Check: left(${left}) < right(${right})`, pointers: { left, right }, highlight: [left, right] };
    
    const sum = arr[left] + arr[right];
    yield { arr, line: 3, message: `Sum = ${arr[left]} + ${arr[right]} = ${sum}`, pointers: { left, right }, highlight: [left, right], sum };
    
    if (sum === target) {
      yield { arr, line: 4, message: `Sum ${sum} equals target ${target}!`, pointers: { left, right }, highlight: [left, right], found: [left, right] };
      yield { arr, line: 5, message: `Found pair at (${left}, ${right})!`, pointers: { left, right }, highlight: [left, right], done: true, found: [left, right] };
      return;
    } else if (sum < target) {
      yield { arr, line: 6, message: `Sum ${sum} < target ${target}, need larger`, pointers: { left, right }, highlight: [left, right], tooSmall: true };
      left++;
      yield { arr, line: 7, message: `Move left to ${left}`, pointers: { left, right }, highlight: [left, right] };
    } else {
      yield { arr, line: 8, message: `Sum ${sum} > target ${target}, need smaller`, pointers: { left, right }, highlight: [left, right], tooLarge: true };
      right--;
      yield { arr, line: 9, message: `Move right to ${right}`, pointers: { left, right }, highlight: [left, right] };
    }
  }
  
  yield { arr, line: 10, message: `No pair sums to ${target}`, pointers: { left, right }, done: true, notFound: true };
}

function* rotateGenerator(arr, k) {
  const n = arr.length;
  k = k % n;
  let workingArr = [...arr];
  
  yield { arr: workingArr, line: 0, message: `Rotate array right by ${k}`, pointers: {} };
  yield { arr: workingArr, line: 1, message: `n = ${n}`, pointers: {} };
  yield { arr: workingArr, line: 2, message: `k = ${k} (after mod)`, pointers: {} };
  
  // Step 1: Reverse entire array
  yield { arr: workingArr, line: 5, message: `Step 1: Reverse entire array`, highlight: Array.from({ length: n }, (_, i) => i), reversing: [0, n - 1] };
  workingArr = [...workingArr].reverse();
  yield { arr: workingArr, line: 5, message: `Array reversed`, highlight: Array.from({ length: n }, (_, i) => i) };
  
  // Step 2: Reverse first k
  yield { arr: workingArr, line: 7, message: `Step 2: Reverse first ${k} elements`, highlight: Array.from({ length: k }, (_, i) => i), reversing: [0, k - 1] };
  const firstK = workingArr.slice(0, k).reverse();
  workingArr = [...firstK, ...workingArr.slice(k)];
  yield { arr: workingArr, line: 7, message: `First ${k} reversed`, highlight: Array.from({ length: k }, (_, i) => i) };
  
  // Step 3: Reverse remaining
  yield { arr: workingArr, line: 9, message: `Step 3: Reverse remaining elements`, highlight: Array.from({ length: n - k }, (_, i) => k + i), reversing: [k, n - 1] };
  const rest = workingArr.slice(k).reverse();
  workingArr = [...workingArr.slice(0, k), ...rest];
  yield { arr: workingArr, line: 9, message: `Remaining reversed`, highlight: Array.from({ length: n - k }, (_, i) => k + i) };
  
  yield { arr: workingArr, line: 11, message: `Rotation complete!`, done: true };
}

function* slidingWindowGenerator(arr, k) {
  if (arr.length < k) {
    yield { arr, line: 1, message: `Array too small for window of ${k}`, done: true };
    return;
  }
  
  yield { arr, line: 0, message: `Find max sum of ${k} consecutive elements`, pointers: {} };
  yield { arr, line: 1, message: `Array has ${arr.length} elements, k=${k}`, pointers: {} };
  
  // Initial window
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }
  yield { arr, line: 5, message: `Initial window sum: ${windowSum}`, window: [0, k - 1], highlight: Array.from({ length: k }, (_, i) => i), windowSum };
  
  let maxSum = windowSum;
  yield { arr, line: 6, message: `Max sum = ${maxSum}`, window: [0, k - 1], highlight: Array.from({ length: k }, (_, i) => i), maxSum };
  
  // Slide window
  for (let i = k; i < arr.length; i++) {
    yield { arr, line: 9, message: `Slide window: add arr[${i}]=${arr[i]}, remove arr[${i - k}]=${arr[i - k]}`, window: [i - k + 1, i], adding: i, removing: i - k };
    
    windowSum = windowSum + arr[i] - arr[i - k];
    yield { arr, line: 10, message: `New window sum: ${windowSum}`, window: [i - k + 1, i], highlight: Array.from({ length: k }, (_, j) => i - k + 1 + j), windowSum };
    
    if (windowSum > maxSum) {
      maxSum = windowSum;
      yield { arr, line: 11, message: `New max found: ${maxSum}!`, window: [i - k + 1, i], highlight: Array.from({ length: k }, (_, j) => i - k + 1 + j), maxSum, newMax: true };
    } else {
      yield { arr, line: 11, message: `Max stays ${maxSum}`, window: [i - k + 1, i], highlight: Array.from({ length: k }, (_, j) => i - k + 1 + j), maxSum };
    }
  }
  
  yield { arr, line: 13, message: `Maximum sum is ${maxSum}`, maxSum, done: true };
}

// Array visualization component
function ArrayVisualizer({ arr, state, operationKey }) {
  const op = OPERATIONS[operationKey];
  
  const getBarColor = (index) => {
    // Handle found as single value or array
    if (state?.found === index || (Array.isArray(state?.found) && state.found.includes(index))) return 'bg-green-500';
    if (Array.isArray(state?.highlight) && state.highlight.includes(index)) return 'bg-orange-500';
    if (Array.isArray(state?.eliminated) && state.eliminated.includes(index)) return 'bg-gray-700 opacity-30';
    if (state?.adding === index) return 'bg-green-500';
    if (state?.removing === index) return 'bg-red-500';
    return 'bg-white/20';
  };
  
  const showPointer = (index, type) => {
    if (!state?.pointers) return false;
    if (type === 'left' && state.pointers.left === index) return 'left';
    if (type === 'right' && state.pointers.right === index) return 'right';
    if (type === 'mid' && state.pointers.mid === index) return 'mid';
    return false;
  };
  
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-sm">{op?.name || 'Array'}</h4>
        <span className="text-xs text-gray-500">Size: {arr.length}</span>
      </div>
      
      <div className="flex items-end justify-center gap-1 h-[160px] relative">
        {arr.map((value, index) => {
          const barHeight = Math.max(30, (value / Math.max(...arr)) * 140);
          const inWindow = state?.window && index >= state.window[0] && index <= state.window[1];
          
          return (
            <motion.div
              key={index}
              layout
              className="relative flex flex-col items-center"
            >
              {/* Pointers */}
              <AnimatePresence>
                {showPointer(index, 'mid') && (
                  <motion.span
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-6 text-xs bg-yellow-500 text-black px-1 rounded"
                  >
                    mid
                  </motion.span>
                )}
              </AnimatePresence>
              
              {/* Bar */}
              <motion.div
                className={`w-10 rounded-t flex items-end justify-center pb-1 transition-all ${getBarColor(index)} ${inWindow ? 'ring-2 ring-blue-500' : ''}`}
                animate={{ height: barHeight }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <span className="text-xs font-mono">{value}</span>
              </motion.div>
              
              {/* Index */}
              <span className="text-xs text-gray-500 mt-1">{index}</span>
              
              {/* Left/Right pointers */}
              <AnimatePresence>
                {showPointer(index, 'left') && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-8 text-xs bg-cyan-500 text-white px-1 rounded"
                  >
                    L
                  </motion.span>
                )}
                {showPointer(index, 'right') && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-8 text-xs bg-purple-500 text-white px-1 rounded"
                  >
                    R
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
      
      {/* Status displays */}
      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        {state?.windowSum !== undefined && (
          <div className="px-3 py-1 rounded bg-blue-500/20 text-blue-400">
            Window Sum: {state.windowSum}
          </div>
        )}
        {state?.maxSum !== undefined && (
          <div className={`px-3 py-1 rounded ${state.newMax ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
            Max Sum: {state.maxSum}
          </div>
        )}
        {state?.sum !== undefined && (
          <div className="px-3 py-1 rounded bg-purple-500/20 text-purple-400">
            Current Sum: {state.sum}
          </div>
        )}
      </div>
      
      {/* Status message */}
      {state?.message && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-center"
        >
          <span className="px-3 py-1 rounded-full text-xs bg-orange-500/20 text-orange-300">
            {state.message}
          </span>
        </motion.div>
      )}
      
      {state?.done && (
        <div className="mt-3 text-center">
          <span className={`px-3 py-1 rounded-full text-xs ${state.notFound ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
            {state.notFound ? '✗ Not Found' : '✓ Complete!'}
          </span>
        </div>
      )}
    </div>
  );
}

// Python syntax highlighter
function highlightPython(code, isActive) {
  if (!code) return null;
  
  // Python keywords
  const keywords = ['def', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'and', 'or', 'not', 'True', 'False', 'None', 'class', 'import', 'from', 'as', 'try', 'except', 'finally', 'with', 'lambda', 'pass', 'break', 'continue', 'yield', 'global', 'nonlocal', 'assert', 'raise'];
  
  // Built-in functions
  const builtins = ['len', 'range', 'print', 'int', 'str', 'float', 'list', 'dict', 'set', 'tuple', 'sum', 'min', 'max', 'abs', 'sorted', 'reversed', 'enumerate', 'zip', 'map', 'filter', 'any', 'all', 'isinstance', 'type'];
  
  // Split code while preserving spaces
  const parts = [];
  let current = '';
  let inString = false;
  let stringChar = '';
  let inComment = false;
  
  for (let i = 0; i < code.length; i++) {
    const char = code[i];
    
    // Handle comments
    if (char === '#' && !inString) {
      if (current) parts.push({ type: 'code', text: current });
      parts.push({ type: 'comment', text: code.slice(i) });
      break;
    }
    
    // Handle strings
    if ((char === '"' || char === "'") && !inComment) {
      if (inString && char === stringChar) {
        current += char;
        parts.push({ type: 'string', text: current });
        current = '';
        inString = false;
      } else if (!inString) {
        if (current) parts.push({ type: 'code', text: current });
        current = char;
        inString = true;
        stringChar = char;
      } else {
        current += char;
      }
    } else {
      current += char;
    }
  }
  
  if (current) parts.push({ type: inString ? 'string' : 'code', text: current });
  
  // Process each part
  return parts.map((part, partIndex) => {
    if (part.type === 'string') {
      return <span key={partIndex} className="text-green-400">{part.text}</span>;
    }
    if (part.type === 'comment') {
      return <span key={partIndex} className="text-gray-500 italic">{part.text}</span>;
    }
    
    // Tokenize code
    const tokens = [];
    const regex = /(\s+|[^\s\w]|\w+)/g;
    let match;
    while ((match = regex.exec(part.text)) !== null) {
      tokens.push(match[0]);
    }
    
    return tokens.map((token, tokenIndex) => {
      const trimmed = token.trim();
      
      // Numbers
      if (/^\d+$/.test(trimmed)) {
        return <span key={`${partIndex}-${tokenIndex}`} className="text-amber-400">{token}</span>;
      }
      
      // Keywords
      if (keywords.includes(trimmed)) {
        return <span key={`${partIndex}-${tokenIndex}`} className="text-purple-400 font-semibold">{token}</span>;
      }
      
      // Built-in functions
      if (builtins.includes(trimmed)) {
        return <span key={`${partIndex}-${tokenIndex}`} className="text-cyan-400">{token}</span>;
      }
      
      // Function names (followed by open paren)
      if (/^\w+$/.test(trimmed) && tokens[tokenIndex + 1] === '(') {
        return <span key={`${partIndex}-${tokenIndex}`} className="text-blue-400">{token}</span>;
      }
      
      // Operators and punctuation
      if (/^[+\-*/%=<>!&|^~:,\[\](){}]+$/.test(token)) {
        return <span key={`${partIndex}-${tokenIndex}`} className={isActive ? "text-orange-300" : "text-gray-500"}>{token}</span>;
      }
      
      // Variables and identifiers
      if (/^\w+$/.test(trimmed)) {
        return <span key={`${partIndex}-${tokenIndex}`} className={isActive ? "text-orange-200" : "text-gray-300"}>{token}</span>;
      }
      
      // Whitespace and other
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
        <Code2 size={16} className="text-orange-400" />
        <span className="text-sm font-medium">{op.name}</span>
      </div>
      <div className="p-4 font-mono text-sm max-h-[400px] overflow-y-auto">
        {op.codeLines.map((codeLine, index) => {
          const isActive = currentLine === codeLine.line;
          return (
            <motion.div
              key={index}
              animate={{
                backgroundColor: isActive ? 'rgba(249, 115, 22, 0.1)' : 'transparent',
                borderLeftColor: isActive ? '#f97316' : 'transparent',
              }}
              className="flex items-start gap-4 py-1 px-2 -mx-2 border-l-2 transition-colors"
            >
              <span className="text-gray-600 w-6 text-right select-none">{codeLine.line}</span>
              <pre className={`flex-1 whitespace-pre ${isActive ? 'text-orange-300' : 'text-gray-400'}`}>
                {highlightPython(codeLine.text, isActive)}
              </pre>
              {isActive && codeLine.desc && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-orange-500 text-xs whitespace-nowrap"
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
        {expanded && op?.practical && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-3 text-sm">
              <div>
                <span className="text-gray-500">Real-world use:</span>
                <p className="text-gray-300">{op.practical.realWorld}</p>
              </div>
              <div>
                <span className="text-gray-500">Python equivalent:</span>
                <p className="text-orange-400 font-mono text-xs">{op.practical.pythonEquiv}</p>
              </div>
              <div>
                <span className="text-gray-500">Best use case:</span>
                <p className="text-gray-300">{op.practical.bestUseCase}</p>
              </div>
              <div>
                <span className="text-gray-500">Hardware notes:</span>
                <p className="text-gray-400 text-xs">{op.practical.hardwareNotes}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ApproachA({ onBack }) {
  const [arr, setArr] = useState([2, 5, 8, 12, 16, 23, 38, 56, 72, 91]);
  const [operation, setOperation] = useState('binarySearch');
  const [inputValue, setInputValue] = useState('23');
  const [inputK, setInputK] = useState('3');
  const [isPlaying, setIsPlaying] = useState(false);
  const [state, setState] = useState(null);
  const [speed, setSpeed] = useState(800);
  
  const generatorRef = useRef(null);
  const intervalRef = useRef(null);
  
  const startOperation = useCallback(() => {
    const value = parseInt(inputValue) || 23;
    const k = parseInt(inputK) || 3;
    
    switch (operation) {
      case 'binarySearch':
        generatorRef.current = binarySearchGenerator(arr, value);
        break;
      case 'twoPointers':
        generatorRef.current = twoPointersGenerator(arr, value);
        break;
      case 'rotate':
        generatorRef.current = rotateGenerator(arr, k);
        break;
      case 'slidingWindow':
        generatorRef.current = slidingWindowGenerator(arr, k);
        break;
      default:
        return;
    }
    
    setIsPlaying(true);
  }, [arr, operation, inputValue, inputK]);
  
  const step = useCallback(() => {
    if (!generatorRef.current) return;
    
    const result = generatorRef.current.next();
    
    if (result.done) {
      setIsPlaying(false);
      generatorRef.current = null;
    } else {
      setState(result.value);
      if (result.value.arr && operation === 'rotate') {
        setArr(result.value.arr);
      }
      if (result.value.done) {
        setIsPlaying(false);
        generatorRef.current = null;
      }
    }
  }, [operation]);
  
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
    setArr([2, 5, 8, 12, 16, 23, 38, 56, 72, 91]);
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
              <h1 className="text-xl font-semibold">Arrays - Watch & Learn</h1>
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
            onChange={(e) => { setOperation(e.target.value); reset(); }}
            className="px-4 py-2 rounded-lg bg-gray-800 border border-white/10 text-white [&>option]:bg-gray-800 [&>option]:text-white"
          >
            {Object.entries(OPERATIONS).map(([key, op]) => (
              <option key={key} value={key} className="bg-gray-800 text-white">{op.name}</option>
            ))}
          </select>
          
          {(operation === 'binarySearch' || operation === 'twoPointers') && (
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Target"
              className="w-24 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white"
            />
          )}
          
          {(operation === 'rotate' || operation === 'slidingWindow') && (
            <input
              type="number"
              value={inputK}
              onChange={(e) => setInputK(e.target.value)}
              placeholder="k"
              className="w-24 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white"
            />
          )}
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => isPlaying ? setIsPlaying(false) : startOperation()}
              disabled={isPlaying && !generatorRef.current}
              className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 transition-all"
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
              max="1500"
              step="100"
              value={1700 - speed}
              onChange={(e) => setSpeed(1700 - parseInt(e.target.value))}
              className="w-24"
            />
          </div>
        </div>

        {/* Main visualization grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Visualization */}
          <div className="space-y-4">
            <ArrayVisualizer 
              arr={arr} 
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

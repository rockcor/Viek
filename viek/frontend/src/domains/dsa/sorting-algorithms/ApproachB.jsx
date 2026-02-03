/**
 * @fileoverview Sorting Algorithms - Approach B: Interactive Playground
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE VISUALIZATION - Direct Manipulation
 * 
 * AI4VIS Tasks:
 * - Transformation: User-controlled sorting
 * - Assessment: Real-time performance metrics
 * - Recommendation: Optimal algorithm suggestions
 * 
 * Interaction Patterns:
 * - Drag & Drop: Manual element arrangement
 * - Input → Execute: Custom array sorting
 * - Compare: Algorithm performance metrics
 */

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Play,
  RotateCcw,
  Timer,
  Hash,
  ArrowUpDown,
  BarChart3
} from 'lucide-react';

const ALGORITHMS = {
  bubble: { name: 'Bubble Sort', timeAvg: 'O(n²)', space: 'O(1)', stable: true },
  quick: { name: 'Quick Sort', timeAvg: 'O(n log n)', space: 'O(log n)', stable: false },
  merge: { name: 'Merge Sort', timeAvg: 'O(n log n)', space: 'O(n)', stable: true },
  insertion: { name: 'Insertion Sort', timeAvg: 'O(n²)', space: 'O(1)', stable: true },
  selection: { name: 'Selection Sort', timeAvg: 'O(n²)', space: 'O(1)', stable: false },
  heap: { name: 'Heap Sort', timeAvg: 'O(n log n)', space: 'O(1)', stable: false }
};

// Sorting implementations with step counting
const sortingFunctions = {
  bubble: (arr) => {
    let comparisons = 0, swaps = 0;
    const array = [...arr];
    const n = array.length;
    
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        comparisons++;
        if (array[j] > array[j + 1]) {
          [array[j], array[j + 1]] = [array[j + 1], array[j]];
          swaps++;
        }
      }
    }
    
    return { sorted: array, comparisons, swaps };
  },
  
  quick: (arr) => {
    let comparisons = 0, swaps = 0;
    const array = [...arr];
    
    const partition = (arr, low, high) => {
      const pivot = arr[high];
      let i = low - 1;
      
      for (let j = low; j < high; j++) {
        comparisons++;
        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps++;
        }
      }
      
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      swaps++;
      return i + 1;
    };
    
    const quickSort = (arr, low, high) => {
      if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
      }
    };
    
    quickSort(array, 0, array.length - 1);
    return { sorted: array, comparisons, swaps };
  },
  
  merge: (arr) => {
    let comparisons = 0, swaps = 0;
    
    const merge = (arr, l, m, r) => {
      const left = arr.slice(l, m + 1);
      const right = arr.slice(m + 1, r + 1);
      let i = 0, j = 0, k = l;
      
      while (i < left.length && j < right.length) {
        comparisons++;
        if (left[i] <= right[j]) {
          arr[k] = left[i];
          i++;
        } else {
          arr[k] = right[j];
          j++;
        }
        swaps++;
        k++;
      }
      
      while (i < left.length) {
        arr[k] = left[i];
        swaps++;
        i++;
        k++;
      }
      
      while (j < right.length) {
        arr[k] = right[j];
        swaps++;
        j++;
        k++;
      }
    };
    
    const mergeSort = (arr, l, r) => {
      if (l < r) {
        const m = Math.floor((l + r) / 2);
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
      }
    };
    
    const array = [...arr];
    mergeSort(array, 0, array.length - 1);
    return { sorted: array, comparisons, swaps };
  },
  
  insertion: (arr) => {
    let comparisons = 0, swaps = 0;
    const array = [...arr];
    
    for (let i = 1; i < array.length; i++) {
      const key = array[i];
      let j = i - 1;
      
      while (j >= 0) {
        comparisons++;
        if (array[j] > key) {
          array[j + 1] = array[j];
          swaps++;
          j--;
        } else {
          break;
        }
      }
      array[j + 1] = key;
    }
    
    return { sorted: array, comparisons, swaps };
  },
  
  selection: (arr) => {
    let comparisons = 0, swaps = 0;
    const array = [...arr];
    
    for (let i = 0; i < array.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < array.length; j++) {
        comparisons++;
        if (array[j] < array[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [array[i], array[minIdx]] = [array[minIdx], array[i]];
        swaps++;
      }
    }
    
    return { sorted: array, comparisons, swaps };
  },
  
  heap: (arr) => {
    let comparisons = 0, swaps = 0;
    const array = [...arr];
    const n = array.length;
    
    const heapify = (arr, n, i) => {
      let largest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      
      if (left < n) {
        comparisons++;
        if (arr[left] > arr[largest]) largest = left;
      }
      
      if (right < n) {
        comparisons++;
        if (arr[right] > arr[largest]) largest = right;
      }
      
      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        swaps++;
        heapify(arr, n, largest);
      }
    };
    
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      heapify(array, n, i);
    }
    
    for (let i = n - 1; i > 0; i--) {
      [array[0], array[i]] = [array[i], array[0]];
      swaps++;
      heapify(array, i, 0);
    }
    
    return { sorted: array, comparisons, swaps };
  }
};

function generateArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 1);
}

function ArrayBar({ value, max, isHighlighted }) {
  return (
    <motion.div
      className={`flex-1 min-w-[8px] max-w-[40px] rounded-t ${
        isHighlighted ? 'bg-green-500' : 'bg-gradient-to-t from-blue-600 to-cyan-400'
      }`}
      initial={{ height: 0 }}
      animate={{ height: `${(value / max) * 200}px` }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    />
  );
}

export default function ApproachB({ onBack }) {
  const [arraySize, setArraySize] = useState(20);
  const [array, setArray] = useState(() => generateArray(20));
  const [sortedArray, setSortedArray] = useState(null);
  const [results, setResults] = useState({});
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('quick');
  const [customInput, setCustomInput] = useState('');
  
  const handleGenerate = () => {
    setArray(generateArray(arraySize));
    setSortedArray(null);
    setResults({});
  };
  
  const handleCustomInput = () => {
    const parsed = customInput
      .split(/[,\s]+/)
      .map(n => parseInt(n.trim()))
      .filter(n => !isNaN(n) && n > 0 && n <= 100);
    
    if (parsed.length > 0) {
      setArray(parsed);
      setSortedArray(null);
      setResults({});
    }
  };
  
  const handleSort = () => {
    const startTime = performance.now();
    const result = sortingFunctions[selectedAlgorithm](array);
    const endTime = performance.now();
    
    setSortedArray(result.sorted);
    setResults({
      algorithm: ALGORITHMS[selectedAlgorithm].name,
      comparisons: result.comparisons,
      swaps: result.swaps,
      time: (endTime - startTime).toFixed(3)
    });
  };
  
  const handleCompareAll = () => {
    const allResults = {};
    
    Object.entries(sortingFunctions).forEach(([key, fn]) => {
      const startTime = performance.now();
      const result = fn(array);
      const endTime = performance.now();
      
      allResults[key] = {
        name: ALGORITHMS[key].name,
        comparisons: result.comparisons,
        swaps: result.swaps,
        time: (endTime - startTime).toFixed(3)
      };
    });
    
    setSortedArray(sortingFunctions[selectedAlgorithm](array).sorted);
    setResults(allResults);
  };
  
  const maxValue = Math.max(...array, ...(sortedArray || []));
  
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
        >
          <ArrowLeft size={20} />
          <span>Back to Sorting</span>
        </button>
        
        <h1 className="text-2xl font-bold">Approach B: Interactive Playground</h1>
        <p className="text-gray-400">Experiment with arrays and compare performance metrics</p>
      </div>
      
      {/* Controls */}
      <div className="max-w-6xl mx-auto mb-8 space-y-4">
        {/* Array Controls */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
            <Hash size={16} />
            Array Configuration
          </h3>
          
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-400">Size:</label>
              <input
                type="range"
                min="5"
                max="50"
                value={arraySize}
                onChange={(e) => setArraySize(Number(e.target.value))}
                className="w-24"
              />
              <span className="text-sm font-mono w-8">{arraySize}</span>
            </div>
            
            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors text-sm"
            >
              <RotateCcw size={14} />
              Generate Random
            </button>
            
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="e.g., 5, 3, 8, 1, 9"
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm w-40 focus:outline-none focus:border-purple-500"
              />
              <button
                onClick={handleCustomInput}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
        
        {/* Algorithm Selection */}
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
            <ArrowUpDown size={16} />
            Algorithm Selection
          </h3>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.entries(ALGORITHMS).map(([key, algo]) => (
              <button
                key={key}
                onClick={() => setSelectedAlgorithm(key)}
                className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                  selectedAlgorithm === key
                    ? 'bg-purple-500 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {algo.name}
              </button>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
            <span>Time: <span className="text-purple-400 font-mono">{ALGORITHMS[selectedAlgorithm].timeAvg}</span></span>
            <span>Space: <span className="text-cyan-400 font-mono">{ALGORITHMS[selectedAlgorithm].space}</span></span>
            <span>Stable: <span className={ALGORITHMS[selectedAlgorithm].stable ? 'text-green-400' : 'text-red-400'}>
              {ALGORITHMS[selectedAlgorithm].stable ? 'Yes' : 'No'}
            </span></span>
          </div>
        </div>
      </div>
      
      {/* Visualization */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Original Array */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h4 className="text-sm font-medium mb-4 text-gray-400">Original Array</h4>
            <div className="flex items-end justify-center gap-1 h-[220px]">
              {array.map((value, index) => (
                <ArrayBar key={index} value={value} max={maxValue} />
              ))}
            </div>
            <div className="mt-2 text-xs text-gray-500 text-center font-mono truncate">
              [{array.slice(0, 10).join(', ')}{array.length > 10 ? ', ...' : ''}]
            </div>
          </div>
          
          {/* Sorted Array */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h4 className="text-sm font-medium mb-4 text-gray-400">Sorted Array</h4>
            <div className="flex items-end justify-center gap-1 h-[220px]">
              {sortedArray ? (
                sortedArray.map((value, index) => (
                  <ArrayBar key={index} value={value} max={maxValue} isHighlighted />
                ))
              ) : (
                <div className="flex items-center justify-center text-gray-500 text-sm">
                  Press "Sort" to see results
                </div>
              )}
            </div>
            {sortedArray && (
              <div className="mt-2 text-xs text-gray-500 text-center font-mono truncate">
                [{sortedArray.slice(0, 10).join(', ')}{sortedArray.length > 10 ? ', ...' : ''}]
              </div>
            )}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={handleSort}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all font-medium"
          >
            <Play size={18} />
            Sort with {ALGORITHMS[selectedAlgorithm].name}
          </button>
          
          <button
            onClick={handleCompareAll}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors font-medium"
          >
            <BarChart3 size={18} />
            Compare All Algorithms
          </button>
        </div>
      </div>
      
      {/* Results */}
      {Object.keys(results).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Timer size={20} className="text-purple-400" />
            Performance Results
          </h3>
          
          {results.algorithm ? (
            // Single algorithm result
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-400">{results.algorithm}</div>
                  <div className="text-xs text-gray-500">Algorithm</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-400">{results.comparisons}</div>
                  <div className="text-xs text-gray-500">Comparisons</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-pink-400">{results.swaps}</div>
                  <div className="text-xs text-gray-500">Swaps</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">{results.time}ms</div>
                  <div className="text-xs text-gray-500">Time</div>
                </div>
              </div>
            </div>
          ) : (
            // Comparison table
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-gray-400">Algorithm</th>
                    <th className="text-right py-3 px-4 text-gray-400">Comparisons</th>
                    <th className="text-right py-3 px-4 text-gray-400">Swaps</th>
                    <th className="text-right py-3 px-4 text-gray-400">Time (ms)</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(results)
                    .sort((a, b) => a[1].comparisons - b[1].comparisons)
                    .map(([key, result], index) => (
                      <tr key={key} className={`border-b border-white/5 ${index === 0 ? 'bg-green-500/10' : ''}`}>
                        <td className="py-3 px-4 font-medium">
                          {result.name}
                          {index === 0 && <span className="ml-2 text-xs text-green-400">Best</span>}
                        </td>
                        <td className="text-right py-3 px-4 font-mono text-cyan-400">{result.comparisons}</td>
                        <td className="text-right py-3 px-4 font-mono text-pink-400">{result.swaps}</td>
                        <td className="text-right py-3 px-4 font-mono text-gray-400">{result.time}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

/**
 * @fileoverview Sorting Algorithms - Approach A: Animated Comparison
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE VISUALIZATION + VISION/STORY
 * 
 * AI4VIS Tasks:
 * - Transformation: Data → sorted state visualization
 * - Comparison: Side-by-side algorithm performance
 * - Reasoning: Understanding algorithm behavior
 * 
 * Visual Encoding:
 * - Bar Height: Value magnitude
 * - Bar Color: Current state (comparing, swapping, sorted)
 * - Animation: Algorithm execution flow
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
  Zap
} from 'lucide-react';

const ALGORITHMS = {
  bubble: {
    name: 'Bubble Sort',
    color: 'from-red-500 to-orange-500',
    description: 'Repeatedly swaps adjacent elements if they are in wrong order'
  },
  quick: {
    name: 'Quick Sort',
    color: 'from-blue-500 to-cyan-500',
    description: 'Divides array using a pivot, recursively sorts partitions'
  },
  merge: {
    name: 'Merge Sort',
    color: 'from-purple-500 to-pink-500',
    description: 'Divides array in half, recursively sorts and merges'
  },
  insertion: {
    name: 'Insertion Sort',
    color: 'from-green-500 to-emerald-500',
    description: 'Builds sorted array one element at a time by insertion'
  }
};

function generateArray(size = 15) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 80) + 20);
}

// Sorting algorithm generators
function* bubbleSort(arr) {
  const array = [...arr];
  const n = array.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: [...array], comparing: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => n - 1 - k) };
      
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        yield { array: [...array], swapping: [j, j + 1], sorted: Array.from({ length: i }, (_, k) => n - 1 - k) };
      }
    }
  }
  
  yield { array: [...array], sorted: Array.from({ length: n }, (_, i) => i), done: true };
}

function* insertionSort(arr) {
  const array = [...arr];
  const n = array.length;
  const sorted = [0];
  
  for (let i = 1; i < n; i++) {
    const key = array[i];
    let j = i - 1;
    
    yield { array: [...array], comparing: [i], inserting: i, sorted: [...sorted] };
    
    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      yield { array: [...array], swapping: [j, j + 1], sorted: [...sorted] };
      j--;
    }
    
    array[j + 1] = key;
    sorted.push(i);
    yield { array: [...array], inserted: j + 1, sorted: [...sorted] };
  }
  
  yield { array: [...array], sorted: Array.from({ length: n }, (_, i) => i), done: true };
}

function* quickSort(arr, low = 0, high = arr.length - 1) {
  const array = [...arr];
  
  function* partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      yield { array: [...arr], comparing: [j, high], pivot: high };
      
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        yield { array: [...arr], swapping: [i, j], pivot: high };
      }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    yield { array: [...arr], swapping: [i + 1, high] };
    
    return i + 1;
  }
  
  const stack = [[low, high]];
  
  while (stack.length > 0) {
    const [l, h] = stack.pop();
    
    if (l < h) {
      let pi;
      for (const step of partition(array, l, h)) {
        pi = step.swapping ? step.swapping[0] : pi;
        yield step;
      }
      
      stack.push([l, pi - 1]);
      stack.push([pi + 1, h]);
    }
  }
  
  yield { array: [...array], sorted: Array.from({ length: array.length }, (_, i) => i), done: true };
}

function* mergeSort(arr) {
  const array = [...arr];
  const n = array.length;
  
  for (let size = 1; size < n; size *= 2) {
    for (let left = 0; left < n - 1; left += 2 * size) {
      const mid = Math.min(left + size - 1, n - 1);
      const right = Math.min(left + 2 * size - 1, n - 1);
      
      // Merge
      const leftArr = array.slice(left, mid + 1);
      const rightArr = array.slice(mid + 1, right + 1);
      let i = 0, j = 0, k = left;
      
      while (i < leftArr.length && j < rightArr.length) {
        yield { array: [...array], comparing: [left + i, mid + 1 + j], merging: true };
        
        if (leftArr[i] <= rightArr[j]) {
          array[k] = leftArr[i];
          i++;
        } else {
          array[k] = rightArr[j];
          j++;
        }
        yield { array: [...array], merged: k };
        k++;
      }
      
      while (i < leftArr.length) {
        array[k] = leftArr[i];
        yield { array: [...array], merged: k };
        i++;
        k++;
      }
      
      while (j < rightArr.length) {
        array[k] = rightArr[j];
        yield { array: [...array], merged: k };
        j++;
        k++;
      }
    }
  }
  
  yield { array: [...array], sorted: Array.from({ length: n }, (_, i) => i), done: true };
}

const ALGORITHM_GENERATORS = {
  bubble: bubbleSort,
  insertion: insertionSort,
  quick: quickSort,
  merge: mergeSort
};

function SortingVisualizer({ array, state, algorithmKey, maxHeight = 200 }) {
  const maxValue = Math.max(...array);
  const algo = ALGORITHMS[algorithmKey];
  
  const getBarColor = (index) => {
    if (state?.sorted?.includes(index)) return 'bg-green-500';
    if (state?.swapping?.includes(index)) return 'bg-red-500';
    if (state?.comparing?.includes(index)) return 'bg-yellow-500';
    if (state?.pivot === index) return 'bg-purple-500';
    if (state?.merged === index) return 'bg-cyan-500';
    return 'bg-gradient-to-t ' + algo.color;
  };
  
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium text-sm">{algo.name}</h4>
        {state?.done && (
          <span className="px-2 py-0.5 rounded-full text-xs bg-green-500/20 text-green-400">
            Sorted!
          </span>
        )}
      </div>
      
      <div className="flex items-end justify-center gap-1 h-[200px]">
        {array.map((value, index) => (
          <motion.div
            key={index}
            className={`w-4 rounded-t ${getBarColor(index)} transition-colors duration-150`}
            initial={{ height: 0 }}
            animate={{ height: `${(value / maxValue) * maxHeight}px` }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          />
        ))}
      </div>
      
      <p className="text-xs text-gray-500 mt-3 text-center">{algo.description}</p>
    </div>
  );
}

export default function ApproachA({ onBack }) {
  const [selectedAlgorithms, setSelectedAlgorithms] = useState(['bubble', 'quick']);
  const [arrays, setArrays] = useState({});
  const [states, setStates] = useState({});
  const [generators, setGenerators] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(100);
  const intervalRef = useRef(null);
  
  const initializeArrays = useCallback(() => {
    const baseArray = generateArray(15);
    const newArrays = {};
    const newStates = {};
    const newGenerators = {};
    
    selectedAlgorithms.forEach(algo => {
      newArrays[algo] = [...baseArray];
      newStates[algo] = { array: [...baseArray] };
      newGenerators[algo] = ALGORITHM_GENERATORS[algo]([...baseArray]);
    });
    
    setArrays(newArrays);
    setStates(newStates);
    setGenerators(newGenerators);
    setIsPlaying(false);
  }, [selectedAlgorithms]);
  
  useEffect(() => {
    initializeArrays();
  }, [initializeArrays]);
  
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        let allDone = true;
        
        setStates(prevStates => {
          const newStates = { ...prevStates };
          
          Object.keys(generators).forEach(algo => {
            if (!prevStates[algo]?.done) {
              const next = generators[algo].next();
              if (!next.done) {
                newStates[algo] = next.value;
                setArrays(prev => ({ ...prev, [algo]: next.value.array }));
                allDone = false;
              }
            }
          });
          
          return newStates;
        });
        
        if (allDone) {
          setIsPlaying(false);
          clearInterval(intervalRef.current);
        }
      }, 500 - speed * 4);
    }
    
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, generators, speed]);
  
  const step = () => {
    setStates(prevStates => {
      const newStates = { ...prevStates };
      
      Object.keys(generators).forEach(algo => {
        if (!prevStates[algo]?.done) {
          const next = generators[algo].next();
          if (!next.done) {
            newStates[algo] = next.value;
            setArrays(prev => ({ ...prev, [algo]: next.value.array }));
          }
        }
      });
      
      return newStates;
    });
  };
  
  const toggleAlgorithm = (algo) => {
    setSelectedAlgorithms(prev => {
      if (prev.includes(algo)) {
        return prev.filter(a => a !== algo);
      }
      if (prev.length < 4) {
        return [...prev, algo];
      }
      return prev;
    });
  };
  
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
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Approach A: Animated Comparison</h1>
            <p className="text-gray-400">Watch sorting algorithms race side-by-side</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={initializeArrays}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="Reset & Shuffle"
            >
              <Shuffle size={20} />
            </button>
            
            <button
              onClick={step}
              disabled={isPlaying}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
              title="Step"
            >
              <SkipForward size={20} />
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                isPlaying 
                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                  : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
              } transition-colors`}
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
      <div className="max-w-6xl mx-auto mb-6">
        <div className="flex flex-wrap gap-2">
          {Object.entries(ALGORITHMS).map(([key, algo]) => (
            <button
              key={key}
              onClick={() => toggleAlgorithm(key)}
              className={`px-4 py-2 rounded-lg border transition-all ${
                selectedAlgorithms.includes(key)
                  ? `bg-gradient-to-r ${algo.color} border-transparent text-white`
                  : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
              }`}
            >
              {algo.name}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">Select 1-4 algorithms to compare</p>
      </div>
      
      {/* Visualizers Grid */}
      <div className="max-w-6xl mx-auto">
        <div className={`grid gap-6 ${
          selectedAlgorithms.length === 1 ? 'grid-cols-1' :
          selectedAlgorithms.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
          'grid-cols-1 md:grid-cols-2'
        }`}>
          <AnimatePresence>
            {selectedAlgorithms.map(algo => (
              <motion.div
                key={algo}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <SortingVisualizer
                  array={arrays[algo] || []}
                  state={states[algo]}
                  algorithmKey={algo}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Legend */}
      <div className="max-w-6xl mx-auto mt-8">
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

/**
 * @fileoverview Arrays - Approach B: Interactive Playground
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE + HANDS-ON
 * 
 * Features:
 * - Build and manipulate arrays
 * - Real-time operation visualization
 * - Index tracking and complexity counter
 */

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Search,
  RotateCw,
  Undo2,
  Shuffle,
  Layers,
  Code2,
  CheckCircle,
  XCircle,
  ArrowLeftRight,
  Target
} from 'lucide-react';

export default function ApproachB({ onBack }) {
  const [arr, setArr] = useState([5, 12, 3, 8, 21, 7, 15, 9]);
  const [inputValue, setInputValue] = useState('');
  const [insertIndex, setInsertIndex] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [rotateK, setRotateK] = useState('2');
  const [foundIndex, setFoundIndex] = useState(-1);
  const [highlight, setHighlight] = useState([]);
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState(null);
  const [operationCount, setOperationCount] = useState(0);
  
  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 2000);
  };
  
  const saveHistory = () => {
    setHistory(prev => [...prev.slice(-9), [...arr]]);
  };
  
  const incrementOps = (count = 1) => {
    setOperationCount(prev => prev + count);
  };
  
  const pushEnd = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number', 'error');
      return;
    }
    saveHistory();
    setArr(prev => [...prev, value]);
    setInputValue('');
    incrementOps(1);
    showMessage(`Pushed ${value} to end - O(1)`, 'success');
    setHighlight([arr.length]);
    setTimeout(() => setHighlight([]), 1000);
  };
  
  const popEnd = () => {
    if (arr.length === 0) return;
    saveHistory();
    const removed = arr[arr.length - 1];
    setArr(prev => prev.slice(0, -1));
    incrementOps(1);
    showMessage(`Popped ${removed} from end - O(1)`, 'success');
  };
  
  const insertAt = () => {
    const value = parseInt(inputValue);
    const index = parseInt(insertIndex);
    if (isNaN(value)) {
      showMessage('Please enter a value', 'error');
      return;
    }
    if (isNaN(index) || index < 0 || index > arr.length) {
      showMessage('Invalid index', 'error');
      return;
    }
    saveHistory();
    const newArr = [...arr];
    newArr.splice(index, 0, value);
    setArr(newArr);
    setInputValue('');
    setInsertIndex('');
    incrementOps(arr.length - index + 1);
    showMessage(`Inserted ${value} at index ${index} - O(n-i) shifts`, 'success');
    setHighlight([index]);
    setTimeout(() => setHighlight([]), 1000);
  };
  
  const deleteAt = (index) => {
    if (arr.length === 0) return;
    saveHistory();
    const value = arr[index];
    const newArr = arr.filter((_, i) => i !== index);
    setArr(newArr);
    incrementOps(arr.length - index);
    showMessage(`Deleted ${value} at index ${index} - O(n-i) shifts`, 'success');
    setFoundIndex(-1);
  };
  
  const linearSearch = () => {
    const value = parseInt(searchValue);
    if (isNaN(value)) {
      showMessage('Enter value to search', 'error');
      return;
    }
    
    let found = -1;
    for (let i = 0; i < arr.length; i++) {
      incrementOps(1);
      if (arr[i] === value) {
        found = i;
        break;
      }
    }
    
    setFoundIndex(found);
    if (found === -1) {
      showMessage(`Value ${value} not found - O(n)`, 'error');
    } else {
      showMessage(`Found ${value} at index ${found} - O(n)`, 'success');
    }
  };
  
  const binarySearch = () => {
    const value = parseInt(searchValue);
    if (isNaN(value)) {
      showMessage('Enter value to search', 'error');
      return;
    }
    
    // First sort the array
    const sorted = [...arr].sort((a, b) => a - b);
    setArr(sorted);
    
    let left = 0, right = sorted.length - 1;
    let ops = 0;
    let found = -1;
    
    while (left <= right) {
      ops++;
      const mid = Math.floor((left + right) / 2);
      if (sorted[mid] === value) {
        found = mid;
        break;
      } else if (sorted[mid] < value) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    
    incrementOps(ops);
    setFoundIndex(found);
    if (found === -1) {
      showMessage(`Value ${value} not found - O(log n) = ${ops} ops`, 'error');
    } else {
      showMessage(`Found ${value} at index ${found} - O(log n) = ${ops} ops`, 'success');
    }
  };
  
  const rotateArray = () => {
    const k = parseInt(rotateK);
    if (isNaN(k) || arr.length === 0) return;
    
    saveHistory();
    const normalizedK = ((k % arr.length) + arr.length) % arr.length;
    const rotated = [...arr.slice(-normalizedK), ...arr.slice(0, -normalizedK)];
    setArr(rotated);
    incrementOps(arr.length * 3); // 3 reversals
    showMessage(`Rotated right by ${normalizedK} - O(n)`, 'success');
  };
  
  const sortArray = () => {
    saveHistory();
    const sorted = [...arr].sort((a, b) => a - b);
    setArr(sorted);
    incrementOps(Math.ceil(arr.length * Math.log2(arr.length)));
    showMessage(`Sorted array - O(n log n)`, 'success');
    setFoundIndex(-1);
  };
  
  const reverseArray = () => {
    saveHistory();
    setArr(prev => [...prev].reverse());
    incrementOps(arr.length);
    showMessage('Reversed array - O(n)', 'success');
    setFoundIndex(-1);
  };
  
  const undo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setArr(previous);
    showMessage('Undone', 'info');
    setFoundIndex(-1);
  };
  
  const generateRandom = () => {
    saveHistory();
    const count = Math.floor(Math.random() * 8) + 5;
    const newArr = Array.from({ length: count }, () => Math.floor(Math.random() * 99) + 1);
    setArr(newArr);
    showMessage(`Generated ${count} random elements`, 'success');
    setFoundIndex(-1);
    setOperationCount(0);
  };
  
  const clearAll = () => {
    if (arr.length === 0) return;
    saveHistory();
    setArr([]);
    showMessage('Array cleared', 'info');
    setFoundIndex(-1);
    setOperationCount(0);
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
              <h1 className="text-xl font-semibold">Arrays - Interactive Playground</h1>
              <p className="text-sm text-gray-400">Manipulate arrays and track operations</p>
            </div>
          </div>
          
          {/* Operation counter */}
          <div className="px-4 py-2 rounded-lg bg-orange-500/20 text-orange-400">
            <span className="text-sm">Operations: </span>
            <span className="font-mono font-bold">{operationCount}</span>
          </div>
        </div>
      </header>

      {/* Message toast */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg flex items-center gap-2 ${
              message.type === 'success' ? 'bg-green-500' :
              message.type === 'error' ? 'bg-red-500' : 'bg-orange-500'
            }`}
          >
            {message.type === 'success' ? <CheckCircle size={16} /> :
             message.type === 'error' ? <XCircle size={16} /> : null}
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Controls Grid */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Insert controls */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Plus size={16} className="text-orange-400" />
              Insert / Push
            </h3>
            <div className="space-y-2">
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Value"
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
              />
              <div className="flex gap-2">
                <button
                  onClick={pushEnd}
                  className="flex-1 px-3 py-2 rounded-lg bg-orange-500/20 text-orange-400 text-sm hover:bg-orange-500/30 transition-colors"
                >
                  Push End
                </button>
                <button
                  onClick={popEnd}
                  className="flex-1 px-3 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-colors"
                >
                  Pop End
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={insertIndex}
                  onChange={(e) => setInsertIndex(e.target.value)}
                  placeholder="Index"
                  className="w-20 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
                />
                <button
                  onClick={insertAt}
                  className="flex-1 px-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 text-sm hover:bg-cyan-500/30 transition-colors"
                >
                  Insert At
                </button>
              </div>
            </div>
          </div>
          
          {/* Search controls */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Search size={16} className="text-emerald-400" />
              Search
            </h3>
            <input
              type="number"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search value"
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 mb-2 text-sm"
            />
            <div className="flex gap-2">
              <button
                onClick={linearSearch}
                className="flex-1 px-3 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm hover:bg-emerald-500/30 transition-colors"
              >
                Linear O(n)
              </button>
              <button
                onClick={binarySearch}
                className="flex-1 px-3 py-2 rounded-lg bg-purple-500/20 text-purple-400 text-sm hover:bg-purple-500/30 transition-colors"
                title="Sorts array first"
              >
                Binary O(log n)
              </button>
            </div>
          </div>
          
          {/* Rotate/Transform */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <RotateCw size={16} className="text-amber-400" />
              Transform
            </h3>
            <div className="flex gap-2 mb-2">
              <input
                type="number"
                value={rotateK}
                onChange={(e) => setRotateK(e.target.value)}
                placeholder="k"
                className="w-16 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm"
              />
              <button
                onClick={rotateArray}
                className="flex-1 px-3 py-2 rounded-lg bg-amber-500/20 text-amber-400 text-sm hover:bg-amber-500/30 transition-colors"
              >
                Rotate Right
              </button>
            </div>
            <div className="flex gap-2">
              <button
                onClick={sortArray}
                className="flex-1 px-3 py-2 rounded-lg bg-blue-500/20 text-blue-400 text-sm hover:bg-blue-500/30 transition-colors"
              >
                Sort
              </button>
              <button
                onClick={reverseArray}
                className="flex-1 px-3 py-2 rounded-lg bg-pink-500/20 text-pink-400 text-sm hover:bg-pink-500/30 transition-colors"
              >
                Reverse
              </button>
            </div>
          </div>
          
          {/* Utils */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Layers size={16} className="text-blue-400" />
              Utilities
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={undo}
                disabled={history.length === 0}
                className="px-3 py-2 rounded-lg bg-white/10 text-gray-300 text-sm hover:bg-white/20 transition-colors disabled:opacity-50"
              >
                <Undo2 size={14} className="inline mr-1" />
                Undo
              </button>
              <button
                onClick={generateRandom}
                className="px-3 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm hover:bg-indigo-500/30 transition-colors"
              >
                Random
              </button>
              <button
                onClick={clearAll}
                className="px-3 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-colors"
              >
                Clear
              </button>
              <button
                onClick={() => setOperationCount(0)}
                className="px-3 py-2 rounded-lg bg-gray-500/20 text-gray-400 text-sm hover:bg-gray-500/30 transition-colors"
              >
                Reset Ops
              </button>
            </div>
          </div>
        </div>

        {/* Array Visualization */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">Array Visualization</h3>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Length: <span className="text-orange-400 font-mono">{arr.length}</span></span>
              <span>Click element to delete</span>
            </div>
          </div>
          
          <div className="min-h-[200px] flex items-center overflow-x-auto pb-4">
            {arr.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <Layers size={48} className="mb-4 opacity-30" />
                <p>Empty Array</p>
                <p className="text-xs mt-1">Add elements to get started</p>
              </div>
            ) : (
              <div className="flex items-end gap-1">
                {arr.map((value, index) => {
                  const maxVal = Math.max(...arr);
                  const barHeight = Math.max(40, (value / maxVal) * 150);
                  const isFound = foundIndex === index;
                  const isHighlighted = highlight.includes(index);
                  
                  return (
                    <motion.div
                      key={`${index}-${value}`}
                      layout
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        y: isFound || isHighlighted ? -10 : 0
                      }}
                      className="relative group"
                    >
                      {/* Index label */}
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">
                        [{index}]
                      </span>
                      
                      {/* Bar */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        onClick={() => deleteAt(index)}
                        className={`w-12 rounded-t flex items-end justify-center pb-1 transition-all ${
                          isFound 
                            ? 'bg-gradient-to-t from-green-600 to-green-400'
                            : isHighlighted
                            ? 'bg-gradient-to-t from-cyan-600 to-cyan-400'
                            : 'bg-gradient-to-t from-orange-600/50 to-orange-400/50 hover:from-red-600/50 hover:to-red-400/50'
                        }`}
                        style={{ height: barHeight }}
                        title="Click to delete"
                      >
                        <span className="text-sm font-mono font-bold">{value}</span>
                      </motion.button>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
          
          {/* Array representation */}
          {arr.length > 0 && (
            <div className="mt-4 p-3 rounded-lg bg-black/30 font-mono text-sm overflow-x-auto">
              <span className="text-gray-500">arr = </span>
              <span className="text-orange-400">[</span>
              {arr.map((v, i) => (
                <span key={i}>
                  <span className={foundIndex === i ? 'text-green-400' : 'text-white'}>{v}</span>
                  {i < arr.length - 1 && <span className="text-gray-500">, </span>}
                </span>
              ))}
              <span className="text-orange-400">]</span>
            </div>
          )}
        </div>

        {/* Complexity reference */}
        <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
            <Code2 size={16} className="text-orange-400" />
            Python List Operations Complexity
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-400">list[i]:</span>
              <span className="ml-2 font-mono text-green-400">O(1)</span>
            </div>
            <div>
              <span className="text-gray-400">append():</span>
              <span className="ml-2 font-mono text-green-400">O(1)*</span>
            </div>
            <div>
              <span className="text-gray-400">pop():</span>
              <span className="ml-2 font-mono text-green-400">O(1)</span>
            </div>
            <div>
              <span className="text-gray-400">insert(i):</span>
              <span className="ml-2 font-mono text-amber-400">O(n)</span>
            </div>
            <div>
              <span className="text-gray-400">remove():</span>
              <span className="ml-2 font-mono text-amber-400">O(n)</span>
            </div>
            <div>
              <span className="text-gray-400">x in list:</span>
              <span className="ml-2 font-mono text-amber-400">O(n)</span>
            </div>
            <div>
              <span className="text-gray-400">sort():</span>
              <span className="ml-2 font-mono text-amber-400">O(n log n)</span>
            </div>
            <div>
              <span className="text-gray-400">reverse():</span>
              <span className="ml-2 font-mono text-amber-400">O(n)</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">* Amortized - occasional O(n) resize</p>
        </div>
      </main>
    </div>
  );
}

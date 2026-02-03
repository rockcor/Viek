/**
 * @fileoverview Linked Lists - Approach B: Interactive Playground
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE + HANDS-ON
 * 
 * Features:
 * - Build and manipulate linked lists
 * - Real-time visualization
 * - Operation history and undo
 */

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, Reorder } from 'framer-motion';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Search,
  RotateCw,
  Undo2,
  Shuffle,
  Link2,
  Unlink,
  Code2,
  CheckCircle,
  XCircle
} from 'lucide-react';

export default function ApproachB({ onBack }) {
  const [nodes, setNodes] = useState([
    { id: 1, value: 10 },
    { id: 2, value: 25 },
    { id: 3, value: 15 }
  ]);
  const [nextId, setNextId] = useState(4);
  const [inputValue, setInputValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [foundIndex, setFoundIndex] = useState(-1);
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState(null);
  const [listType, setListType] = useState('singly'); // 'singly' | 'doubly' | 'circular'
  
  const showMessage = (text, type = 'info') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 2000);
  };
  
  const saveHistory = () => {
    setHistory(prev => [...prev.slice(-9), nodes.map(n => ({ ...n }))]);
  };
  
  const insertHead = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number', 'error');
      return;
    }
    saveHistory();
    setNodes(prev => [{ id: nextId, value }, ...prev]);
    setNextId(prev => prev + 1);
    setInputValue('');
    showMessage(`Inserted ${value} at head`, 'success');
  };
  
  const insertTail = () => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number', 'error');
      return;
    }
    saveHistory();
    setNodes(prev => [...prev, { id: nextId, value }]);
    setNextId(prev => prev + 1);
    setInputValue('');
    showMessage(`Inserted ${value} at tail`, 'success');
  };
  
  const insertAt = (index) => {
    const value = parseInt(inputValue);
    if (isNaN(value)) {
      showMessage('Please enter a valid number', 'error');
      return;
    }
    saveHistory();
    const newNodes = [...nodes];
    newNodes.splice(index, 0, { id: nextId, value });
    setNodes(newNodes);
    setNextId(prev => prev + 1);
    setInputValue('');
    showMessage(`Inserted ${value} at position ${index}`, 'success');
  };
  
  const deleteNode = (index) => {
    if (nodes.length === 0) return;
    saveHistory();
    const value = nodes[index].value;
    setNodes(prev => prev.filter((_, i) => i !== index));
    showMessage(`Deleted ${value}`, 'success');
    setFoundIndex(-1);
  };
  
  const search = () => {
    const value = parseInt(searchValue);
    if (isNaN(value)) {
      showMessage('Please enter a value to search', 'error');
      return;
    }
    const index = nodes.findIndex(n => n.value === value);
    setFoundIndex(index);
    if (index === -1) {
      showMessage(`Value ${value} not found`, 'error');
    } else {
      showMessage(`Found ${value} at index ${index}`, 'success');
    }
  };
  
  const reverseList = () => {
    if (nodes.length <= 1) return;
    saveHistory();
    setNodes(prev => [...prev].reverse());
    showMessage('List reversed!', 'success');
    setFoundIndex(-1);
  };
  
  const undo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setNodes(previous);
    showMessage('Undone', 'info');
    setFoundIndex(-1);
  };
  
  const generateRandom = () => {
    saveHistory();
    const count = Math.floor(Math.random() * 5) + 3;
    const newNodes = Array.from({ length: count }, (_, i) => ({
      id: nextId + i,
      value: Math.floor(Math.random() * 99) + 1
    }));
    setNodes(newNodes);
    setNextId(prev => prev + count);
    showMessage(`Generated ${count} random nodes`, 'success');
    setFoundIndex(-1);
  };
  
  const clearAll = () => {
    if (nodes.length === 0) return;
    saveHistory();
    setNodes([]);
    showMessage('List cleared', 'info');
    setFoundIndex(-1);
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
              <h1 className="text-xl font-semibold">Linked Lists - Interactive Playground</h1>
              <p className="text-sm text-gray-400">Build and manipulate lists hands-on</p>
            </div>
          </div>
          
          {/* List type selector */}
          <div className="flex items-center gap-2">
            {['singly', 'doubly', 'circular'].map(type => (
              <button
                key={type}
                onClick={() => setListType(type)}
                className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-all ${
                  listType === type 
                    ? 'bg-cyan-500 text-white' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {type}
              </button>
            ))}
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
              message.type === 'error' ? 'bg-red-500' : 'bg-cyan-500'
            }`}
          >
            {message.type === 'success' ? <CheckCircle size={16} /> :
             message.type === 'error' ? <XCircle size={16} /> : null}
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Controls */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Insert controls */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Plus size={16} className="text-cyan-400" />
              Insert Node
            </h3>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter value"
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 mb-3 text-sm"
              onKeyDown={(e) => e.key === 'Enter' && insertTail()}
            />
            <div className="flex gap-2">
              <button
                onClick={insertHead}
                className="flex-1 px-3 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 text-sm hover:bg-cyan-500/30 transition-colors"
              >
                At Head
              </button>
              <button
                onClick={insertTail}
                className="flex-1 px-3 py-2 rounded-lg bg-purple-500/20 text-purple-400 text-sm hover:bg-purple-500/30 transition-colors"
              >
                At Tail
              </button>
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
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 mb-3 text-sm"
              onKeyDown={(e) => e.key === 'Enter' && search()}
            />
            <button
              onClick={search}
              className="w-full px-3 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm hover:bg-emerald-500/30 transition-colors"
            >
              Find Value
            </button>
          </div>
          
          {/* Actions */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <RotateCw size={16} className="text-amber-400" />
              Operations
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={reverseList}
                disabled={nodes.length <= 1}
                className="px-3 py-2 rounded-lg bg-amber-500/20 text-amber-400 text-sm hover:bg-amber-500/30 transition-colors disabled:opacity-50"
              >
                Reverse
              </button>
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
                className="px-3 py-2 rounded-lg bg-pink-500/20 text-pink-400 text-sm hover:bg-pink-500/30 transition-colors"
              >
                Random
              </button>
              <button
                onClick={clearAll}
                disabled={nodes.length === 0}
                className="px-3 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm hover:bg-red-500/30 transition-colors disabled:opacity-50"
              >
                Clear
              </button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
              <Link2 size={16} className="text-blue-400" />
              List Info
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Size:</span>
                <span className="font-mono text-cyan-400">{nodes.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Head:</span>
                <span className="font-mono text-cyan-400">{nodes[0]?.value ?? 'NULL'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Tail:</span>
                <span className="font-mono text-cyan-400">{nodes[nodes.length - 1]?.value ?? 'NULL'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Type:</span>
                <span className="font-mono text-purple-400 capitalize">{listType}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visualization */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">Linked List Visualization</h3>
            <span className="text-xs text-gray-500">Click a node to delete, click arrow to insert</span>
          </div>
          
          <div className="min-h-[200px] flex items-center overflow-x-auto pb-4">
            {nodes.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <Unlink size={48} className="mb-4 opacity-30" />
                <p>Empty List</p>
                <p className="text-xs mt-1">Add nodes to get started</p>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 mr-2">Head →</span>
                
                {/* Insert at head button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => insertAt(0)}
                  className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center hover:bg-green-500/30 transition-colors"
                  title="Insert before head"
                >
                  <Plus size={16} />
                </motion.button>
                
                {nodes.map((node, index) => (
                  <React.Fragment key={node.id}>
                    {/* Node */}
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        y: foundIndex === index ? -10 : 0
                      }}
                      exit={{ opacity: 0, scale: 0 }}
                      className="relative group"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        onClick={() => deleteNode(index)}
                        className={`w-20 h-20 rounded-xl flex flex-col items-center justify-center transition-all ${
                          foundIndex === index 
                            ? 'bg-gradient-to-br from-emerald-500 to-teal-500 ring-4 ring-emerald-500/30'
                            : 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/30 hover:border-red-500/50'
                        }`}
                        title="Click to delete"
                      >
                        <span className="text-2xl font-bold">{node.value}</span>
                        <span className="text-xs text-gray-400">#{index}</span>
                        
                        {/* Delete indicator on hover */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          className="absolute inset-0 rounded-xl bg-red-500/20 flex items-center justify-center"
                        >
                          <Trash2 size={20} className="text-red-400" />
                        </motion.div>
                      </motion.button>
                      
                      {/* Labels */}
                      {index === 0 && (
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-cyan-400 bg-cyan-500/20 px-2 py-0.5 rounded">HEAD</span>
                      )}
                      {index === nodes.length - 1 && (
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-purple-400 bg-purple-500/20 px-2 py-0.5 rounded">TAIL</span>
                      )}
                    </motion.div>
                    
                    {/* Arrow / Insert button */}
                    <div className="flex items-center">
                      {listType === 'doubly' && index > 0 && (
                        <span className="text-purple-400 text-lg">←</span>
                      )}
                      
                      {index < nodes.length - 1 ? (
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          onClick={() => insertAt(index + 1)}
                          className="w-12 flex items-center justify-center text-cyan-500 hover:text-green-400 transition-colors group"
                          title="Click to insert here"
                        >
                          <span className="group-hover:hidden">→</span>
                          <Plus size={16} className="hidden group-hover:block text-green-400" />
                        </motion.button>
                      ) : listType === 'circular' ? (
                        <div className="flex items-center text-amber-400">
                          <span>→</span>
                          <motion.div
                            animate={{ 
                              x: [0, 5, 0],
                            }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            ↩
                          </motion.div>
                        </div>
                      ) : (
                        <span className="ml-2 text-sm text-gray-500">→ NULL</span>
                      )}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Operation complexity reference */}
        <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
          <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
            <Code2 size={16} className="text-cyan-400" />
            Time Complexity Reference
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-400">Insert Head:</span>
              <span className="ml-2 font-mono text-green-400">O(1)</span>
            </div>
            <div>
              <span className="text-gray-400">Insert Tail:</span>
              <span className="ml-2 font-mono text-amber-400">O(n)*</span>
            </div>
            <div>
              <span className="text-gray-400">Delete:</span>
              <span className="ml-2 font-mono text-amber-400">O(n)</span>
            </div>
            <div>
              <span className="text-gray-400">Search:</span>
              <span className="ml-2 font-mono text-amber-400">O(n)</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">* O(1) with tail pointer</p>
        </div>
      </main>
    </div>
  );
}

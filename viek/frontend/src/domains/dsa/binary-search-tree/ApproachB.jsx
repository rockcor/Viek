import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Trash2, RotateCcw, Terminal } from 'lucide-react';
import { SuccessToast } from '../../../components';
import { useConfetti, useLocalStorage } from '../../../hooks';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                    APPROACH B: INTERACTIVE PLAYGROUND                        ║
 * ║                         VI Type Documentation                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  VI CATEGORY: INTERACTIVE VISUALIZATION (Direct Manipulation)                ║
 * ║  ─────────────────────────────────────────────────────────────────────────── ║
 * ║  Reference: Meyer (2008) - "Interactive visualizations allow to access,     ║
 * ║  control, explore, combine and manipulate different types of data"           ║
 * ║                                                                              ║
 * ║  AI4VIS TASKS:                                                               ║
 * ║  • Transformation - User input → visual structure change                     ║
 * ║  • Recommendation - Guided suggestions for operations                        ║
 * ║  • Reasoning - Learn by doing, observe consequences                          ║
 * ║                                                                              ║
 * ║  BURKHARD FRAMEWORK:                                                         ║
 * ║  • Function Type: Elaboration (hands-on), New Insights (experimentation)     ║
 * ║  • Knowledge Type: Know-How (procedural knowledge through practice)          ║
 * ║  • Recipient Type: Learners who prefer active exploration                    ║
 * ║                                                                              ║
 * ║  VISUAL ENCODING:                                                            ║
 * ║  • Node-Link Diagram: Tree structure with real-time updates                  ║
 * ║  • Color Highlight: Operation feedback (green=found, red=not found)          ║
 * ║  • Operation Log: Textual history of actions                                 ║
 * ║  • Stats Panel: Quantitative operation metrics                               ║
 * ║                                                                              ║
 * ║  INTERACTION PATTERNS:                                                       ║
 * ║  • Insert: Direct manipulation of tree structure                             ║
 * ║  • Search: Query with visual path highlighting                               ║
 * ║  • Delete: Removal with structure reorganization                             ║
 * ║  • Reset: Clean slate for new experiments                                    ║
 * ║  • Input → Execute → Observe → Iterate cycle                                 ║
 * ║                                                                              ║
 * ║  LEARNING THEORY APPLICATION:                                                ║
 * ║  • Constructivism: Build knowledge through active experimentation            ║
 * ║  • Immediate Feedback: See consequences of actions instantly                 ║
 * ║  • Safe Failure: Reset enables risk-free exploration                         ║
 * ║                                                                              ║
 * ║  GAMIFICATION ELEMENTS:                                                      ║
 * ║  • Operation counter (stats tracking)                                        ║
 * ║  • Success celebrations                                                      ║
 * ║  • Persistent stats via localStorage                                         ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.id = Math.random().toString(36).substr(2, 9);
  }
}

const ApproachB = ({ onProgress }) => {
  const [root, setRoot] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [highlightedNode, setHighlightedNode] = useState(null);
  const [operationLog, setOperationLog] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [stats, setStats] = useLocalStorage('bst-playground-stats', { 
    insertions: 0, 
    searches: 0, 
    deletions: 0 
  });
  
  const { celebrate } = useConfetti();

  const insert = useCallback((value) => {
    const numValue = parseInt(value, 10);
    if (isNaN(numValue)) return;

    setRoot(prevRoot => {
      const newNode = new BSTNode(numValue);
      
      if (!prevRoot) {
        addLog('insert', `Created root with value ${numValue}`);
        return newNode;
      }

      let current = prevRoot;
      while (true) {
        if (numValue < current.value) {
          if (!current.left) {
            current.left = newNode;
            addLog('insert', `Inserted ${numValue} as left child of ${current.value}`);
            break;
          }
          current = current.left;
        } else {
          if (!current.right) {
            current.right = newNode;
            addLog('insert', `Inserted ${numValue} as right child of ${current.value}`);
            break;
          }
          current = current.right;
        }
      }
      return { ...prevRoot };
    });

    setStats(prev => ({ ...prev, insertions: prev.insertions + 1 }));
    setHighlightedNode(numValue);
    setTimeout(() => setHighlightedNode(null), 1000);
    setInputValue('');
    
    if ((stats.insertions + 1) % 5 === 0) {
      celebrate();
      setShowSuccess(true);
    }
    
    onProgress?.(Math.min(100, (stats.insertions + stats.searches + stats.deletions) * 5));
  }, [stats, celebrate, onProgress, setStats]);

  const search = useCallback((value) => {
    const numValue = parseInt(value, 10);
    if (isNaN(numValue) || !root) {
      setSearchResult({ found: false, value: numValue });
      return;
    }

    let current = root;
    const path = [];

    const animatePath = async () => {
      while (current) {
        path.push(current.value);
        setHighlightedNode(current.value);
        await new Promise(r => setTimeout(r, 400));

        if (numValue === current.value) {
          setSearchResult({ found: true, value: numValue, path });
          addLog('search', `Found ${numValue} after visiting: ${path.join(' → ')}`);
          setStats(prev => ({ ...prev, searches: prev.searches + 1 }));
          return;
        }

        current = numValue < current.value ? current.left : current.right;
      }

      setSearchResult({ found: false, value: numValue, path });
      addLog('search', `${numValue} not found. Visited: ${path.join(' → ')}`);
      setHighlightedNode(null);
    };

    animatePath();
    setSearchValue('');
  }, [root, setStats]);

  const deleteNode = useCallback((value) => {
    const numValue = parseInt(value, 10);
    if (isNaN(numValue)) return;

    const deleteHelper = (node, val) => {
      if (!node) return null;
      if (val < node.value) {
        node.left = deleteHelper(node.left, val);
      } else if (val > node.value) {
        node.right = deleteHelper(node.right, val);
      } else {
        if (!node.left && !node.right) return null;
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        let successor = node.right;
        while (successor.left) successor = successor.left;
        node.value = successor.value;
        node.right = deleteHelper(node.right, successor.value);
      }
      return node;
    };

    setRoot(prevRoot => {
      const newRoot = deleteHelper(prevRoot ? { ...prevRoot } : null, numValue);
      addLog('delete', `Deleted node with value ${numValue}`);
      return newRoot;
    });
    setStats(prev => ({ ...prev, deletions: prev.deletions + 1 }));
  }, [setStats]);

  const addLog = (type, message) => {
    const icons = { insert: '➕', search: '🔍', delete: '🗑️' };
    const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setOperationLog(prev => [
      { type, message, icon: icons[type], time },
      ...prev.slice(0, 9)
    ]);
  };

  const reset = () => {
    setRoot(null);
    setOperationLog([]);
    setSearchResult(null);
    setHighlightedNode(null);
    addLog('info', 'Tree reset');
  };

  const calculatePositions = (node, x = 300, y = 40, level = 0, positions = {}) => {
    if (!node) return positions;
    const spacing = 120 / (level + 1);
    positions[node.value] = { x, y, id: node.id };
    calculatePositions(node.left, x - spacing, y + 60, level + 1, positions);
    calculatePositions(node.right, x + spacing, y + 60, level + 1, positions);
    return positions;
  };

  const positions = calculatePositions(root);
  const nodeList = Object.entries(positions);

  const findNode = (node, value) => {
    if (!node) return null;
    if (node.value === value) return node;
    if (value < node.value) return findNode(node.left, value);
    return findNode(node.right, value);
  };

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">🧪</span>
              Interactive Playground
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Build your own BST by inserting, searching, and deleting nodes
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Terminal className="w-4 h-4" />
            <span className="font-mono">
              {stats.insertions}i · {stats.searches}s · {stats.deletions}d
            </span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Controls Panel */}
          <div className="space-y-4">
            {/* Insert */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <h3 className="font-medium text-white mb-3 flex items-center gap-2">
                <Plus className="w-4 h-4 text-emerald-400" />
                Insert Node
              </h3>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && insert(inputValue)}
                  placeholder="Value..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50"
                />
                <button 
                  onClick={() => insert(inputValue)} 
                  className="px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <h3 className="font-medium text-white mb-3 flex items-center gap-2">
                <Search className="w-4 h-4 text-cyan-400" />
                Search Node
              </h3>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && search(searchValue)}
                  placeholder="Search..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50"
                />
                <button 
                  onClick={() => search(searchValue)} 
                  className="px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors"
                >
                  Find
                </button>
              </div>
              {searchResult && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-3 p-2 rounded-lg text-sm ${
                    searchResult.found 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  }`}
                >
                  {searchResult.found 
                    ? `✓ Found ${searchResult.value}!` 
                    : `✗ ${searchResult.value} not found`}
                </motion.div>
              )}
            </div>

            {/* Delete info */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <h3 className="font-medium text-white mb-2 flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-rose-400" />
                Delete Node
              </h3>
              <p className="text-sm text-gray-500">
                Click any node in the tree to delete it
              </p>
            </div>

            {/* Reset */}
            <button 
              onClick={reset} 
              className="w-full px-4 py-2.5 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Tree
            </button>
          </div>

          {/* Visualization */}
          <div className="lg:col-span-2">
            <div className="bg-[#0a0a0f] rounded-xl p-4 min-h-[300px] relative border border-white/5">
              {!root ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-gray-500 mb-1">Tree is empty</p>
                    <p className="text-sm text-gray-600">Insert a node to get started</p>
                  </div>
                </div>
              ) : (
                <svg viewBox="0 0 600 300" className="w-full h-full">
                  {/* Edges */}
                  {nodeList.map(([value, pos]) => {
                    const node = findNode(root, parseInt(value));
                    if (!node) return null;
                    return (
                      <React.Fragment key={`edges-${value}`}>
                        {node.left && positions[node.left.value] && (
                          <line
                            x1={pos.x}
                            y1={pos.y}
                            x2={positions[node.left.value].x}
                            y2={positions[node.left.value].y}
                            stroke="rgba(99, 102, 241, 0.3)"
                            strokeWidth="2"
                          />
                        )}
                        {node.right && positions[node.right.value] && (
                          <line
                            x1={pos.x}
                            y1={pos.y}
                            x2={positions[node.right.value].x}
                            y2={positions[node.right.value].y}
                            stroke="rgba(99, 102, 241, 0.3)"
                            strokeWidth="2"
                          />
                        )}
                      </React.Fragment>
                    );
                  })}

                  {/* Nodes */}
                  <AnimatePresence>
                    {nodeList.map(([value, pos]) => {
                      const numValue = parseInt(value);
                      const isHighlighted = highlightedNode === numValue;
                      
                      return (
                        <motion.g
                          key={pos.id}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          onClick={() => deleteNode(value)}
                          style={{ cursor: 'pointer' }}
                        >
                          <circle
                            cx={pos.x}
                            cy={pos.y}
                            r={isHighlighted ? 24 : 20}
                            fill={isHighlighted ? '#22d3ee' : '#1e1e2e'}
                            stroke={isHighlighted ? '#67e8f9' : '#4b5563'}
                            strokeWidth="2"
                            className="transition-all duration-200 hover:fill-rose-500/30 hover:stroke-rose-400"
                          />
                          <text
                            x={pos.x}
                            y={pos.y}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="white"
                            fontWeight="600"
                            fontSize="12"
                            className="pointer-events-none"
                          >
                            {value}
                          </text>
                        </motion.g>
                      );
                    })}
                  </AnimatePresence>
                </svg>
              )}
            </div>

            {/* Operation Log */}
            <div className="mt-4 bg-[#0a0a0f] rounded-xl p-4 border border-white/5 max-h-32 overflow-y-auto">
              <div className="flex items-center gap-2 mb-2">
                <Terminal className="w-4 h-4 text-gray-500" />
                <span className="text-xs font-mono text-gray-500">Operation Log</span>
              </div>
              <div className="space-y-1 font-mono text-xs">
                {operationLog.length === 0 ? (
                  <p className="text-gray-600">No operations yet...</p>
                ) : (
                  operationLog.map((log, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-gray-400"
                    >
                      <span className="text-gray-600">[{log.time}]</span>{' '}
                      <span>{log.icon}</span>{' '}
                      <span>{log.message}</span>
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <SuccessToast
        show={showSuccess}
        message="Great progress! Keep exploring!"
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};

export default ApproachB;

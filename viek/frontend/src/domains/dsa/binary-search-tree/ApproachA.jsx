import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Pause, SkipForward, SkipBack, RotateCcw, Settings,
  Code2, Lightbulb, ChevronDown, ChevronUp, ExternalLink, Zap
} from 'lucide-react';
import { SuccessToast } from '../../../components';
import { useKeyboardShortcuts, useConfetti } from '../../../hooks';

/**
 * APPROACH A: ANIMATED DEMONSTRATION with Code Tracing
 * Enhanced with synchronous code illustration and practical knowledge
 */

// BST Code with line descriptions
const BST_CODE = {
  insert: {
    name: 'BST Insert',
    code: `def insert(self, value):
    if self.root is None:
        self.root = Node(value)
        return
    
    current = self.root
    while True:
        if value < current.value:
            if current.left is None:
                current.left = Node(value)
                return
            current = current.left
        else:
            if current.right is None:
                current.right = Node(value)
                return
            current = current.right`,
    lines: [
      { line: 0, text: 'def insert(self, value):', desc: 'Insert method' },
      { line: 1, text: '    if self.root is None:', desc: 'Check if tree is empty' },
      { line: 2, text: '        self.root = Node(value)', desc: 'Create root node' },
      { line: 3, text: '        return', desc: 'Done - tree was empty' },
      { line: 4, text: '', desc: '' },
      { line: 5, text: '    current = self.root', desc: 'Start at root' },
      { line: 6, text: '    while True:', desc: 'Traverse until insertion point' },
      { line: 7, text: '        if value < current.value:', desc: 'Compare with current node' },
      { line: 8, text: '            if current.left is None:', desc: 'Check if left child exists' },
      { line: 9, text: '                current.left = Node(value)', desc: 'Insert as left child' },
      { line: 10, text: '                return', desc: 'Done - inserted left' },
      { line: 11, text: '            current = current.left', desc: 'Move to left child' },
      { line: 12, text: '        else:', desc: 'Value >= current' },
      { line: 13, text: '            if current.right is None:', desc: 'Check if right child exists' },
      { line: 14, text: '                current.right = Node(value)', desc: 'Insert as right child' },
      { line: 15, text: '                return', desc: 'Done - inserted right' },
      { line: 16, text: '            current = current.right', desc: 'Move to right child' },
    ]
  }
};

// Practical knowledge about BST
const PRACTICAL_KNOWLEDGE = {
  realWorld: [
    'Database indexing (B-trees are a generalization)',
    'File system directory structures',
    'Expression parsing in compilers',
    'Auto-complete and spell checkers (Trie is a variant)',
  ],
  pythonUsage: {
    package: 'No built-in BST in Python stdlib',
    alternatives: [
      { name: 'sortedcontainers', desc: 'SortedList, SortedDict - B-tree based, pip install sortedcontainers' },
      { name: 'bintrees', desc: 'AVLTree, RBTree - self-balancing BSTs' },
      { name: 'bisect', desc: 'Binary search on sorted lists (not a tree)' },
    ],
    note: 'Python dicts use hash tables (O(1) avg) instead of BST (O(log n))'
  },
  advantages: [
    'O(log n) search, insert, delete for balanced trees',
    'Maintains sorted order (in-order traversal)',
    'Efficient range queries',
    'No hash function needed (unlike hash tables)',
  ],
  disadvantages: [
    'O(n) worst case if unbalanced (degrades to linked list)',
    'More memory overhead than arrays',
    'Cache-unfriendly due to pointer chasing',
    'Self-balancing variants (AVL, Red-Black) have complex implementation',
  ],
  hardwareNotes: [
    'Pointer chasing causes cache misses - each node access may miss L1/L2 cache',
    'B-trees preferred for disk storage (minimize disk seeks)',
    'Modern CPUs favor arrays due to prefetching and cache lines',
    'For small datasets, linear search on arrays often faster due to cache',
  ],
  vsHashTable: {
    bst: ['Sorted order', 'Range queries', 'O(log n) guaranteed', 'No hash collisions'],
    hash: ['O(1) average', 'Better cache locality', 'Simpler implementation', 'No balancing needed'],
  }
};

class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

const buildTreeWithCodeLines = (values) => {
  if (!values.length) return { root: null, steps: [] };
  
  let root = null;
  const steps = [];
  
  values.forEach((value) => {
    const newNode = new BSTNode(value);
    if (!root) {
      root = newNode;
      steps.push({ type: 'check', message: `Insert ${value}: Check if tree is empty`, line: 1, highlight: [] });
      steps.push({ type: 'insert', value, message: `Tree is empty - create root node with ${value}`, line: 2, path: [], highlight: [value] });
    } else {
      steps.push({ type: 'check', message: `Insert ${value}: Tree not empty, start at root`, line: 5, highlight: [root.value] });
      
      let current = root;
      const path = [];
      
      while (true) {
        path.push(current.value);
        steps.push({ type: 'loop', message: `At node ${current.value}, comparing with ${value}`, line: 6, path: [...path], highlight: [current.value] });
        
        if (value < current.value) {
          steps.push({ type: 'compare', value, current: current.value, direction: 'left', message: `${value} < ${current.value} → go left`, line: 7, path: [...path], highlight: [current.value] });
          
          if (!current.left) {
            steps.push({ type: 'check', message: `Left child is empty`, line: 8, path: [...path], highlight: [current.value] });
            current.left = newNode;
            steps.push({ type: 'insert', value, message: `Insert ${value} as left child of ${current.value}`, line: 9, path: [...path], highlight: [value] });
            break;
          }
          steps.push({ type: 'move', message: `Move to left child`, line: 11, path: [...path], highlight: [current.left.value] });
          current = current.left;
        } else {
          steps.push({ type: 'compare', value, current: current.value, direction: 'right', message: `${value} ≥ ${current.value} → go right`, line: 12, path: [...path], highlight: [current.value] });
          
          if (!current.right) {
            steps.push({ type: 'check', message: `Right child is empty`, line: 13, path: [...path], highlight: [current.value] });
            current.right = newNode;
            steps.push({ type: 'insert', value, message: `Insert ${value} as right child of ${current.value}`, line: 14, path: [...path], highlight: [value] });
            break;
          }
          steps.push({ type: 'move', message: `Move to right child`, line: 16, path: [...path], highlight: [current.right.value] });
          current = current.right;
        }
      }
    }
  });
  
  return { root, steps };
};

const calculatePositions = (node, x = 300, y = 40, level = 0, positions = {}) => {
  if (!node) return positions;
  const horizontalSpacing = 120 / (level + 1);
  positions[node.value] = { x, y };
  if (node.left) calculatePositions(node.left, x - horizontalSpacing, y + 60, level + 1, positions);
  if (node.right) calculatePositions(node.right, x + horizontalSpacing, y + 60, level + 1, positions);
  return positions;
};

const getNodes = (node, nodes = []) => {
  if (!node) return nodes;
  nodes.push(node);
  getNodes(node.left, nodes);
  getNodes(node.right, nodes);
  return nodes;
};

// Python syntax highlighter
function highlightPython(code, isActive) {
  if (!code) return null;
  
  const keywords = ['def', 'return', 'if', 'elif', 'else', 'while', 'for', 'in', 'and', 'or', 'not', 'True', 'False', 'None', 'class', 'import', 'from', 'as', 'try', 'except', 'finally', 'with', 'lambda', 'pass', 'break', 'continue', 'yield', 'global', 'nonlocal', 'assert', 'raise', 'is', 'self'];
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
      current = char; inString = true; stringChar = char;
    } else if (inString && char === stringChar) {
      current += char; parts.push({ type: 'string', text: current }); current = ''; inString = false;
    } else { current += char; }
  }
  if (current) parts.push({ type: inString ? 'string' : 'code', text: current });
  
  return parts.map((part, partIndex) => {
    if (part.type === 'string') return <span key={partIndex} className="text-green-400">{part.text}</span>;
    if (part.type === 'comment') return <span key={partIndex} className="text-gray-500 italic">{part.text}</span>;
    const tokens = []; const regex = /(\s+|[^\s\w]|\w+)/g; let match;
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

// Code Panel Component
function CodePanel({ currentLine }) {
  const codeData = BST_CODE.insert;
  
  return (
    <div className="rounded-xl bg-gray-900 border border-white/10 overflow-hidden h-full">
      <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex items-center gap-2">
        <Code2 size={16} className="text-gray-400" />
        <span className="text-sm font-medium">BST Insert - Python</span>
      </div>
      <div className="p-3 font-mono text-xs overflow-y-auto max-h-[280px]">
        {codeData.lines.map((line, idx) => {
          const isActive = currentLine === idx;
          return (
            <div
              key={idx}
              className={`flex items-start gap-2 px-2 py-0.5 rounded transition-all duration-200 ${
                isActive 
                  ? 'bg-yellow-500/20 border-l-2 border-yellow-500' 
                  : 'border-l-2 border-transparent'
              }`}
            >
              <span className="text-gray-600 w-5 text-right select-none">{idx + 1}</span>
              <pre className={`flex-1 whitespace-pre ${isActive ? 'text-yellow-300' : 'text-gray-400'}`}>
                {highlightPython(line.text, isActive)}
              </pre>
            </div>
          );
        })}
      </div>
      {currentLine >= 0 && BST_CODE.insert.lines[currentLine]?.desc && (
        <div className="px-4 py-2 bg-yellow-500/10 border-t border-yellow-500/20">
          <span className="text-xs text-yellow-400">
            → {BST_CODE.insert.lines[currentLine].desc}
          </span>
        </div>
      )}
    </div>
  );
}

// Practical Knowledge Panel
function PracticalPanel({ showDetails, setShowDetails }) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-white/5 border border-white/10 p-4">
        <h4 className="font-medium mb-3 flex items-center gap-2 text-sm">
          <Lightbulb size={16} className="text-yellow-400" />
          Practical Knowledge: Binary Search Trees
        </h4>
        
        <div className="space-y-3 text-xs">
          <div>
            <span className="text-gray-500">Real-world usage:</span>
            <ul className="mt-1 space-y-1">
              {PRACTICAL_KNOWLEDGE.realWorld.slice(0, 2).map((use, i) => (
                <li key={i} className="text-gray-300 flex items-start gap-2">
                  <span className="text-emerald-400">•</span>{use}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <span className="text-gray-500">Python packages:</span>
            <div className="mt-1 space-y-1">
              {PRACTICAL_KNOWLEDGE.pythonUsage.alternatives.slice(0, 2).map((alt, i) => (
                <div key={i} className="text-gray-300">
                  <code className="text-cyan-400">{alt.name}</code>
                  <span className="text-gray-500 ml-1">- {alt.desc}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="flex-1">
              <span className="text-green-400 text-xs">✓ Advantages</span>
              <ul className="mt-1">
                {PRACTICAL_KNOWLEDGE.advantages.slice(0, 2).map((adv, i) => (
                  <li key={i} className="text-gray-400 text-xs">{adv}</li>
                ))}
              </ul>
            </div>
            <div className="flex-1">
              <span className="text-red-400 text-xs">✗ Disadvantages</span>
              <ul className="mt-1">
                {PRACTICAL_KNOWLEDGE.disadvantages.slice(0, 2).map((dis, i) => (
                  <li key={i} className="text-gray-400 text-xs">{dis}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Expandable BST vs Hash Table */}
      <div className="rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 overflow-hidden">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="w-full px-4 py-2 flex items-center justify-between hover:bg-white/5 transition-colors text-sm"
        >
          <span className="flex items-center gap-2">
            <span>⚖️</span>
            <span>BST vs Hash Table - When to Use Which?</span>
          </span>
          {showDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-purple-500/20"
            >
              <div className="p-4 text-xs space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-purple-400 font-medium mb-2">Use BST when:</h5>
                    <ul className="space-y-1">
                      {PRACTICAL_KNOWLEDGE.vsHashTable.bst.map((item, i) => (
                        <li key={i} className="text-gray-300 flex items-start gap-1">
                          <span className="text-purple-400">•</span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-cyan-400 font-medium mb-2">Use Hash Table when:</h5>
                    <ul className="space-y-1">
                      {PRACTICAL_KNOWLEDGE.vsHashTable.hash.map((item, i) => (
                        <li key={i} className="text-gray-300 flex items-start gap-1">
                          <span className="text-cyan-400">•</span>{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="p-2 rounded bg-white/5 text-gray-400">
                  <strong className="text-white">Hardware insight:</strong> Hash tables have better cache locality. 
                  BSTs suffer from pointer chasing which causes cache misses.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const ApproachA = ({ onProgress }) => {
  const [difficulty, setDifficulty] = useState('easy');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tree, setTree] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [currentLine, setCurrentLine] = useState(-1);
  
  const { celebrate } = useConfetti();

  const examples = {
    easy: [50, 30, 70, 20, 40],
    medium: [50, 30, 70, 20, 40, 60, 80],
    hard: [50, 30, 70, 20, 40, 60, 80, 10, 25]
  };

  const initTree = useCallback(() => {
    const values = examples[difficulty];
    const { root, steps: buildSteps } = buildTreeWithCodeLines(values);
    setTree(root);
    setSteps(buildSteps);
    setCurrentStep(0);
    setCurrentLine(-1);
    setIsPlaying(false);
  }, [difficulty]);

  useEffect(() => {
    initTree();
  }, [initTree]);

  useEffect(() => {
    if (!isPlaying || currentStep >= steps.length) {
      if (currentStep >= steps.length && steps.length > 0) {
        setIsPlaying(false);
        setShowSuccess(true);
        celebrate();
        onProgress?.(100);
      }
      return;
    }

    const timer = setTimeout(() => {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      if (steps[nextStep - 1]?.line !== undefined) {
        setCurrentLine(steps[nextStep - 1].line);
      }
      onProgress?.(Math.round((currentStep / steps.length) * 100));
    }, 800 / speed);

    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed, celebrate, onProgress]);

  useKeyboardShortcuts({
    ' ': () => setIsPlaying(prev => !prev),
    'ArrowRight': () => {
      if (currentStep < steps.length) {
        setCurrentStep(prev => prev + 1);
        if (steps[currentStep]?.line !== undefined) {
          setCurrentLine(steps[currentStep].line);
        }
      }
    },
    'ArrowLeft': () => {
      if (currentStep > 0) {
        setCurrentStep(prev => prev - 1);
        if (steps[currentStep - 2]?.line !== undefined) {
          setCurrentLine(steps[currentStep - 2].line);
        }
      }
    },
    'r': initTree,
  });

  const currentStepData = steps[currentStep - 1];
  const positions = tree ? calculatePositions(tree) : {};
  const nodes = tree ? getNodes(tree) : [];
  
  const insertedValues = new Set();
  for (let i = 0; i < currentStep; i++) {
    if (steps[i]?.type === 'insert') {
      insertedValues.add(steps[i].value);
    }
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">🎬</span>
            Animated Demo with Code
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Watch insertion with synchronized code execution
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          {['easy', 'medium', 'hard'].map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                difficulty === d
                  ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                  : 'bg-white/5 text-gray-400 border border-transparent hover:bg-white/10'
              }`}
            >
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content - Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Tree Visualization + Code */}
        <div className="space-y-4">
          {/* Tree Visualization */}
          <div className="glass-card p-4 min-h-[280px] relative overflow-hidden">
            <svg viewBox="0 0 600 260" className="w-full h-full">
              <defs>
                <filter id="glow-node">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Edges */}
              {nodes.filter(n => insertedValues.has(n.value)).map(node => (
                <React.Fragment key={`edges-${node.value}`}>
                  {node.left && insertedValues.has(node.left.value) && (
                    <motion.line
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      x1={positions[node.value]?.x}
                      y1={positions[node.value]?.y}
                      x2={positions[node.left.value]?.x}
                      y2={positions[node.left.value]?.y}
                      stroke="rgba(99, 102, 241, 0.3)"
                      strokeWidth="2"
                    />
                  )}
                  {node.right && insertedValues.has(node.right.value) && (
                    <motion.line
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      x1={positions[node.value]?.x}
                      y1={positions[node.value]?.y}
                      x2={positions[node.right.value]?.x}
                      y2={positions[node.right.value]?.y}
                      stroke="rgba(99, 102, 241, 0.3)"
                      strokeWidth="2"
                    />
                  )}
                </React.Fragment>
              ))}

              {/* Nodes */}
              <AnimatePresence>
                {nodes.filter(n => insertedValues.has(n.value)).map(node => {
                  const pos = positions[node.value];
                  const isHighlighted = currentStepData?.highlight?.includes(node.value);
                  const isInPath = currentStepData?.path?.includes(node.value);
                  
                  return (
                    <motion.g
                      key={node.value}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                      <circle
                        cx={pos?.x}
                        cy={pos?.y}
                        r={isHighlighted ? 24 : 20}
                        fill={isHighlighted ? '#10b981' : isInPath ? '#6366f1' : '#1e1e2e'}
                        stroke={isHighlighted ? '#34d399' : isInPath ? '#818cf8' : '#4b5563'}
                        strokeWidth="2"
                        filter={isHighlighted ? 'url(#glow-node)' : undefined}
                      />
                      <text
                        x={pos?.x}
                        y={pos?.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="white"
                        fontWeight="600"
                        fontSize="12"
                      >
                        {node.value}
                      </text>
                    </motion.g>
                  );
                })}
              </AnimatePresence>
            </svg>

            {/* Step Message */}
            <AnimatePresence mode="wait">
              {currentStepData && (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-2 left-2 right-2 bg-[#1a1a24]/90 rounded-lg p-2 border border-white/10"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      currentStepData.type === 'insert' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-indigo-500/20 text-indigo-400'
                    }`}>
                      {currentStepData.type.toUpperCase()}
                    </span>
                    <span className="text-gray-300 text-xs">{currentStepData.message}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Code Panel */}
          <CodePanel currentLine={currentLine} />
        </div>

        {/* Right: Practical Knowledge */}
        <PracticalPanel showDetails={showDetails} setShowDetails={setShowDetails} />
      </div>

      {/* Controls */}
      <div className="glass-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (currentStep > 0) {
                  setCurrentStep(prev => prev - 1);
                  if (steps[currentStep - 2]?.line !== undefined) {
                    setCurrentLine(steps[currentStep - 2].line);
                  }
                }
              }}
              disabled={currentStep === 0}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 disabled:opacity-30 transition-all"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            
            <button
              onClick={() => setIsPlaying(prev => !prev)}
              className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-all"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            
            <button
              onClick={() => {
                if (currentStep < steps.length) {
                  setCurrentStep(prev => prev + 1);
                  if (steps[currentStep]?.line !== undefined) {
                    setCurrentLine(steps[currentStep].line);
                  }
                }
              }}
              disabled={currentStep >= steps.length}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 disabled:opacity-30 transition-all"
            >
              <SkipForward className="w-5 h-5" />
            </button>
            
            <button
              onClick={initTree}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 transition-all"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Step <span className="text-white font-mono">{currentStep}</span> / {steps.length}
            </span>
            
            <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-1.5">
              <Zap className="w-4 h-4 text-yellow-400" />
              <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="bg-gray-800 text-sm text-gray-300 focus:outline-none cursor-pointer rounded px-2 py-1 [&>option]:bg-gray-800 [&>option]:text-white"
              >
                <option value={0.5} className="bg-gray-800 text-white">0.5x</option>
                <option value={1} className="bg-gray-800 text-white">1x</option>
                <option value={2} className="bg-gray-800 text-white">2x</option>
                <option value={4} className="bg-gray-800 text-white">4x</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <SuccessToast
        show={showSuccess}
        message="Animation complete! Great job!"
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};

export default ApproachA;

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, RotateCcw, Settings } from 'lucide-react';
import { SuccessToast } from '../../../components';
import { useKeyboardShortcuts, useConfetti } from '../../../hooks';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                    APPROACH A: ANIMATED DEMONSTRATION                        ║
 * ║                         VI Type Documentation                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  VI CATEGORY: INTERACTIVE VISUALIZATION + VISION/STORY                       ║
 * ║  ─────────────────────────────────────────────────────────────────────────── ║
 * ║  Reference: Meyer (2008) - "Visions/Stories help transfer knowledge across  ║
 * ║  time and space"; "Interactive visualizations fascinate recipients"          ║
 * ║                                                                              ║
 * ║  AI4VIS TASKS:                                                               ║
 * ║  • Reasoning - Visual explanation of algorithm behavior                      ║
 * ║  • Transformation - Data structure → visual representation                   ║
 * ║                                                                              ║
 * ║  BURKHARD FRAMEWORK:                                                         ║
 * ║  • Function Type: Attention (animation), Elaboration (step-by-step)          ║
 * ║  • Knowledge Type: Know-How (algorithm process), Know-Why (why it works)     ║
 * ║  • Recipient Type: Individual learners new to BST concepts                   ║
 * ║                                                                              ║
 * ║  VISUAL ENCODING:                                                            ║
 * ║  • Node-Link Diagram: Tree structure representation                          ║
 * ║  • Color States: Current (cyan), Visited (green), Default (purple)           ║
 * ║  • Motion: Insertion path animation, comparison highlighting                 ║
 * ║  • Timeline: Step-by-step progression indicator                              ║
 * ║  • Text Panel: Algorithm narration synchronized with visuals                 ║
 * ║                                                                              ║
 * ║  INTERACTION PATTERNS:                                                       ║
 * ║  • Play/Pause: User-controlled pacing                                        ║
 * ║  • Step Forward/Back: Granular navigation                                    ║
 * ║  • Speed Control: Adapt to comprehension level                               ║
 * ║  • Reset: Return to initial state for review                                 ║
 * ║                                                                              ║
 * ║  LEARNING THEORY APPLICATION:                                                ║
 * ║  • Cognitivism: Step-by-step builds mental model                             ║
 * ║  • Dual Coding: Visual + verbal explanations together                        ║
 * ║  • Temporal Contiguity: Animation synced with narration                      ║
 * ║                                                                              ║
 * ║  GAMIFICATION ELEMENTS:                                                      ║
 * ║  • Progress celebration with confetti                                        ║
 * ║  • Completion acknowledgment                                                 ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

const buildTree = (values) => {
  if (!values.length) return { root: null, steps: [] };
  
  let root = null;
  const steps = [];
  
  values.forEach((value) => {
    const newNode = new BSTNode(value);
    if (!root) {
      root = newNode;
      steps.push({
        type: 'insert',
        value,
        message: `Create root node with value ${value}`,
        path: [],
        highlight: [value]
      });
    } else {
      let current = root;
      const path = [];
      
      while (true) {
        path.push(current.value);
        if (value < current.value) {
          steps.push({
            type: 'compare',
            value,
            current: current.value,
            direction: 'left',
            message: `${value} < ${current.value} → go left`,
            path: [...path],
            highlight: [current.value]
          });
          
          if (!current.left) {
            current.left = newNode;
            steps.push({
              type: 'insert',
              value,
              message: `Insert ${value} as left child of ${current.value}`,
              path: [...path],
              highlight: [value]
            });
            break;
          }
          current = current.left;
        } else {
          steps.push({
            type: 'compare',
            value,
            current: current.value,
            direction: 'right',
            message: `${value} ≥ ${current.value} → go right`,
            path: [...path],
            highlight: [current.value]
          });
          
          if (!current.right) {
            current.right = newNode;
            steps.push({
              type: 'insert',
              value,
              message: `Insert ${value} as right child of ${current.value}`,
              path: [...path],
              highlight: [value]
            });
            break;
          }
          current = current.right;
        }
      }
    }
  });
  
  return { root, steps };
};

const calculatePositions = (node, x = 350, y = 50, level = 0, positions = {}) => {
  if (!node) return positions;
  const horizontalSpacing = 140 / (level + 1);
  positions[node.value] = { x, y };
  if (node.left) calculatePositions(node.left, x - horizontalSpacing, y + 70, level + 1, positions);
  if (node.right) calculatePositions(node.right, x + horizontalSpacing, y + 70, level + 1, positions);
  return positions;
};

const getNodes = (node, nodes = []) => {
  if (!node) return nodes;
  nodes.push(node);
  getNodes(node.left, nodes);
  getNodes(node.right, nodes);
  return nodes;
};

const ApproachA = ({ onProgress }) => {
  const [difficulty, setDifficulty] = useState('easy');
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tree, setTree] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const { celebrate } = useConfetti();

  const examples = {
    easy: [50, 30, 70, 20, 40],
    medium: [50, 30, 70, 20, 40, 60, 80],
    hard: [50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45]
  };

  const initTree = useCallback(() => {
    const values = examples[difficulty];
    const { root, steps: buildSteps } = buildTree(values);
    setTree(root);
    setSteps(buildSteps);
    setCurrentStep(0);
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
      setCurrentStep(prev => prev + 1);
      onProgress?.(Math.round((currentStep / steps.length) * 100));
    }, 1000 / speed);

    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed, celebrate, onProgress]);

  useKeyboardShortcuts({
    ' ': () => setIsPlaying(prev => !prev),
    'ArrowRight': () => currentStep < steps.length && setCurrentStep(prev => prev + 1),
    'ArrowLeft': () => currentStep > 0 && setCurrentStep(prev => prev - 1),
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
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">🎬</span>
              Animated Demonstration
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Watch how nodes are inserted step by step
            </p>
          </div>
          
          {/* Difficulty Selector */}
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
      </div>

      {/* Visualization */}
      <div className="p-6">
        <div className="bg-[#0a0a0f] rounded-xl p-4 min-h-[350px] relative overflow-hidden border border-white/5">
          {/* Background grid */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}
          />
          
          <svg viewBox="0 0 700 350" className="w-full h-full relative z-10">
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
                    transition={{ duration: 0.3 }}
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
                    transition={{ duration: 0.3 }}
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
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <circle
                      cx={pos?.x}
                      cy={pos?.y}
                      r={isHighlighted ? 26 : 22}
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
                      fontSize="13"
                    >
                      {node.value}
                    </text>
                  </motion.g>
                );
              })}
            </AnimatePresence>
          </svg>

          {/* Step Annotation */}
          <AnimatePresence mode="wait">
            {currentStepData && (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute bottom-4 left-4 right-4 bg-[#1a1a24]/90 backdrop-blur-sm rounded-xl p-4 border border-white/10"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    currentStepData.type === 'insert' 
                      ? 'bg-emerald-500/20 text-emerald-400' 
                      : 'bg-indigo-500/20 text-indigo-400'
                  }`}>
                    {currentStepData.type === 'insert' ? 'INSERT' : 'COMPARE'}
                  </span>
                  <span className="text-gray-300">{currentStepData.message}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 border-t border-white/5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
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
              onClick={() => setCurrentStep(prev => Math.min(steps.length, prev + 1))}
              disabled={currentStep >= steps.length}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <SkipForward className="w-5 h-5" />
            </button>
            
            <button
              onClick={initTree}
              className="p-2 rounded-lg bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-all"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              Step <span className="text-white font-mono">{currentStep}</span> / {steps.length}
            </span>
            
            <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-1.5">
              <Settings className="w-4 h-4 text-gray-500" />
              <select
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="bg-transparent text-sm text-gray-300 focus:outline-none cursor-pointer"
              >
                <option value={0.5} className="bg-[#1a1a24]">0.5x</option>
                <option value={1} className="bg-[#1a1a24]">1x</option>
                <option value={2} className="bg-[#1a1a24]">2x</option>
                <option value={4} className="bg-[#1a1a24]">4x</option>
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

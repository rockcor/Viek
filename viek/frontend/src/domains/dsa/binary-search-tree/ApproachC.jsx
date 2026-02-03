import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Clock, Star, Trophy, RefreshCw, ChevronRight, Zap } from 'lucide-react';
import { SuccessToast } from '../../../components';
import { useConfetti, useLocalStorage } from '../../../hooks';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                      APPROACH C: CHALLENGE MODE                              ║
 * ║                         VI Type Documentation                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  VI CATEGORY: INTERACTIVE VISUALIZATION + DIAGRAM (Assessment)               ║
 * ║  ─────────────────────────────────────────────────────────────────────────── ║
 * ║  Reference: AI4VIS (2021) - "Assessment measures the quality in terms of    ║
 * ║  scores or rankings"; Meyer - "Games address emotions and motivate"          ║
 * ║                                                                              ║
 * ║  AI4VIS TASKS:                                                               ║
 * ║  • Assessment - Evaluate learner's understanding through challenges          ║
 * ║  • Reasoning - Apply knowledge to solve problems                             ║
 * ║                                                                              ║
 * ║  BURKHARD FRAMEWORK:                                                         ║
 * ║  • Function Type: Motivation (gamification), Recall (test knowledge)         ║
 * ║  • Knowledge Type: Know-How (apply skills), Know-What (verify facts)         ║
 * ║  • Recipient Type: Learners ready to test their understanding                ║
 * ║                                                                              ║
 * ║  VISUAL ENCODING:                                                            ║
 * ║  • Challenge Display: Problem statement + visual context                     ║
 * ║  • Timer: Time pressure via countdown                                        ║
 * ║  • Score: Points accumulation                                                ║
 * ║  • Stars: Level/achievement indicators                                       ║
 * ║  • Progress Bar: Session completion tracking                                 ║
 * ║  • Streak Counter: Consecutive correct answers                               ║
 * ║                                                                              ║
 * ║  INTERACTION PATTERNS:                                                       ║
 * ║  • Challenge → Attempt → Feedback → Progress loop                            ║
 * ║  • Difficulty Progression: Adaptive challenge scaling                        ║
 * ║  • Skip: Move past difficult challenges                                      ║
 * ║  • Hint: Scaffolded assistance                                               ║
 * ║                                                                              ║
 * ║  GAMIFICATION ELEMENTS (Full Implementation):                                ║
 * ║  • Dopamine: Points, streaks, level-ups                                      ║
 * ║  • Serotonin: Leaderboards, achievements                                     ║
 * ║  • Curiosity: "Can I beat this challenge?"                                   ║
 * ║  • Endorphins: Time pressure, completion celebration                         ║
 * ║                                                                              ║
 * ║  LEARNING THEORY APPLICATION:                                                ║
 * ║  • Behaviorism: Immediate reward/punishment feedback                         ║
 * ║  • Spaced Repetition: Progressive difficulty                                 ║
 * ║  • Testing Effect: Retrieval practice strengthens memory                     ║
 * ║                                                                              ║
 * ║  CHALLENGE TYPES:                                                            ║
 * ║  • INSERT_ORDER: Determine correct insertion sequence                        ║
 * ║  • FIND_PATH: Trace search path to target                                    ║
 * ║  • PREDICT_STRUCTURE: Visualize resulting tree from operations               ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const CHALLENGE_TYPES = {
  INSERT_ORDER: 'insert_order',
  FIND_PATH: 'find_path',
  PREDICT_STRUCTURE: 'predict_structure',
};

const buildTreeFromValues = (values) => {
  if (!values.length) return null;
  class Node {
    constructor(value) {
      this.value = value;
      this.left = null;
      this.right = null;
    }
  }
  let root = new Node(values[0]);
  for (let i = 1; i < values.length; i++) {
    let current = root;
    const newNode = new Node(values[i]);
    while (true) {
      if (values[i] < current.value) {
        if (!current.left) { current.left = newNode; break; }
        current = current.left;
      } else {
        if (!current.right) { current.right = newNode; break; }
        current = current.right;
      }
    }
  }
  return root;
};

const generateChallenge = (level) => {
  const difficulty = Math.min(level, 10);
  const nodeCount = 3 + Math.floor(difficulty / 2);
  
  const values = [];
  const used = new Set();
  while (values.length < nodeCount) {
    const val = Math.floor(Math.random() * 100) + 1;
    if (!used.has(val)) {
      values.push(val);
      used.add(val);
    }
  }

  const challengeTypes = Object.values(CHALLENGE_TYPES);
  const type = challengeTypes[level % challengeTypes.length];

  switch (type) {
    case CHALLENGE_TYPES.INSERT_ORDER:
      return {
        type,
        title: 'Insert Order',
        description: `Insert these values in the correct order`,
        values: values.slice(0, Math.min(5, nodeCount)),
        timeLimit: 30 + difficulty * 5,
        points: 100 + difficulty * 20
      };
      
    case CHALLENGE_TYPES.FIND_PATH:
      const targetValue = values[Math.floor(Math.random() * values.length)];
      return {
        type,
        title: 'Find the Path',
        description: `Trace the path to find ${targetValue}`,
        values,
        targetValue,
        tree: buildTreeFromValues(values),
        timeLimit: 20 + difficulty * 3,
        points: 80 + difficulty * 15
      };
      
    default:
      return generateChallenge(level + 1);
  }
};

const ApproachC = ({ onProgress }) => {
  const [gameState, setGameState] = useState('menu');
  const [level, setLevel] = useState(1);
  const [challenge, setChallenge] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [userInput, setUserInput] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [highScores, setHighScores] = useLocalStorage('bst-challenge-scores', {
    highestLevel: 1,
    totalPoints: 0,
    achievements: []
  });
  
  const { celebrate, celebrateBig } = useConfetti();

  const startGame = useCallback(() => {
    const newChallenge = generateChallenge(level);
    setChallenge(newChallenge);
    setTimeLeft(newChallenge.timeLimit);
    setUserInput([]);
    setGameState('playing');
  }, [level]);

  useEffect(() => {
    if (gameState !== 'playing' || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('failed');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const handleAnswer = (answer) => {
    if (gameState !== 'playing') return;

    let correct = false;
    
    if (challenge.type === CHALLENGE_TYPES.INSERT_ORDER) {
      const newInput = [...userInput, answer];
      if (JSON.stringify(newInput) === JSON.stringify(challenge.values)) {
        correct = true;
      } else if (newInput.length < challenge.values.length && 
                 JSON.stringify(newInput) === JSON.stringify(challenge.values.slice(0, newInput.length))) {
        setUserInput(newInput);
        return;
      }
    } else if (challenge.type === CHALLENGE_TYPES.FIND_PATH) {
      const path = getPathToValue(challenge.tree, challenge.targetValue);
      const newInput = [...userInput, answer];
      
      if (path.slice(0, newInput.length).every((v, i) => v === newInput[i])) {
        if (newInput.length === path.length) {
          correct = true;
        } else {
          setUserInput(newInput);
          return;
        }
      }
    }

    if (correct) {
      const points = challenge.points + Math.floor(timeLeft * 2);
      setScore(prev => prev + points);
      setShowSuccess(true);
      
      if (level >= highScores.highestLevel) {
        setHighScores(prev => ({
          ...prev,
          highestLevel: level + 1,
          totalPoints: prev.totalPoints + points
        }));
      }
      
      celebrate();
      setGameState('success');
      onProgress?.(Math.min(100, level * 10));
      
      if (level % 5 === 0) celebrateBig();
    } else {
      setGameState('failed');
    }
  };

  const getPathToValue = (node, value, path = []) => {
    if (!node) return null;
    path.push(node.value);
    if (node.value === value) return path;
    if (value < node.value) return getPathToValue(node.left, value, path);
    return getPathToValue(node.right, value, path);
  };

  const renderTree = (node, x = 150, y = 30, level = 0, elements = []) => {
    if (!node) return elements;
    
    const spacing = 60 / (level + 1);
    const isSelected = userInput.includes(node.value);
    const isTarget = challenge?.targetValue === node.value;
    
    if (node.left) {
      elements.push(
        <line key={`l-${node.value}`} x1={x} y1={y} x2={x - spacing} y2={y + 40}
          stroke="rgba(99, 102, 241, 0.3)" strokeWidth="2"
        />
      );
      renderTree(node.left, x - spacing, y + 40, level + 1, elements);
    }
    if (node.right) {
      elements.push(
        <line key={`r-${node.value}`} x1={x} y1={y} x2={x + spacing} y2={y + 40}
          stroke="rgba(99, 102, 241, 0.3)" strokeWidth="2"
        />
      );
      renderTree(node.right, x + spacing, y + 40, level + 1, elements);
    }
    
    elements.push(
      <g key={`n-${node.value}`} onClick={() => handleAnswer(node.value)}
        style={{ cursor: gameState === 'playing' ? 'pointer' : 'default' }}
        className="knowledge-node"
      >
        <circle cx={x} cy={y} r={18}
          fill={isSelected ? '#10b981' : isTarget ? '#f59e0b' : '#1e1e2e'}
          stroke={isSelected ? '#34d399' : isTarget ? '#fbbf24' : '#4b5563'}
          strokeWidth="2"
        />
        <text x={x} y={y} textAnchor="middle" dominantBaseline="central"
          fill="white" fontWeight="600" fontSize="11" className="pointer-events-none"
        >
          {node.value}
        </text>
      </g>
    );
    
    return elements;
  };

  // Menu screen
  if (gameState === 'menu') {
    return (
      <div className="glass-card overflow-hidden">
        <div className="p-8 text-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 mx-auto mb-6 flex items-center justify-center">
            <span className="text-4xl">🎮</span>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-2">Challenge Mode</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Test your BST knowledge with timed challenges. Beat the clock and climb the leaderboard!
          </p>
          
          <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto mb-8">
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <div className="text-2xl font-bold text-purple-400">{highScores.highestLevel}</div>
              <div className="text-xs text-gray-500">Highest Level</div>
            </div>
            <div className="bg-white/5 rounded-xl p-4 border border-white/5">
              <div className="text-2xl font-bold text-amber-400">{highScores.totalPoints}</div>
              <div className="text-xs text-gray-500">Total Points</div>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-gray-500">Start at Level:</span>
            <select
              value={level}
              onChange={(e) => setLevel(parseInt(e.target.value))}
              className="px-4 py-2 rounded-lg bg-gray-800 border border-white/10 text-white focus:outline-none focus:border-indigo-500/50 [&>option]:bg-gray-800 [&>option]:text-white"
            >
              {Array.from({ length: highScores.highestLevel }, (_, i) => (
                <option key={i + 1} value={i + 1} className="bg-gray-800 text-white">Level {i + 1}</option>
              ))}
            </select>
          </div>
          
          <button onClick={startGame} className="btn-primary flex items-center gap-2 mx-auto">
            <Zap className="w-5 h-5" />
            Start Challenge
          </button>
        </div>
      </div>
    );
  }

  // Playing screen
  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-400" />
              Level {level}: {challenge?.title}
            </h2>
            <p className="text-gray-500 text-sm">{challenge?.description}</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-amber-400">{score}</span>
            </div>
            
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
              timeLeft < 10 
                ? 'bg-rose-500/10 border border-rose-500/20 animate-pulse' 
                : 'bg-white/5 border border-white/10'
            }`}>
              <Clock className={`w-4 h-4 ${timeLeft < 10 ? 'text-rose-400' : 'text-gray-400'}`} />
              <span className={`font-mono font-bold ${timeLeft < 10 ? 'text-rose-400' : 'text-white'}`}>
                {timeLeft}s
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Challenge Area */}
      <div className="p-6">
        <div className="bg-[#0a0a0f] rounded-xl p-6 min-h-[280px] relative border border-white/5">
          {challenge?.type === CHALLENGE_TYPES.INSERT_ORDER && (
            <div className="text-center">
              <p className="text-gray-400 mb-4">
                Insert in order: <span className="text-white font-mono">{challenge.values.join(', ')}</span>
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Progress: {userInput.join(' → ')} {userInput.length > 0 && '→'} ?
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {challenge.values
                  .filter(v => !userInput.includes(v))
                  .map(value => (
                    <button
                      key={value}
                      onClick={() => handleAnswer(value)}
                      disabled={gameState !== 'playing'}
                      className="px-5 py-2.5 rounded-xl bg-white/5 text-white font-semibold
                                 hover:bg-indigo-500/20 hover:border-indigo-500/30 border border-white/10
                                 disabled:opacity-50 transition-all"
                    >
                      {value}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {challenge?.type === CHALLENGE_TYPES.FIND_PATH && (
            <div>
              <p className="text-center text-gray-400 mb-4">
                Click nodes to trace the path to{' '}
                <span className="text-amber-400 font-bold">{challenge.targetValue}</span>
              </p>
              <svg viewBox="0 0 300 200" className="w-full max-w-sm mx-auto">
                {challenge.tree && renderTree(challenge.tree)}
              </svg>
            </div>
          )}

          {/* Result Overlay */}
          <AnimatePresence>
            {(gameState === 'success' || gameState === 'failed') && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-[#0a0a0f]/95 flex items-center justify-center rounded-xl"
              >
                <div className="text-center">
                  {gameState === 'success' ? (
                    <>
                      <div className="w-16 h-16 rounded-2xl bg-amber-500/20 mx-auto mb-4 flex items-center justify-center">
                        <Trophy className="w-8 h-8 text-amber-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Level Complete!</h3>
                      <p className="text-emerald-400 mb-6">+{challenge.points + Math.floor(timeLeft * 2)} points</p>
                      <button 
                        onClick={() => { setLevel(l => l + 1); startGame(); }}
                        className="btn-primary flex items-center gap-2 mx-auto"
                      >
                        Next Level
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="text-5xl mb-4">😔</div>
                      <h3 className="text-2xl font-bold text-white mb-2">Time's Up!</h3>
                      <p className="text-gray-400 mb-6">Don't worry, try again!</p>
                      <div className="flex gap-3 justify-center">
                        <button 
                          onClick={() => setGameState('menu')} 
                          className="btn-secondary"
                        >
                          Menu
                        </button>
                        <button 
                          onClick={startGame} 
                          className="btn-primary flex items-center gap-2"
                        >
                          <RefreshCw className="w-4 h-4" />
                          Retry
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <SuccessToast
        show={showSuccess}
        message="Challenge complete!"
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};

export default ApproachC;

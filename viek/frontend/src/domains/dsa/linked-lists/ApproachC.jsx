/**
 * @fileoverview Linked Lists - Approach C: Challenge Mode
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: GAMIFIED LEARNING
 * 
 * Features:
 * - Timed challenges
 * - Progressive difficulty
 * - Score tracking
 * - Achievements
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Trophy,
  Timer,
  Zap,
  Star,
  Target,
  CheckCircle,
  XCircle,
  RotateCcw,
  ChevronRight,
  Award,
  Flame,
  Brain
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Challenge types
const CHALLENGE_TYPES = {
  INSERT_SEQUENCE: 'insert_sequence',
  FIND_VALUE: 'find_value',
  DELETE_PREDICT: 'delete_predict',
  REVERSE_PREDICT: 'reverse_predict',
  CYCLE_DETECT: 'cycle_detect',
  MIDDLE_FIND: 'middle_find'
};

const CHALLENGES = [
  {
    id: 1,
    type: CHALLENGE_TYPES.INSERT_SEQUENCE,
    title: 'Build the List',
    description: 'Insert values in the correct order to build: 3 → 7 → 2 → 9',
    target: [3, 7, 2, 9],
    difficulty: 1,
    timeLimit: 30,
    points: 100
  },
  {
    id: 2,
    type: CHALLENGE_TYPES.FIND_VALUE,
    title: 'Search Master',
    description: 'Find the index of value 15 in the list',
    list: [8, 3, 15, 22, 7, 15, 11],
    targetValue: 15,
    difficulty: 1,
    timeLimit: 20,
    points: 100
  },
  {
    id: 3,
    type: CHALLENGE_TYPES.DELETE_PREDICT,
    title: 'Predict Delete',
    description: 'What will the list look like after deleting 12?',
    list: [5, 12, 8, 3],
    deleteValue: 12,
    options: [
      [5, 8, 3],
      [5, 12, 3],
      [12, 8, 3],
      [5, 8, 12]
    ],
    correctIndex: 0,
    difficulty: 2,
    timeLimit: 25,
    points: 150
  },
  {
    id: 4,
    type: CHALLENGE_TYPES.REVERSE_PREDICT,
    title: 'Reverse Vision',
    description: 'After reversing [4, 9, 1, 6], what is the new head value?',
    list: [4, 9, 1, 6],
    options: [4, 9, 1, 6],
    correctAnswer: 6,
    difficulty: 2,
    timeLimit: 15,
    points: 150
  },
  {
    id: 5,
    type: CHALLENGE_TYPES.MIDDLE_FIND,
    title: 'Find the Middle',
    description: 'What is the middle element of this list?',
    list: [1, 2, 3, 4, 5, 6, 7],
    correctAnswer: 4,
    difficulty: 2,
    timeLimit: 20,
    points: 150
  },
  {
    id: 6,
    type: CHALLENGE_TYPES.INSERT_SEQUENCE,
    title: 'Speed Builder',
    description: 'Build: 1 → 5 → 2 → 8 → 3 → 7',
    target: [1, 5, 2, 8, 3, 7],
    difficulty: 3,
    timeLimit: 40,
    points: 200
  },
  {
    id: 7,
    type: CHALLENGE_TYPES.CYCLE_DETECT,
    title: 'Cycle Detective',
    description: 'Does this representation have a cycle?',
    visual: '1 → 2 → 3 → 4 ↩ 2',
    hasCycle: true,
    difficulty: 3,
    timeLimit: 15,
    points: 200
  },
  {
    id: 8,
    type: CHALLENGE_TYPES.DELETE_PREDICT,
    title: 'Chain Reaction',
    description: 'Delete 5, then delete 15. What remains?',
    list: [10, 5, 15, 20, 25],
    deleteValues: [5, 15],
    options: [
      [10, 20, 25],
      [10, 15, 20],
      [5, 20, 25],
      [10, 5, 20]
    ],
    correctIndex: 0,
    difficulty: 3,
    timeLimit: 30,
    points: 250
  }
];

// List visualization component
function ListVisualization({ list, highlight = [], showArrows = true }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto py-4">
      <span className="text-sm text-gray-500">Head →</span>
      {list.map((value, index) => (
        <React.Fragment key={index}>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: highlight.includes(index) ? -8 : 0
            }}
            className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg ${
              highlight.includes(index)
                ? 'bg-gradient-to-br from-cyan-500 to-blue-500'
                : 'bg-white/10 border border-white/20'
            }`}
          >
            {value}
          </motion.div>
          {index < list.length - 1 && showArrows && (
            <span className="text-cyan-500">→</span>
          )}
        </React.Fragment>
      ))}
      {showArrows && <span className="text-sm text-gray-500 ml-2">→ NULL</span>}
    </div>
  );
}

// Challenge components
function InsertSequenceChallenge({ challenge, onComplete }) {
  const [builtList, setBuiltList] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  
  const handleInsert = (position) => {
    const value = parseInt(inputValue);
    if (isNaN(value)) return;
    
    const newList = position === 'head' 
      ? [value, ...builtList]
      : [...builtList, value];
    setBuiltList(newList);
    setInputValue('');
    
    // Check if matches target
    if (JSON.stringify(newList) === JSON.stringify(challenge.target)) {
      setIsComplete(true);
      onComplete(true);
    }
  };
  
  const reset = () => {
    setBuiltList([]);
    setIsComplete(false);
  };
  
  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <h4 className="text-sm text-gray-400 mb-2">Target:</h4>
        <ListVisualization list={challenge.target} />
      </div>
      
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <h4 className="text-sm text-gray-400 mb-2">Your List:</h4>
        {builtList.length > 0 ? (
          <ListVisualization list={builtList} />
        ) : (
          <p className="text-gray-500 py-4">Empty - start inserting!</p>
        )}
      </div>
      
      {!isComplete && (
        <div className="flex items-center gap-4">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter value"
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-lg"
            onKeyDown={(e) => e.key === 'Enter' && handleInsert('tail')}
            autoFocus
          />
          <button
            onClick={() => handleInsert('head')}
            className="px-4 py-3 rounded-xl bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors"
          >
            Insert Head
          </button>
          <button
            onClick={() => handleInsert('tail')}
            className="px-4 py-3 rounded-xl bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-colors"
          >
            Insert Tail
          </button>
          <button
            onClick={reset}
            className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      )}
      
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-center"
        >
          <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-400" />
          <p className="text-green-400 font-medium">Perfect! List matches target!</p>
        </motion.div>
      )}
    </div>
  );
}

function MultipleChoiceChallenge({ challenge, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  
  const handleSelect = (index) => {
    if (showResult) return;
    setSelected(index);
    setShowResult(true);
    
    const isCorrect = challenge.type === CHALLENGE_TYPES.REVERSE_PREDICT 
      ? challenge.options[index] === challenge.correctAnswer
      : challenge.type === CHALLENGE_TYPES.CYCLE_DETECT
        ? (index === 0) === challenge.hasCycle
        : index === challenge.correctIndex;
    
    setTimeout(() => onComplete(isCorrect), 1000);
  };
  
  // Render options based on challenge type
  let options = [];
  if (challenge.type === CHALLENGE_TYPES.DELETE_PREDICT) {
    options = challenge.options.map((list, i) => ({
      label: list.join(' → '),
      index: i
    }));
  } else if (challenge.type === CHALLENGE_TYPES.REVERSE_PREDICT || 
             challenge.type === CHALLENGE_TYPES.MIDDLE_FIND) {
    options = challenge.options.map((val, i) => ({
      label: String(val),
      index: i
    }));
  } else if (challenge.type === CHALLENGE_TYPES.CYCLE_DETECT) {
    options = [
      { label: 'Yes, has cycle', index: 0 },
      { label: 'No cycle', index: 1 }
    ];
  }
  
  return (
    <div className="space-y-6">
      {challenge.list && (
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <h4 className="text-sm text-gray-400 mb-2">List:</h4>
          <ListVisualization list={challenge.list} />
        </div>
      )}
      
      {challenge.visual && (
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-2xl font-mono text-cyan-400">{challenge.visual}</span>
        </div>
      )}
      
      <div className="grid grid-cols-2 gap-4">
        {options.map((option) => {
          const isCorrect = challenge.type === CHALLENGE_TYPES.DELETE_PREDICT
            ? option.index === challenge.correctIndex
            : challenge.type === CHALLENGE_TYPES.REVERSE_PREDICT || 
              challenge.type === CHALLENGE_TYPES.MIDDLE_FIND
              ? challenge.options[option.index] === challenge.correctAnswer
              : (option.index === 0) === challenge.hasCycle;
          
          return (
            <motion.button
              key={option.index}
              whileHover={{ scale: showResult ? 1 : 1.02 }}
              whileTap={{ scale: showResult ? 1 : 0.98 }}
              onClick={() => handleSelect(option.index)}
              disabled={showResult}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                showResult
                  ? selected === option.index
                    ? isCorrect
                      ? 'bg-green-500/20 border-green-500'
                      : 'bg-red-500/20 border-red-500'
                    : isCorrect
                      ? 'bg-green-500/10 border-green-500/50'
                      : 'bg-white/5 border-white/10 opacity-50'
                  : 'bg-white/5 border-white/10 hover:border-cyan-500/50'
              }`}
            >
              <span className="font-mono">{option.label}</span>
              {showResult && selected === option.index && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="ml-2"
                >
                  {isCorrect ? <CheckCircle size={16} className="inline text-green-400" /> 
                            : <XCircle size={16} className="inline text-red-400" />}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function FindValueChallenge({ challenge, onComplete }) {
  const [answer, setAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  const handleSubmit = () => {
    const userAnswer = parseInt(answer);
    const correctIndex = challenge.list.indexOf(challenge.targetValue);
    const correct = userAnswer === correctIndex;
    setIsCorrect(correct);
    setShowResult(true);
    setTimeout(() => onComplete(correct), 1000);
  };
  
  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <h4 className="text-sm text-gray-400 mb-2">List (indices shown):</h4>
        <div className="flex items-center gap-2 overflow-x-auto py-4">
          <span className="text-sm text-gray-500">Head →</span>
          {challenge.list.map((value, index) => (
            <React.Fragment key={index}>
              <div className="flex flex-col items-center">
                <span className="text-xs text-gray-500 mb-1">[{index}]</span>
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg ${
                  showResult && value === challenge.targetValue
                    ? 'bg-gradient-to-br from-emerald-500 to-teal-500'
                    : 'bg-white/10 border border-white/20'
                }`}>
                  {value}
                </div>
              </div>
              {index < challenge.list.length - 1 && (
                <span className="text-cyan-500">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-lg mb-4">Find the <span className="text-cyan-400 font-bold">first</span> index of value <span className="text-amber-400 font-bold">{challenge.targetValue}</span></p>
        
        {!showResult ? (
          <div className="flex items-center justify-center gap-4">
            <input
              type="number"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Index?"
              className="w-24 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-lg text-center"
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              autoFocus
            />
            <button
              onClick={handleSubmit}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 font-medium"
            >
              Submit
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-xl ${isCorrect ? 'bg-green-500/20' : 'bg-red-500/20'}`}
          >
            {isCorrect ? (
              <p className="text-green-400">✓ Correct! Index {challenge.list.indexOf(challenge.targetValue)}</p>
            ) : (
              <p className="text-red-400">✗ Incorrect. Answer was {challenge.list.indexOf(challenge.targetValue)}</p>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function ApproachC({ onBack }) {
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const timerRef = useRef(null);
  const handleCompleteRef = useRef(null);
  
  // Safe access to current challenge
  const currentChallenge = currentChallengeIndex < CHALLENGES.length 
    ? CHALLENGES[currentChallengeIndex] 
    : null;
  
  const startChallenge = () => {
    if (!currentChallenge) return;
    setTimeLeft(currentChallenge.timeLimit);
    setIsActive(true);
  };
  
  // Store handleChallengeComplete in ref to avoid stale closure issues
  handleCompleteRef.current = (success) => {
    setIsActive(false);
    clearTimeout(timerRef.current);
    
    if (!currentChallenge) {
      setShowResults(true);
      return;
    }
    
    if (success) {
      const timeBonus = Math.floor(timeLeft * 5);
      const streakBonus = streak * 25;
      const points = currentChallenge.points + timeBonus + streakBonus;
      setScore(prev => prev + points);
      setStreak(prev => {
        const newStreak = prev + 1;
        if (newStreak > bestStreak) setBestStreak(newStreak);
        return newStreak;
      });
      
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch (e) {
        // Confetti might fail in some environments
        console.warn('Confetti error:', e);
      }
    } else {
      setStreak(0);
    }
    
    setCompletedChallenges(prev => [...prev, {
      id: currentChallenge.id,
      success
    }]);
    
    // Move to next challenge or show results
    setTimeout(() => {
      if (currentChallengeIndex < CHALLENGES.length - 1) {
        setCurrentChallengeIndex(prev => prev + 1);
      } else {
        setShowResults(true);
      }
    }, 1500);
  };
  
  // Stable callback that uses the ref
  const handleChallengeComplete = useCallback((success) => {
    if (handleCompleteRef.current) {
      handleCompleteRef.current(success);
    }
  }, []);
  
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      handleChallengeComplete(false);
    }
    return () => clearTimeout(timerRef.current);
  }, [isActive, timeLeft, handleChallengeComplete]);
  
  const resetGame = () => {
    setCurrentChallengeIndex(0);
    setScore(0);
    setStreak(0);
    setCompletedChallenges([]);
    setShowResults(false);
    setIsActive(false);
    setTimeLeft(0);
  };
  
  const renderChallenge = () => {
    if (!currentChallenge) return null;
    
    // Use key prop to force remount when challenge changes
    switch (currentChallenge.type) {
      case CHALLENGE_TYPES.INSERT_SEQUENCE:
        return <InsertSequenceChallenge key={currentChallenge.id} challenge={currentChallenge} onComplete={handleChallengeComplete} />;
      case CHALLENGE_TYPES.FIND_VALUE:
        return <FindValueChallenge key={currentChallenge.id} challenge={currentChallenge} onComplete={handleChallengeComplete} />;
      case CHALLENGE_TYPES.DELETE_PREDICT:
      case CHALLENGE_TYPES.REVERSE_PREDICT:
      case CHALLENGE_TYPES.MIDDLE_FIND:
      case CHALLENGE_TYPES.CYCLE_DETECT:
        return <MultipleChoiceChallenge key={currentChallenge.id} challenge={currentChallenge} onComplete={handleChallengeComplete} />;
      default:
        return null;
    }
  };
  
  if (showResults) {
    const successCount = completedChallenges.filter(c => c.success).length;
    const accuracy = Math.round((successCount / CHALLENGES.length) * 100);
    
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 text-center"
        >
          <Trophy className="w-16 h-16 mx-auto mb-4 text-amber-400" />
          <h2 className="text-2xl font-bold mb-6">Challenge Complete!</h2>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-3xl font-bold text-cyan-400">{score}</div>
              <div className="text-sm text-gray-400">Total Score</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-3xl font-bold text-emerald-400">{accuracy}%</div>
              <div className="text-sm text-gray-400">Accuracy</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-3xl font-bold text-amber-400">{bestStreak}</div>
              <div className="text-sm text-gray-400">Best Streak</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-3xl font-bold text-purple-400">{successCount}/{CHALLENGES.length}</div>
              <div className="text-sm text-gray-400">Completed</div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={resetGame}
              className="flex-1 px-4 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition-colors font-medium"
            >
              Play Again
            </button>
            <button
              onClick={onBack}
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              Back to Menu
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Effect to show results when all challenges are done
  useEffect(() => {
    if (!currentChallenge && !showResults && completedChallenges.length > 0) {
      setShowResults(true);
    }
  }, [currentChallenge, showResults, completedChallenges.length]);

  // Show loading state if no current challenge but not ready for results
  if (!currentChallenge && !showResults) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading results...</p>
        </div>
      </div>
    );
  }

  // Safety check - shouldn't happen but prevents crash
  if (!currentChallenge) {
    return null;
  }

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
              <h1 className="text-xl font-semibold">Linked Lists - Challenge Mode</h1>
              <p className="text-sm text-gray-400">Test your knowledge!</p>
            </div>
          </div>
          
          {/* Stats bar */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Star className="text-amber-400" size={20} />
              <span className="font-bold">{score}</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="text-orange-400" size={20} />
              <span className="font-bold">{streak}</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="text-cyan-400" size={20} />
              <span className="font-bold">{Math.min(currentChallengeIndex + 1, CHALLENGES.length)}/{CHALLENGES.length}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Challenge card */}
        <motion.div
          key={currentChallenge.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 overflow-hidden"
        >
          {/* Challenge header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-2 py-0.5 rounded text-xs ${
                  currentChallenge.difficulty === 1 ? 'bg-green-500/20 text-green-400' :
                  currentChallenge.difficulty === 2 ? 'bg-amber-500/20 text-amber-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {currentChallenge.difficulty === 1 ? 'Easy' : 
                   currentChallenge.difficulty === 2 ? 'Medium' : 'Hard'}
                </span>
                <span className="text-gray-500">•</span>
                <span className="text-sm text-cyan-400">{currentChallenge.points} pts</span>
              </div>
              <h2 className="text-xl font-bold">{currentChallenge.title}</h2>
            </div>
            
            {/* Timer */}
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
              isActive 
                ? timeLeft <= 5 
                  ? 'bg-red-500/20 text-red-400' 
                  : 'bg-cyan-500/20 text-cyan-400'
                : 'bg-white/5 text-gray-400'
            }`}>
              <Timer size={20} />
              <span className="font-mono text-xl">{timeLeft}s</span>
            </div>
          </div>
          
          {/* Challenge content */}
          <div className="p-6">
            <p className="text-gray-300 mb-6">{currentChallenge.description}</p>
            
            {!isActive ? (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startChallenge}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 font-bold text-lg flex items-center justify-center gap-2"
              >
                <Zap size={24} />
                Start Challenge
              </motion.button>
            ) : (
              renderChallenge()
            )}
          </div>
        </motion.div>
        
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-8">
          {CHALLENGES.map((_, index) => {
            const completed = completedChallenges.find(c => c.id === CHALLENGES[index].id);
            return (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  completed
                    ? completed.success
                      ? 'bg-green-500'
                      : 'bg-red-500'
                    : index === currentChallengeIndex
                      ? 'bg-cyan-500'
                      : 'bg-white/20'
                }`}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}

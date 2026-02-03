/**
 * @fileoverview Arrays - Approach C: Challenge Mode
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: GAMIFIED LEARNING
 * 
 * Features:
 * - Array manipulation challenges
 * - Binary search prediction
 * - Complexity estimation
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

const CHALLENGE_TYPES = {
  BINARY_STEPS: 'binary_steps',
  FIND_INDEX: 'find_index',
  COMPLEXITY: 'complexity',
  ROTATION_RESULT: 'rotation_result',
  SLIDING_WINDOW: 'sliding_window',
  TWO_POINTERS: 'two_pointers'
};

const CHALLENGES = [
  {
    id: 1,
    type: CHALLENGE_TYPES.FIND_INDEX,
    title: 'Array Indexing',
    description: 'What is arr[3]?',
    arr: [7, 14, 3, 21, 8, 5, 19],
    targetIndex: 3,
    correctAnswer: 21,
    difficulty: 1,
    timeLimit: 15,
    points: 100
  },
  {
    id: 2,
    type: CHALLENGE_TYPES.BINARY_STEPS,
    title: 'Binary Search Steps',
    description: 'How many comparisons (max) for binary search on 16 elements?',
    arraySize: 16,
    options: [3, 4, 5, 8],
    correctAnswer: 4, // log2(16) = 4
    difficulty: 1,
    timeLimit: 20,
    points: 100
  },
  {
    id: 3,
    type: CHALLENGE_TYPES.COMPLEXITY,
    title: 'Know Your Complexity',
    description: 'What is the time complexity of inserting at the beginning of an array?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: 'O(n)',
    difficulty: 2,
    timeLimit: 15,
    points: 150
  },
  {
    id: 4,
    type: CHALLENGE_TYPES.ROTATION_RESULT,
    title: 'Rotation Vision',
    description: 'After rotating [1, 2, 3, 4, 5] right by 2, what is arr[0]?',
    arr: [1, 2, 3, 4, 5],
    rotateK: 2,
    options: [1, 2, 4, 5],
    correctAnswer: 4, // [4, 5, 1, 2, 3]
    difficulty: 2,
    timeLimit: 20,
    points: 150
  },
  {
    id: 5,
    type: CHALLENGE_TYPES.TWO_POINTERS,
    title: 'Two Pointer Sum',
    description: 'In sorted [1, 3, 5, 7, 9], which pair sums to 10?',
    arr: [1, 3, 5, 7, 9],
    target: 10,
    options: ['(0, 4)', '(1, 4)', '(1, 3)', '(2, 3)'],
    correctAnswer: '(1, 3)', // 3 + 7 = 10
    difficulty: 2,
    timeLimit: 25,
    points: 150
  },
  {
    id: 6,
    type: CHALLENGE_TYPES.SLIDING_WINDOW,
    title: 'Max Window Sum',
    description: 'What is the maximum sum of 3 consecutive elements in [2, 1, 5, 1, 3, 2]?',
    arr: [2, 1, 5, 1, 3, 2],
    windowSize: 3,
    options: [8, 9, 7, 6],
    correctAnswer: 9, // [5, 1, 3] = 9
    difficulty: 3,
    timeLimit: 30,
    points: 200
  },
  {
    id: 7,
    type: CHALLENGE_TYPES.BINARY_STEPS,
    title: 'Binary Search Mastery',
    description: 'How many comparisons (max) for binary search on 1000 elements?',
    arraySize: 1000,
    options: [7, 10, 15, 100],
    correctAnswer: 10, // ceil(log2(1000)) = 10
    difficulty: 3,
    timeLimit: 25,
    points: 200
  },
  {
    id: 8,
    type: CHALLENGE_TYPES.COMPLEXITY,
    title: 'Space Complexity',
    description: 'What is the space complexity of merging two sorted arrays of size n?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctAnswer: 'O(n)',
    difficulty: 3,
    timeLimit: 20,
    points: 200
  }
];

// Array visualization
function ArrayVis({ arr, highlight = [], showIndices = true }) {
  const maxVal = Math.max(...arr);
  
  return (
    <div className="flex items-end gap-1 justify-center py-4">
      {arr.map((value, index) => (
        <div key={index} className="flex flex-col items-center">
          {showIndices && (
            <span className="text-xs text-gray-500 mb-1">{index}</span>
          )}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ 
              scale: 1,
              y: highlight.includes(index) ? -10 : 0
            }}
            className={`w-10 rounded-t flex items-end justify-center pb-1 ${
              highlight.includes(index)
                ? 'bg-gradient-to-t from-green-600 to-green-400'
                : 'bg-gradient-to-t from-orange-600/50 to-orange-400/50'
            }`}
            style={{ height: Math.max(30, (value / maxVal) * 80) }}
          >
            <span className="text-xs font-mono">{value}</span>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

// Challenge component
function Challenge({ challenge, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [inputAnswer, setInputAnswer] = useState('');
  
  const handleSelect = (answer) => {
    if (showResult) return;
    setSelected(answer);
    setShowResult(true);
    
    const isCorrect = answer === challenge.correctAnswer;
    setTimeout(() => onComplete(isCorrect), 1000);
  };
  
  const handleSubmit = () => {
    const answer = parseInt(inputAnswer);
    if (isNaN(answer)) return;
    handleSelect(answer);
  };
  
  // Input-based challenges
  if (challenge.type === CHALLENGE_TYPES.FIND_INDEX) {
    return (
      <div className="space-y-6">
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <ArrayVis arr={challenge.arr} highlight={showResult ? [challenge.targetIndex] : []} />
          <div className="text-center font-mono text-sm text-gray-400 mt-2">
            arr = [{challenge.arr.join(', ')}]
          </div>
        </div>
        
        {!showResult ? (
          <div className="flex items-center justify-center gap-4">
            <input
              type="number"
              value={inputAnswer}
              onChange={(e) => setInputAnswer(e.target.value)}
              placeholder="Your answer"
              className="w-32 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-lg text-center"
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              autoFocus
            />
            <button
              onClick={handleSubmit}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 font-medium"
            >
              Submit
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-4 rounded-xl text-center ${selected === challenge.correctAnswer ? 'bg-green-500/20' : 'bg-red-500/20'}`}
          >
            {selected === challenge.correctAnswer ? (
              <p className="text-green-400">✓ Correct! arr[{challenge.targetIndex}] = {challenge.correctAnswer}</p>
            ) : (
              <p className="text-red-400">✗ Wrong. arr[{challenge.targetIndex}] = {challenge.correctAnswer}</p>
            )}
          </motion.div>
        )}
      </div>
    );
  }
  
  // Multiple choice challenges
  const options = challenge.options;
  
  return (
    <div className="space-y-6">
      {challenge.arr && (
        <div className="p-4 rounded-xl bg-white/5 border border-white/10">
          <ArrayVis arr={challenge.arr} />
          <div className="text-center font-mono text-sm text-gray-400 mt-2">
            arr = [{challenge.arr.join(', ')}]
          </div>
        </div>
      )}
      
      {challenge.arraySize && (
        <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
          <span className="text-4xl font-bold text-orange-400">{challenge.arraySize}</span>
          <p className="text-sm text-gray-400 mt-1">elements in sorted array</p>
        </div>
      )}
      
      <div className="grid grid-cols-2 gap-4">
        {options.map((option, index) => {
          const isCorrect = option === challenge.correctAnswer;
          const isSelected = selected === option;
          
          return (
            <motion.button
              key={index}
              whileHover={{ scale: showResult ? 1 : 1.02 }}
              whileTap={{ scale: showResult ? 1 : 0.98 }}
              onClick={() => handleSelect(option)}
              disabled={showResult}
              className={`p-4 rounded-xl border-2 text-center font-mono transition-all ${
                showResult
                  ? isSelected
                    ? isCorrect
                      ? 'bg-green-500/20 border-green-500'
                      : 'bg-red-500/20 border-red-500'
                    : isCorrect
                      ? 'bg-green-500/10 border-green-500/50'
                      : 'bg-white/5 border-white/10 opacity-50'
                  : 'bg-white/5 border-white/10 hover:border-orange-500/50'
              }`}
            >
              <span className="text-lg">{option}</span>
              {showResult && isSelected && (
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
        console.warn('Confetti error:', e);
      }
    } else {
      setStreak(0);
    }
    
    setCompletedChallenges(prev => [...prev, {
      id: currentChallenge.id,
      success
    }]);
    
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
  
  // Effect to show results when all challenges are done
  useEffect(() => {
    if (!currentChallenge && !showResults && completedChallenges.length > 0) {
      setShowResults(true);
    }
  }, [currentChallenge, showResults, completedChallenges.length]);
  
  const resetGame = () => {
    setCurrentChallengeIndex(0);
    setScore(0);
    setStreak(0);
    setCompletedChallenges([]);
    setShowResults(false);
    setIsActive(false);
    setTimeLeft(0);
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
              <div className="text-3xl font-bold text-orange-400">{score}</div>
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
              className="flex-1 px-4 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 transition-colors font-medium"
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

  // Show loading state if no current challenge but not ready for results
  if (!currentChallenge && !showResults) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto mb-4" />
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
              <h1 className="text-xl font-semibold">Arrays - Challenge Mode</h1>
              <p className="text-sm text-gray-400">Test your array knowledge!</p>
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
              <Target className="text-orange-400" size={20} />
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
                <span className="text-sm text-orange-400">{currentChallenge.points} pts</span>
              </div>
              <h2 className="text-xl font-bold">{currentChallenge.title}</h2>
            </div>
            
            {/* Timer */}
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
              isActive 
                ? timeLeft <= 5 
                  ? 'bg-red-500/20 text-red-400' 
                  : 'bg-orange-500/20 text-orange-400'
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
                className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 font-bold text-lg flex items-center justify-center gap-2"
              >
                <Zap size={24} />
                Start Challenge
              </motion.button>
            ) : (
              <Challenge 
                key={currentChallenge.id}
                challenge={currentChallenge} 
                onComplete={handleChallengeComplete}
              />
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
                      ? 'bg-orange-500'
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

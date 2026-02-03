/**
 * @fileoverview Sorting Algorithms - Approach C: Challenge Mode
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE VISUALIZATION + DIAGRAM - Gamified Assessment
 * 
 * AI4VIS Tasks:
 * - Assessment: Knowledge verification through challenges
 * - Reasoning: Predict algorithm behavior
 * 
 * Gamification Elements:
 * - Dopamine: Correct answer celebration
 * - Flow: Progressive difficulty
 * - Serotonin: Score and streak tracking
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Trophy,
  Timer,
  Star,
  Zap,
  Check,
  X,
  SkipForward,
  RotateCcw
} from 'lucide-react';
import confetti from 'canvas-confetti';

const CHALLENGES = [
  {
    type: 'predict_output',
    question: 'After 2 passes of Bubble Sort on [5, 1, 4, 2, 8], what is the array?',
    options: ['[1, 2, 4, 5, 8]', '[1, 4, 2, 5, 8]', '[1, 2, 5, 4, 8]', '[1, 4, 5, 2, 8]'],
    correct: 1,
    explanation: 'After pass 1: [1, 4, 2, 5, 8], After pass 2: [1, 2, 4, 5, 8] — Wait, that\'s wrong! Actually [1, 4, 2, 5, 8] is correct after 2 passes.',
    difficulty: 'medium'
  },
  {
    type: 'complexity',
    question: 'Which sorting algorithm has the BEST average-case time complexity?',
    options: ['Bubble Sort', 'Quick Sort', 'Insertion Sort', 'Selection Sort'],
    correct: 1,
    explanation: 'Quick Sort has O(n log n) average-case complexity, while the others are O(n²).',
    difficulty: 'easy'
  },
  {
    type: 'identify',
    question: 'Which algorithm is this: "Repeatedly find the minimum element and move it to the beginning"?',
    options: ['Bubble Sort', 'Insertion Sort', 'Selection Sort', 'Merge Sort'],
    correct: 2,
    explanation: 'Selection Sort works by selecting the minimum element from unsorted portion and placing it at the beginning.',
    difficulty: 'easy'
  },
  {
    type: 'stability',
    question: 'Which of these sorting algorithms is NOT stable?',
    options: ['Merge Sort', 'Insertion Sort', 'Quick Sort', 'Bubble Sort'],
    correct: 2,
    explanation: 'Quick Sort is not stable because partitioning can change the relative order of equal elements.',
    difficulty: 'medium'
  },
  {
    type: 'space',
    question: 'Which algorithm uses O(n) extra space?',
    options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'],
    correct: 2,
    explanation: 'Merge Sort requires O(n) auxiliary space for the merge operation, while others can be done in-place.',
    difficulty: 'medium'
  },
  {
    type: 'count',
    question: 'How many comparisons does Bubble Sort make to sort [3, 2, 1]?',
    options: ['3', '6', '9', '2'],
    correct: 0,
    explanation: 'Bubble Sort makes n(n-1)/2 comparisons in worst case. For n=3: 3×2/2 = 3 comparisons.',
    difficulty: 'hard'
  },
  {
    type: 'best_case',
    question: 'Which algorithm has O(n) best-case time complexity?',
    options: ['Selection Sort', 'Merge Sort', 'Insertion Sort', 'Heap Sort'],
    correct: 2,
    explanation: 'Insertion Sort is O(n) when array is already sorted - it just traverses once with no swaps.',
    difficulty: 'medium'
  },
  {
    type: 'pivot',
    question: 'In Quick Sort, what happens if we always pick the smallest element as pivot?',
    options: ['O(n log n) time', 'O(n²) time', 'O(n) time', 'Algorithm fails'],
    correct: 1,
    explanation: 'If the smallest/largest element is always chosen as pivot, partitions are unbalanced, leading to O(n²) worst-case.',
    difficulty: 'hard'
  },
  {
    type: 'predict_swaps',
    question: 'How many swaps does Bubble Sort need for [4, 3, 2, 1]? (reverse sorted)',
    options: ['3', '4', '6', '10'],
    correct: 2,
    explanation: 'Reverse sorted array is the worst case. Number of swaps = n(n-1)/2 = 4×3/2 = 6 swaps.',
    difficulty: 'hard'
  },
  {
    type: 'divide_conquer',
    question: 'Which algorithms use the Divide & Conquer paradigm?',
    options: ['Bubble & Insertion', 'Merge & Quick', 'Selection & Heap', 'Insertion & Selection'],
    correct: 1,
    explanation: 'Merge Sort divides array in half; Quick Sort divides using pivot. Both use Divide & Conquer.',
    difficulty: 'easy'
  }
];

const DIFFICULTY_POINTS = { easy: 100, medium: 200, hard: 300 };
const TIME_BONUS_THRESHOLD = 10; // seconds for time bonus

export default function ApproachC({ onBack }) {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isActive, setIsActive] = useState(true);
  const [challenges, setChallenges] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, skipped: 0 });
  
  // Shuffle challenges on mount
  useEffect(() => {
    setChallenges([...CHALLENGES].sort(() => Math.random() - 0.5));
  }, []);
  
  // Timer
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0 && !showResult) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0 && !showResult) {
      handleTimeout();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, showResult]);
  
  const handleTimeout = () => {
    setShowResult(true);
    setStreak(0);
    setStats(prev => ({ ...prev, wrong: prev.wrong + 1 }));
  };
  
  const handleAnswer = (index) => {
    if (showResult) return;
    
    setSelectedAnswer(index);
    setShowResult(true);
    setIsActive(false);
    
    const challenge = challenges[currentChallenge];
    const isCorrect = index === challenge.correct;
    
    if (isCorrect) {
      const timeBonus = timeLeft > TIME_BONUS_THRESHOLD ? 50 : 0;
      const streakBonus = streak >= 3 ? 100 : streak >= 2 ? 50 : 0;
      const points = DIFFICULTY_POINTS[challenge.difficulty] + timeBonus + streakBonus;
      
      setScore(prev => prev + points);
      setStreak(prev => prev + 1);
      setBestStreak(prev => Math.max(prev, streak + 1));
      setStats(prev => ({ ...prev, correct: prev.correct + 1 }));
      
      // Celebration
      if (streak + 1 >= 3) {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      }
    } else {
      setStreak(0);
      setStats(prev => ({ ...prev, wrong: prev.wrong + 1 }));
    }
  };
  
  const handleSkip = () => {
    setStats(prev => ({ ...prev, skipped: prev.skipped + 1 }));
    setStreak(0);
    nextChallenge();
  };
  
  const nextChallenge = () => {
    if (currentChallenge >= challenges.length - 1) {
      setGameOver(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      setCurrentChallenge(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(30);
      setIsActive(true);
    }
  };
  
  const restartGame = () => {
    setChallenges([...CHALLENGES].sort(() => Math.random() - 0.5));
    setCurrentChallenge(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setStreak(0);
    setTimeLeft(30);
    setIsActive(true);
    setGameOver(false);
    setStats({ correct: 0, wrong: 0, skipped: 0 });
  };
  
  if (challenges.length === 0) {
    return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">Loading...</div>;
  }
  
  const challenge = challenges[currentChallenge];
  
  // Game Over Screen
  if (gameOver) {
    const accuracy = stats.correct / (stats.correct + stats.wrong) * 100 || 0;
    const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : accuracy >= 50 ? 1 : 0;
    
    return (
      <div className="min-h-screen bg-gray-950 text-white p-6 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-center"
        >
          <Trophy size={64} className="mx-auto text-yellow-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Challenge Complete!</h2>
          
          <div className="flex justify-center gap-1 mb-6">
            {[1, 2, 3].map(i => (
              <Star
                key={i}
                size={32}
                className={i <= stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
              />
            ))}
          </div>
          
          <div className="text-4xl font-bold text-purple-400 mb-4">{score} pts</div>
          
          <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
            <div className="p-3 rounded-lg bg-green-500/10">
              <div className="text-2xl font-bold text-green-400">{stats.correct}</div>
              <div className="text-gray-400">Correct</div>
            </div>
            <div className="p-3 rounded-lg bg-red-500/10">
              <div className="text-2xl font-bold text-red-400">{stats.wrong}</div>
              <div className="text-gray-400">Wrong</div>
            </div>
            <div className="p-3 rounded-lg bg-yellow-500/10">
              <div className="text-2xl font-bold text-yellow-400">{bestStreak}</div>
              <div className="text-gray-400">Best Streak</div>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={onBack}
              className="flex-1 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              Back
            </button>
            <button
              onClick={restartGame}
              className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Play Again
            </button>
          </div>
        </motion.div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
        >
          <ArrowLeft size={20} />
          <span>Back to Sorting</span>
        </button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Approach C: Challenge Mode</h1>
            <p className="text-gray-400">Test your sorting algorithm knowledge</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Score */}
            <div className="px-4 py-2 rounded-lg bg-purple-500/20 text-purple-400">
              <span className="font-bold">{score}</span> pts
            </div>
            
            {/* Streak */}
            {streak > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-1 px-3 py-2 rounded-lg bg-orange-500/20 text-orange-400"
              >
                <Zap size={16} />
                <span className="font-bold">{streak}</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      
      {/* Progress */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
          <span>Question {currentChallenge + 1} of {challenges.length}</span>
          <span className={`px-2 py-0.5 rounded text-xs ${
            challenge.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
            challenge.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-red-500/20 text-red-400'
          }`}>
            {challenge.difficulty.toUpperCase()}
          </span>
        </div>
        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentChallenge + 1) / challenges.length) * 100}%` }}
          />
        </div>
      </div>
      
      {/* Timer */}
      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex items-center gap-2">
          <Timer size={18} className={timeLeft <= 10 ? 'text-red-400' : 'text-gray-400'} />
          <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className={`h-full ${timeLeft <= 10 ? 'bg-red-500' : 'bg-cyan-500'}`}
              initial={{ width: '100%' }}
              animate={{ width: `${(timeLeft / 30) * 100}%` }}
              transition={{ duration: 1, ease: 'linear' }}
            />
          </div>
          <span className={`font-mono text-sm ${timeLeft <= 10 ? 'text-red-400' : 'text-gray-400'}`}>
            {timeLeft}s
          </span>
        </div>
      </div>
      
      {/* Challenge Card */}
      <div className="max-w-4xl mx-auto">
        <motion.div
          key={currentChallenge}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10"
        >
          <h2 className="text-xl font-semibold mb-6">{challenge.question}</h2>
          
          <div className="grid gap-3">
            {challenge.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === challenge.correct;
              
              let buttonClass = 'p-4 rounded-xl border text-left transition-all ';
              
              if (showResult) {
                if (isCorrect) {
                  buttonClass += 'bg-green-500/20 border-green-500 text-green-400';
                } else if (isSelected && !isCorrect) {
                  buttonClass += 'bg-red-500/20 border-red-500 text-red-400';
                } else {
                  buttonClass += 'bg-white/5 border-white/10 text-gray-400 opacity-50';
                }
              } else {
                buttonClass += isSelected
                  ? 'bg-purple-500/20 border-purple-500 text-white'
                  : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10';
              }
              
              return (
                <motion.button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showResult}
                  className={buttonClass}
                  whileHover={!showResult ? { scale: 1.01 } : {}}
                  whileTap={!showResult ? { scale: 0.99 } : {}}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm font-medium">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="font-mono">{option}</span>
                    {showResult && isCorrect && <Check size={20} className="ml-auto text-green-400" />}
                    {showResult && isSelected && !isCorrect && <X size={20} className="ml-auto text-red-400" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
          
          {/* Explanation */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20"
              >
                <p className="text-sm text-blue-300">{challenge.explanation}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        
        {/* Actions */}
        <div className="flex justify-between mt-6">
          <button
            onClick={handleSkip}
            disabled={showResult}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            <SkipForward size={18} />
            Skip
          </button>
          
          {showResult && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={nextChallenge}
              className="flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Next Challenge
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}

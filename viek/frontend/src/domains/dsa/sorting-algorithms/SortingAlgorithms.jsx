/**
 * @fileoverview Sorting Algorithms Topic - Main Entry Point
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: MAP + INTERACTIVE VISUALIZATION
 * 
 * AI4VIS Tasks:
 * - Comparison: Side-by-side algorithm comparison
 * - Assessment: Performance metrics visualization
 * - Querying: Select algorithms to compare
 * 
 * Burkhard Framework:
 * - Function: Overview (algorithm landscape)
 * - Knowledge: Procedural (how to sort)
 * - Visualization: Diagram + Interactive
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Play, 
  Gamepad2, 
  Trophy,
  ChevronRight,
  BarChart3,
  Shuffle,
  TrendingUp
} from 'lucide-react';
import ApproachA from './ApproachA';
import ApproachB from './ApproachB';
import ApproachC from './ApproachC';
import { TopicRatingSection } from '../../../components';

const approaches = [
  {
    id: 'A',
    title: 'Watch & Learn',
    subtitle: 'Animated Comparison',
    description: 'See how different sorting algorithms work step-by-step with visual comparisons',
    icon: Play,
    gradient: 'from-purple-500 to-indigo-600',
    color: 'purple'
  },
  {
    id: 'B',
    title: 'Interactive Playground',
    subtitle: 'Hands-on Practice',
    description: 'Sort arrays yourself and see real-time performance metrics',
    icon: Gamepad2,
    gradient: 'from-emerald-500 to-teal-600',
    color: 'emerald'
  },
  {
    id: 'C',
    title: 'Challenge Mode',
    subtitle: 'Gamified Learning',
    description: 'Predict algorithm behavior and race against the clock',
    icon: Trophy,
    gradient: 'from-amber-500 to-orange-600',
    color: 'amber'
  }
];

const algorithms = [
  { name: 'Bubble Sort', complexity: 'O(n²)', best: 'Simple, Educational' },
  { name: 'Quick Sort', complexity: 'O(n log n)', best: 'General Purpose' },
  { name: 'Merge Sort', complexity: 'O(n log n)', best: 'Stable, Consistent' },
  { name: 'Insertion Sort', complexity: 'O(n²)', best: 'Small Arrays, Nearly Sorted' }
];

export default function SortingAlgorithms() {
  const [selectedApproach, setSelectedApproach] = useState(null);
  const navigate = useNavigate();

  if (selectedApproach === 'A') return <ApproachA onBack={() => setSelectedApproach(null)} />;
  if (selectedApproach === 'B') return <ApproachB onBack={() => setSelectedApproach(null)} />;
  if (selectedApproach === 'C') return <ApproachC onBack={() => setSelectedApproach(null)} />;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>DSA</span>
                <ChevronRight size={14} />
                <span>Sorting Algorithms</span>
              </div>
              <h1 className="text-xl font-semibold">Sorting Algorithms</h1>
            </div>
          </div>
          <button
            onClick={() => navigate('/arena/dsa/sorting-algorithms')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <BarChart3 size={18} />
            <span>Compare in Arena</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Topic Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-start gap-6 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10">
            <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20">
              <Shuffle size={32} className="text-purple-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Understanding Sorting Algorithms</h2>
              <p className="text-gray-400 mb-4">
                Sorting is fundamental to computer science. Different algorithms make different 
                trade-offs between time complexity, space usage, stability, and simplicity.
                Master these to understand algorithmic thinking.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Divide & Conquer', 'In-place', 'Stable', 'Comparison-based'].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Algorithms Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-purple-400" />
            Algorithms Covered
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {algorithms.map((algo, index) => (
              <motion.div
                key={algo.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-colors"
              >
                <h4 className="font-medium mb-1">{algo.name}</h4>
                <p className="text-sm text-purple-400 font-mono mb-2">{algo.complexity}</p>
                <p className="text-xs text-gray-500">{algo.best}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Approach Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-lg font-semibold mb-6">Choose Your Learning Approach</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approaches.map((approach, index) => {
              const Icon = approach.icon;
              return (
                <motion.button
                  key={approach.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedApproach(approach.id)}
                  className="group relative p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-white/20 text-left transition-all overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${approach.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                  
                  <div className="relative">
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${approach.gradient} mb-4`}>
                      <Icon size={24} className="text-white" />
                    </div>
                    
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-gray-500">Approach {approach.id}</span>
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-1">{approach.title}</h3>
                    <p className={`text-sm text-${approach.color}-400 mb-3`}>{approach.subtitle}</p>
                    <p className="text-sm text-gray-400">{approach.description}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Rating Section */}
        <TopicRatingSection 
          topicId="sorting-algorithms" 
          topicName="Sorting Algorithms" 
        />
      </main>
    </div>
  );
}

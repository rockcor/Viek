/**
 * @fileoverview Arrays Topic - Main Entry Point
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: MAP + INTERACTIVE VISUALIZATION
 * 
 * AI4VIS Tasks:
 * - Comparison: Different array operations
 * - Assessment: Operation complexity visualization
 * - Querying: Select operations to visualize
 * 
 * Burkhard Framework:
 * - Function: Overview (array operations landscape)
 * - Knowledge: Procedural (how to manipulate)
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
  Layers,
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
    subtitle: 'Animated Demonstration',
    description: 'See how array operations work step-by-step with index tracking',
    icon: Play,
    gradient: 'from-orange-500 to-rose-600',
    color: 'orange'
  },
  {
    id: 'B',
    title: 'Interactive Playground',
    subtitle: 'Hands-on Practice',
    description: 'Manipulate arrays yourself and see real-time index operations',
    icon: Gamepad2,
    gradient: 'from-emerald-500 to-teal-600',
    color: 'emerald'
  },
  {
    id: 'C',
    title: 'Challenge Mode',
    subtitle: 'Gamified Learning',
    description: 'Solve array manipulation puzzles and compete for high scores',
    icon: Trophy,
    gradient: 'from-amber-500 to-orange-600',
    color: 'amber'
  }
];

const operations = [
  { name: 'Binary Search', complexity: 'O(log n)', description: 'Search in sorted array' },
  { name: 'Linear Search', complexity: 'O(n)', description: 'Search by iteration' },
  { name: 'Array Rotation', complexity: 'O(n)', description: 'Rotate elements left/right' },
  { name: 'Two Pointers', complexity: 'O(n)', description: 'Pair finding technique' },
  { name: 'Sliding Window', complexity: 'O(n)', description: 'Subarray problems' },
  { name: 'Prefix Sum', complexity: 'O(n)', description: 'Range sum queries' }
];

const keyCharacteristics = [
  { label: 'Access', value: 'O(1)', description: 'Direct index access' },
  { label: 'Search', value: 'O(n)', description: 'O(log n) if sorted' },
  { label: 'Insert', value: 'O(n)', description: 'Shift elements' },
  { label: 'Delete', value: 'O(n)', description: 'Shift elements' }
];

export default function Arrays() {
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
                <span>Arrays</span>
              </div>
              <h1 className="text-xl font-semibold">Arrays & Array Techniques</h1>
            </div>
          </div>
          <button
            onClick={() => navigate('/arena/dsa/arrays')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 transition-all"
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
            <div className="p-4 rounded-xl bg-gradient-to-br from-orange-500/20 to-rose-500/20">
              <Layers size={32} className="text-orange-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Understanding Arrays</h2>
              <p className="text-gray-400 mb-4">
                Arrays are the most fundamental data structure - contiguous memory storing elements
                of the same type. With O(1) access time, they form the building blocks for more
                complex structures. Master array techniques to solve most algorithmic problems.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Contiguous Memory', 'O(1) Access', 'Fixed Size*', 'Cache Friendly'].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Key Characteristics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-12"
        >
          <h3 className="text-lg font-semibold mb-4">Time Complexity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {keyCharacteristics.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + index * 0.05 }}
                className="p-4 rounded-xl bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 text-center"
              >
                <h4 className="text-gray-400 text-sm mb-1">{item.label}</h4>
                <p className="text-2xl font-mono text-orange-400">{item.value}</p>
                <p className="text-xs text-gray-500 mt-1">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Techniques Covered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-orange-400" />
            Techniques Covered
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {operations.map((op, index) => (
              <motion.div
                key={op.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-colors"
              >
                <h4 className="font-medium mb-1">{op.name}</h4>
                <p className="text-sm text-orange-400 font-mono mb-2">{op.complexity}</p>
                <p className="text-xs text-gray-500">{op.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Python Context */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-12 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20"
        >
          <h3 className="font-medium mb-2 text-blue-400">Python Note</h3>
          <p className="text-sm text-gray-400">
            Python <code className="text-cyan-400">list</code> is actually a dynamic array 
            (not a linked list). It provides <code className="text-cyan-400">O(1)</code> amortized 
            append and <code className="text-cyan-400">O(1)</code> index access. For true 
            fixed-size arrays, use <code className="text-cyan-400">array.array</code> or 
            <code className="text-cyan-400">numpy.ndarray</code>.
          </p>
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
          topicId="arrays" 
          topicName="Arrays" 
        />
      </main>
    </div>
  );
}

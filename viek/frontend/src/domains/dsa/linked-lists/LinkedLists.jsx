/**
 * @fileoverview Linked Lists Topic - Main Entry Point
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: MAP + INTERACTIVE VISUALIZATION
 * 
 * AI4VIS Tasks:
 * - Comparison: Singly vs Doubly linked lists
 * - Assessment: Operation complexity visualization
 * - Querying: Select operations to visualize
 * 
 * Burkhard Framework:
 * - Function: Overview (linked list landscape)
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
  Link2,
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
    description: 'See how linked list operations work step-by-step with visual node connections',
    icon: Play,
    gradient: 'from-cyan-500 to-blue-600',
    color: 'cyan'
  },
  {
    id: 'B',
    title: 'Interactive Playground',
    subtitle: 'Hands-on Practice',
    description: 'Build and manipulate linked lists yourself with real-time visualization',
    icon: Gamepad2,
    gradient: 'from-emerald-500 to-teal-600',
    color: 'emerald'
  },
  {
    id: 'C',
    title: 'Challenge Mode',
    subtitle: 'Gamified Learning',
    description: 'Solve linked list puzzles and compete on the leaderboard',
    icon: Trophy,
    gradient: 'from-amber-500 to-orange-600',
    color: 'amber'
  }
];

const operations = [
  { name: 'Insert at Head', complexity: 'O(1)', description: 'Add node at beginning' },
  { name: 'Insert at Tail', complexity: 'O(n) / O(1)*', description: '*O(1) with tail pointer' },
  { name: 'Delete Node', complexity: 'O(n)', description: 'Find and remove a node' },
  { name: 'Search', complexity: 'O(n)', description: 'Find a value in the list' },
  { name: 'Reverse', complexity: 'O(n)', description: 'Reverse the entire list' },
  { name: 'Detect Cycle', complexity: 'O(n)', description: 'Floyd\'s tortoise and hare' }
];

export default function LinkedLists() {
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
                <span>Linked Lists</span>
              </div>
              <h1 className="text-xl font-semibold">Linked Lists</h1>
            </div>
          </div>
          <button
            onClick={() => navigate('/arena/dsa/linked-lists')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all"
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
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
              <Link2 size={32} className="text-cyan-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Understanding Linked Lists</h2>
              <p className="text-gray-400 mb-4">
                Linked lists are fundamental data structures where elements are stored in nodes,
                each pointing to the next. Unlike arrays, they allow efficient insertions and deletions
                without shifting elements, making them ideal for dynamic data.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Dynamic Size', 'Pointer-based', 'Sequential Access', 'No Contiguous Memory'].map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Types of Linked Lists */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-12"
        >
          <h3 className="text-lg font-semibold mb-4">Types of Linked Lists</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/20">
              <h4 className="font-medium mb-2 text-cyan-400">Singly Linked</h4>
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <div className="flex items-center">
                  <span className="w-8 h-8 rounded bg-cyan-500/20 flex items-center justify-center text-xs">1</span>
                  <span className="text-cyan-500">→</span>
                  <span className="w-8 h-8 rounded bg-cyan-500/20 flex items-center justify-center text-xs">2</span>
                  <span className="text-cyan-500">→</span>
                  <span className="w-8 h-8 rounded bg-cyan-500/20 flex items-center justify-center text-xs">3</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">Each node points to next only</p>
            </div>
            <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20">
              <h4 className="font-medium mb-2 text-purple-400">Doubly Linked</h4>
              <div className="flex items-center gap-1 text-sm text-gray-400 mb-2">
                <div className="flex items-center">
                  <span className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center text-xs">1</span>
                  <span className="text-purple-500">⇄</span>
                  <span className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center text-xs">2</span>
                  <span className="text-purple-500">⇄</span>
                  <span className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center text-xs">3</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">Each node points both ways</p>
            </div>
            <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20">
              <h4 className="font-medium mb-2 text-amber-400">Circular Linked</h4>
              <div className="flex items-center gap-1 text-sm text-gray-400 mb-2">
                <div className="flex items-center">
                  <span className="w-8 h-8 rounded bg-amber-500/20 flex items-center justify-center text-xs">1</span>
                  <span className="text-amber-500">→</span>
                  <span className="w-8 h-8 rounded bg-amber-500/20 flex items-center justify-center text-xs">2</span>
                  <span className="text-amber-500">→</span>
                  <span className="text-amber-500">↩</span>
                </div>
              </div>
              <p className="text-xs text-gray-500">Last node points to first</p>
            </div>
          </div>
        </motion.div>

        {/* Operations Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp size={20} className="text-cyan-400" />
            Operations Covered
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {operations.map((op, index) => (
              <motion.div
                key={op.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors"
              >
                <h4 className="font-medium mb-1">{op.name}</h4>
                <p className="text-sm text-cyan-400 font-mono mb-2">{op.complexity}</p>
                <p className="text-xs text-gray-500">{op.description}</p>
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
          topicId="linked-lists" 
          topicName="Linked Lists" 
        />
      </main>
    </div>
  );
}

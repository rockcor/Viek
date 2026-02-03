import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, BookOpen, Users, Star, ChevronRight, MessageSquare } from 'lucide-react';

// Import approaches
import ApproachA from './ApproachA';
import ApproachB from './ApproachB';
import ApproachC from './ApproachC';

// Import shared components
import { ProgressBar, KeyboardShortcuts } from '../../../components';
import RatingSystem from '../../../components/RatingSystem';

/**
 * Binary Search Tree - Main Topic Page
 * Dark theme with modern aesthetic
 */
const BinarySearchTree = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentApproach = searchParams.get('approach') || 'a';
  const [overallProgress, setOverallProgress] = useState(0);

  const approaches = [
    { id: 'a', name: 'Animated Demo', icon: '🎬', color: '#10b981', description: 'Watch & Learn' },
    { id: 'b', name: 'Playground', icon: '🧪', color: '#22d3ee', description: 'Build & Explore' },
    { id: 'c', name: 'Challenge', icon: '🎮', color: '#a855f7', description: 'Test & Compete' },
  ];

  const setApproach = (approach) => {
    setSearchParams({ approach });
  };

  const renderApproach = () => {
    switch (currentApproach) {
      case 'a':
        return <ApproachA onProgress={setOverallProgress} />;
      case 'b':
        return <ApproachB onProgress={setOverallProgress} />;
      case 'c':
        return <ApproachC onProgress={setOverallProgress} />;
      default:
        return <ApproachA onProgress={setOverallProgress} />;
    }
  };

  const shortcuts = [
    { action: 'Switch to Approach A', key: '1' },
    { action: 'Switch to Approach B', key: '2' },
    { action: 'Switch to Approach C', key: '3' },
    { action: 'Play/Pause', key: 'Space' },
  ];

  const learningObjectives = [
    { text: 'Understand BST properties', done: true },
    { text: 'Implement insert operation', done: true },
    { text: 'Implement search operation', done: false },
    { text: 'Implement delete operation', done: false },
    { text: 'Master tree traversals', done: false },
  ];

  // Handle keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === '1') setApproach('a');
      if (e.key === '2') setApproach('b');
      if (e.key === '3') setApproach('c');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] mesh-gradient">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to="/"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link
                to="/arena/dsa/binary-search-tree"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-colors"
              >
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Arena</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Data Structures
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Intermediate
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Binary Search Trees
          </h1>
          <p className="text-lg text-gray-400 max-w-3xl">
            A tree data structure where each node has at most two children, 
            with left child values smaller and right child values larger than the parent.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              2,847 learners
            </span>
            <span className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              4.9 rating
            </span>
            <span className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              5 objectives
            </span>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4 mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Overall Progress</span>
            <span className="text-sm font-semibold text-white">{overallProgress}%</span>
          </div>
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${overallProgress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Approach Selector */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          {approaches.map((approach) => (
            <button
              key={approach.id}
              onClick={() => setApproach(approach.id)}
              className={`relative p-4 rounded-xl text-left transition-all duration-300 ${
                currentApproach === approach.id
                  ? 'bg-white/10 border-2'
                  : 'bg-white/5 border border-white/10 hover:bg-white/10'
              }`}
              style={{
                borderColor: currentApproach === approach.id ? approach.color : undefined
              }}
            >
              {currentApproach === approach.id && (
                <motion.div
                  layoutId="approachIndicator"
                  className="absolute inset-0 rounded-xl"
                  style={{ 
                    background: `linear-gradient(135deg, ${approach.color}10, transparent)`,
                    boxShadow: `0 0 30px ${approach.color}20`
                  }}
                />
              )}
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{approach.icon}</span>
                  <div>
                    <h3 className="font-semibold text-white">{approach.name}</h3>
                    <p className="text-xs text-gray-500">{approach.description}</p>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Visualization Area (3/4 width) */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentApproach}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderApproach()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Sidebar (1/4 width) */}
          <div className="space-y-6">
            {/* Learning Objectives */}
            <div className="glass-card p-6">
              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span>🎯</span>
                <span>Learning Objectives</span>
              </h4>
              <ul className="space-y-3">
                {learningObjectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className={`mt-0.5 ${obj.done ? 'text-emerald-400' : 'text-gray-600'}`}>
                      {obj.done ? '✓' : '○'}
                    </span>
                    <span className={obj.done ? 'text-gray-300' : 'text-gray-500'}>
                      {obj.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="glass-card p-6">
              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span>⌨️</span>
                <span>Shortcuts</span>
              </h4>
              <div className="space-y-2">
                {shortcuts.map((shortcut, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{shortcut.action}</span>
                    <kbd className="px-2 py-1 rounded bg-white/5 text-xs font-mono text-gray-300 border border-white/10">
                      {shortcut.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>

            {/* Related Topics */}
            <div className="glass-card p-6">
              <h4 className="font-semibold text-white mb-4 flex items-center gap-2">
                <span>🔗</span>
                <span>Related Topics</span>
              </h4>
              <div className="space-y-2">
                {[
                  { name: 'Sorting Algorithms', path: '/dsa/sorting-algorithms' },
                  { name: 'AVL Trees', path: '#' },
                  { name: 'Red-Black Trees', path: '#' },
                  { name: 'Heaps', path: '#' }
                ].map((topic) => (
                  <Link
                    key={topic.name}
                    to={topic.path}
                    className="flex items-center justify-between p-2 rounded-lg text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
                  >
                    <span>{topic.name}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Rating Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <MessageSquare className="w-6 h-6 text-purple-400" />
              Rate This Module
            </h2>
            <RatingSystem 
              topicId="binary-search-tree"
              topicName="Binary Search Trees"
              initialRating={4.9}
              totalReviews={234}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BinarySearchTree;

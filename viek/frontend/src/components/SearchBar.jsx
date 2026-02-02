import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, TrendingUp, Clock, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                       SEARCH BAR COMPONENT                                   ║
 * ║                       VI Type Documentation                                  ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  VI CATEGORY: INTERACTIVE VISUALIZATION                                      ║
 * ║  ─────────────────────────────────────────────────────────────────────────── ║
 * ║  Reference: AI4VIS (2021) - "Querying finds the target visualization        ║
 * ║  relevant with a user query within collections"                              ║
 * ║                                                                              ║
 * ║  AI4VIS TASKS:                                                               ║
 * ║  • Querying - Primary task: find relevant knowledge via text input           ║
 * ║  • Recommendation - Suggest popular/recent topics proactively                ║
 * ║                                                                              ║
 * ║  BURKHARD FRAMEWORK:                                                         ║
 * ║  • Function Type: Attention (focus search), Navigation (direct access)       ║
 * ║  • Knowledge Type: Know-Where (locate knowledge quickly)                     ║
 * ║  • Recipient Type: Individuals seeking specific knowledge                    ║
 * ║                                                                              ║
 * ║  VISUAL ENCODING:                                                            ║
 * ║  • Icon (Search): Affordance for text input                                  ║
 * ║  • Highlight: Match emphasis in suggestions                                  ║
 * ║  • Category Tags: Domain classification                                      ║
 * ║  • Hot Badge: Trending/popularity indicator                                  ║
 * ║                                                                              ║
 * ║  INTERACTION PATTERNS:                                                       ║
 * ║  • Type → Filter: Real-time suggestion filtering                             ║
 * ║  • Keyboard Navigation: Arrow keys + Enter for power users                   ║
 * ║  • Global Shortcut (⌘K): Quick access from anywhere                          ║
 * ║  • Recent Searches: Temporal navigation pattern                              ║
 * ║                                                                              ║
 * ║  SHNEIDERMAN'S MANTRA:                                                       ║
 * ║  "Overview first, zoom and filter, then details-on-demand"                   ║
 * ║  • Popular topics provide overview                                           ║
 * ║  • Typing filters the results                                                ║
 * ║  • Click navigates to details                                                ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const SEARCH_SUGGESTIONS = [
  { id: 'bst', text: 'Binary Search Trees', path: '/dsa/binary-search-tree', category: 'DSA', hot: true },
  { id: 'sort', text: 'Sorting Algorithms', path: '/dsa/sorting', category: 'DSA' },
  { id: 'graph', text: 'Graph Algorithms', path: '/dsa/graphs', category: 'DSA' },
  { id: 'vim', text: 'Vim Basics', path: '/tools/vim', category: 'Tools', hot: true },
  { id: 'git', text: 'Git Version Control', path: '/tools/git', category: 'Tools' },
  { id: 'calc', text: 'Calculus Fundamentals', path: '/math/calculus', category: 'Math' },
  { id: 'physics', text: 'Classical Mechanics', path: '/science/physics', category: 'Science' },
  { id: 'python', text: 'Python Programming', path: '/cs/python', category: 'Programming' },
  { id: 'ml', text: 'Machine Learning Basics', path: '/ai/ml-basics', category: 'AI' },
  { id: 'dp', text: 'Dynamic Programming', path: '/dsa/dynamic-programming', category: 'DSA' },
];

const RECENT_SEARCHES = [
  { text: 'Binary Search Trees', path: '/dsa/binary-search-tree' },
  { text: 'Vim modal editing', path: '/tools/vim' },
];

const SearchBar = ({ className = '' }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length > 0) {
      const filtered = SEARCH_SUGGESTIONS.filter(item =>
        item.text.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      );
      setSuggestions(filtered);
      setSelectedIndex(-1);
    } else {
      setSuggestions([]);
    }
  }, [query]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Enter' && selectedIndex >= 0) {
      e.preventDefault();
      navigate(suggestions[selectedIndex].path);
      setQuery('');
      setIsFocused(false);
    } else if (e.key === 'Escape') {
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  // Global keyboard shortcut
  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Search Input */}
      <div className={`relative transition-all duration-300 ${isFocused ? 'scale-105' : ''}`}>
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder="Search any topic... (⌘K)"
          className="w-full pl-12 pr-4 py-4 rounded-2xl text-base
                     bg-white/5 border border-white/10 text-white placeholder-gray-500
                     focus:outline-none focus:border-indigo-500/50 focus:bg-white/10
                     focus:ring-2 focus:ring-indigo-500/20 transition-all duration-300"
        />
        <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
          <kbd className="hidden sm:inline-flex items-center px-2 py-1 text-xs font-mono text-gray-500 bg-white/5 rounded border border-white/10">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 z-50
                       bg-[#1a1a24]/95 backdrop-blur-xl border border-white/10 
                       rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Suggestions */}
            {suggestions.length > 0 ? (
              <div className="p-2">
                <p className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Results
                </p>
                {suggestions.map((item, index) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => { setQuery(''); setIsFocused(false); }}
                    className={`flex items-center justify-between px-3 py-3 rounded-xl transition-all
                              ${selectedIndex === index ? 'bg-indigo-500/20 text-white' : 'text-gray-300 hover:bg-white/5'}`}
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-indigo-400" />
                      <span>{item.text}</span>
                      {item.hot && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-rose-500/20 text-rose-400 rounded-full">
                          HOT
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-500">{item.category}</span>
                  </Link>
                ))}
              </div>
            ) : query.length === 0 ? (
              <div className="p-4">
                {/* Recent Searches */}
                {RECENT_SEARCHES.length > 0 && (
                  <div className="mb-4">
                    <p className="px-2 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-3 h-3" /> Recent
                    </p>
                    {RECENT_SEARCHES.map((item, index) => (
                      <Link
                        key={index}
                        to={item.path}
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-all"
                      >
                        <Clock className="w-4 h-4" />
                        <span>{item.text}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Quick Access */}
                <div>
                  <p className="px-2 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider flex items-center gap-2">
                    <TrendingUp className="w-3 h-3" /> Popular Topics
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {SEARCH_SUGGESTIONS.filter(s => s.hot).map((item) => (
                      <Link
                        key={item.id}
                        to={item.path}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-all"
                      >
                        <ArrowRight className="w-3 h-3 text-indigo-400" />
                        <span className="text-sm">{item.text}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-gray-500">No results found for "{query}"</p>
                <p className="text-sm text-gray-600 mt-1">Try searching for a different topic</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;

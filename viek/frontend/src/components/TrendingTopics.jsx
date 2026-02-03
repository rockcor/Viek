import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Clock, Star, ArrowUpRight, Flame } from 'lucide-react';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                     TRENDING TOPICS COMPONENT                                ║
 * ║                       VI Type Documentation                                  ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  VI CATEGORY: DIAGRAM + IMAGE (Card-based Metrics Display)                   ║
 * ║  ─────────────────────────────────────────────────────────────────────────── ║
 * ║  Reference: Meyer (2008) - "Images can inspire, motivate or energize        ║
 * ║  the audience"; "Diagrams display relationships and reduce complexity"       ║
 * ║                                                                              ║
 * ║  AI4VIS TASKS:                                                               ║
 * ║  • Recommendation - Surface popular content to users                         ║
 * ║  • Assessment - Show quality metrics (ratings, learner counts)               ║
 * ║  • Mining - Aggregate trending data for display                              ║
 * ║                                                                              ║
 * ║  BURKHARD FRAMEWORK:                                                         ║
 * ║  • Function Type: Attention (catch interest), Motivation (social proof)      ║
 * ║  • Knowledge Type: Know-What (topic existence), Know-Why (why trending)      ║
 * ║  • Recipient Type: Individuals browsing for learning opportunities           ║
 * ║                                                                              ║
 * ║  VISUAL ENCODING:                                                            ║
 * ║  • Icon (emoji): Topic category quick recognition                            ║
 * ║  • Color: Domain association via semantic color palette                      ║
 * ║  • Trend Arrow: Direction of popularity change                               ║
 * ║  • Star Rating: Quality assessment                                           ║
 * ║  • User Count: Social proof via numbers                                      ║
 * ║  • Hot Badge: Binary popularity indicator                                    ║
 * ║  • Tags: Multi-dimensional categorization                                    ║
 * ║                                                                              ║
 * ║  INTERACTION PATTERNS:                                                       ║
 * ║  • Scan → Select: Visual browsing then click                                 ║
 * ║  • Hover → Preview: Card elevation and highlight                             ║
 * ║  • Staggered Animation: Sequential reveal creates visual rhythm              ║
 * ║                                                                              ║
 * ║  GAMIFICATION ELEMENTS:                                                      ║
 * ║  • Social Proof: "2,847 learners" creates belonging desire                   ║
 * ║  • Trending Badge: Creates urgency/FOMO                                      ║
 * ║  • Star Ratings: Quality validation                                          ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const TRENDING_TOPICS = [
  {
    id: 1,
    title: 'Arrays & Techniques',
    domain: 'Data Structures',
    path: '/dsa/arrays',
    learners: 4152,
    trend: '+35%',
    rating: 4.9,
    icon: '📦',
    color: '#f97316',
    description: 'Master binary search, two pointers, sliding window & more',
    tags: ['DSA', 'Essential', 'Interview'],
    isHot: true
  },
  {
    id: 2,
    title: 'Linked Lists',
    domain: 'Data Structures',
    path: '/dsa/linked-lists',
    learners: 3421,
    trend: '+29%',
    rating: 4.8,
    icon: '🔗',
    color: '#06b6d4',
    description: 'Build, traverse, and manipulate linked data structures',
    tags: ['DSA', 'Pointers', 'Interview'],
    isHot: true
  },
  {
    id: 3,
    title: 'Binary Search Trees',
    domain: 'Data Structures',
    path: '/dsa/binary-search-tree',
    learners: 2847,
    trend: '+24%',
    rating: 4.9,
    icon: '🌳',
    color: '#10b981',
    description: 'Master BST operations with interactive visualizations',
    tags: ['DSA', 'Trees', 'Interview'],
    isHot: true
  },
  {
    id: 4,
    title: 'Sorting Algorithms',
    domain: 'Algorithms',
    path: '/dsa/sorting-algorithms',
    learners: 3156,
    trend: '+28%',
    rating: 4.8,
    icon: '📊',
    color: '#22c55e',
    description: 'Compare Bubble, Quick, Merge & Insertion sort side-by-side',
    tags: ['DSA', 'Interview', 'Essential'],
  },
  {
    id: 5,
    title: 'Machine Learning Basics',
    domain: 'Artificial Intelligence',
    path: '/ml/neural-networks',
    learners: 3241,
    trend: '+32%',
    rating: 4.6,
    icon: '🤖',
    color: '#ec4899',
    description: 'Introduction to neural networks and deep learning',
    tags: ['AI', 'Python', 'Hot'],
  },
  {
    id: 6,
    title: 'System Design',
    domain: 'Architecture',
    path: '/systems/design',
    learners: 2156,
    trend: '+21%',
    rating: 4.9,
    icon: '🏗️',
    color: '#6366f1',
    description: 'Design scalable distributed systems',
    tags: ['Systems', 'Interview', 'Senior'],
  },
];

const TopicCard = ({ topic, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    <Link to={topic.path}>
      <div className="group relative glass-card-hover p-5 h-full">
        {/* Hot badge */}
        {topic.isHot && (
          <div className="absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 bg-rose-500 rounded-full text-xs font-bold text-white shadow-lg">
            <Flame className="w-3 h-3" />
            HOT
          </div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: `${topic.color}20` }}
          >
            {topic.icon}
          </div>
          <div className="flex items-center gap-1 text-emerald-400 text-sm font-medium">
            <TrendingUp className="w-3 h-3" />
            {topic.trend}
          </div>
        </div>

        {/* Content */}
        <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-indigo-400 transition-colors">
          {topic.title}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{topic.domain}</p>
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">{topic.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {topic.tags.map((tag) => (
            <span 
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-white/5 text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer stats */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {topic.learners.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              {topic.rating}
            </span>
          </div>
          <ArrowUpRight 
            className="w-4 h-4 text-gray-600 group-hover:text-indigo-400 
                       transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" 
          />
        </div>
      </div>
    </Link>
  </motion.div>
);

const TrendingTopics = () => {
  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-rose-500/20 to-orange-500/20">
              <Flame className="w-5 h-5 text-rose-400" />
            </div>
            Trending Now
          </h2>
          <p className="text-gray-500 mt-1">Most popular topics this week</p>
        </div>
        <Link 
          to="/explore"
          className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
        >
          View all
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TRENDING_TOPICS.map((topic, index) => (
          <TopicCard key={topic.id} topic={topic} index={index} />
        ))}
      </div>
    </section>
  );
};

export default TrendingTopics;

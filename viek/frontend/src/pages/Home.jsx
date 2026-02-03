import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Sparkles, ArrowRight, Github, BookOpen, 
  Zap, Users, Trophy, Brain, ChevronRight,
  PlayCircle, Layers, User, Shield
} from 'lucide-react';

import SearchBar from '../components/SearchBar';
import KnowledgeTreeOverview from '../components/KnowledgeTreeOverview';
import TrendingTopics from '../components/TrendingTopics';

const StatCard = ({ icon: Icon, value, label, color }) => (
  <motion.div 
    whileHover={{ y: -4 }}
    className="glass-card p-6 text-center"
  >
    <div 
      className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
      style={{ background: `${color}20` }}
    >
      <Icon className="w-6 h-6" style={{ color }} />
    </div>
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    <div className="text-sm text-gray-500">{label}</div>
  </motion.div>
);

const FeatureCard = ({ icon: Icon, title, description, gradient }) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.02 }}
    className="glass-card-hover p-6"
  >
    <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br ${gradient}`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const Home = () => {
  const stats = [
    { icon: BookOpen, value: '50+', label: 'Topics', color: '#6366f1' },
    { icon: Users, value: '10K+', label: 'Learners', color: '#22d3ee' },
    { icon: Trophy, value: '95%', label: 'Success Rate', color: '#f59e0b' },
    { icon: Brain, value: '3', label: 'Learning Modes', color: '#10b981' },
  ];

  const features = [
    {
      icon: PlayCircle,
      title: 'Animated Demonstrations',
      description: 'Watch step-by-step animations that break down complex concepts into digestible visual steps.',
      gradient: 'from-emerald-500 to-teal-600'
    },
    {
      icon: Zap,
      title: 'Interactive Playground',
      description: 'Build and experiment hands-on with real-time visualizations that respond to your input.',
      gradient: 'from-blue-500 to-cyan-600'
    },
    {
      icon: Trophy,
      title: 'Challenge Mode',
      description: 'Test your skills with gamified challenges, compete on leaderboards, and earn achievements.',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      icon: Layers,
      title: 'Arena Voting',
      description: 'Compare approaches and vote for your favorite. Help discover what works best for learning.',
      gradient: 'from-orange-500 to-rose-600'
    },
  ];

  return (
    <div className="min-h-screen mesh-gradient">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <span className="text-xl font-bold text-white">V</span>
            </div>
            <span className="text-xl font-bold text-white">VieK</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link to="/explore" className="text-gray-400 hover:text-white transition-colors">Explore</Link>
            <Link to="/arena" className="text-gray-400 hover:text-white transition-colors">Arena</Link>
            <a href="http://localhost:8000/progress" className="text-gray-400 hover:text-white transition-colors">Progress</a>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/viek"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <Github className="w-5 h-5 text-gray-400" />
            </a>
            <Link to="/profile" className="p-2 rounded-lg hover:bg-white/5 transition-colors flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
                K
              </div>
              <span className="text-gray-400 text-sm hidden lg:block">Lv.12</span>
            </Link>
            <Link to="/dsa/binary-search-tree" className="btn-primary text-sm py-2">
              Start Learning
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span>Visualize & Interactize Every Knowledge</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Master Any Topic</span>
              <br />
              <span className="text-gradient glow-text">Through Play</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              Interactive visualizations that transform complex knowledge into 
              engaging, gamified learning experiences. Choose your style, learn at your pace.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <SearchBar />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/dsa/binary-search-tree" className="btn-primary flex items-center gap-2">
                Start Learning
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/explore" className="btn-secondary flex items-center gap-2">
                Explore All Topics
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
          >
            {stats.map((stat, i) => (
              <StatCard key={i} {...stat} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Knowledge Tree Overview */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-white mb-3">
              Explore Human Knowledge
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Navigate through interconnected domains. Click any topic to start learning.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8"
          >
            <KnowledgeTreeOverview />
          </motion.div>
        </div>
      </section>

      {/* Trending Topics */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <TrendingTopics />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-3">
              Three Ways to Learn
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Different people learn differently. Find your optimal approach.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center relative overflow-hidden"
          >
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-6">
                Why VieK?
              </h2>
              <div className="text-lg text-gray-300 space-y-4 leading-relaxed">
                <p>
                  <span className="text-white font-semibold">Learning should feel like play.</span>{' '}
                  We transform dense textbooks and boring lectures into interactive experiences 
                  that engage your curiosity and reward your progress.
                </p>
                <p>
                  Think of it as{' '}
                  <span className="text-emerald-400 font-semibold">Duolingo</span> +{' '}
                  <span className="text-cyan-400 font-semibold">Explorable Explanations</span> +{' '}
                  <span className="text-purple-400 font-semibold">LLM Arena</span>{' '}
                  for all human knowledge.
                </p>
              </div>
              
              <div className="mt-8">
                <Link to="/dsa/binary-search-tree" className="btn-primary inline-flex items-center gap-2">
                  Try It Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-sm font-bold text-white">V</span>
              </div>
              <span className="text-gray-400">VieK - Open Source Learning Platform</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="http://localhost:8000/progress" className="hover:text-white transition-colors">
                Development Progress
              </a>
              <a href="http://localhost:8000/docs" className="hover:text-white transition-colors">
                API Docs
              </a>
              <a href="https://github.com/viek" className="hover:text-white transition-colors flex items-center gap-1">
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

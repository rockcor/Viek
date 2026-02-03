/**
 * @fileoverview User Profile Page - RPG-style Knowledge Portrait
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: DIAGRAM + IMAGE + INTERACTIVE VISUALIZATION
 * 
 * AI4VIS Tasks:
 * - Assessment: Progress visualization
 * - Mining: Achievement patterns
 * 
 * Burkhard Framework:
 * - Function: Motivation, Identity
 * - Knowledge: Meta-knowledge (what user knows)
 * 
 * Gamification:
 * - Endowment Effect: "Your" equipped knowledge
 * - Serotonin: Level, titles, achievements
 * - Progress Bars: Visual mastery indicators
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft,
  Shield,
  Sword,
  Crown,
  Star,
  Zap,
  Trophy,
  Flame,
  Target,
  BookOpen,
  Brain,
  GitBranch,
  Code2,
  Cpu,
  Database,
  Globe,
  Lock,
  ChevronRight,
  Award,
  TrendingUp,
  Users,
  Calendar
} from 'lucide-react';

// Mock user data - would come from API
const USER_DATA = {
  username: 'KnowledgeSeeker',
  title: 'Algorithm Apprentice',
  level: 12,
  xp: 4850,
  xpToNextLevel: 6000,
  points: 2340,
  streak: 15,
  joinDate: '2025-11-15',
  stats: {
    topicsLearned: 8,
    challengesCompleted: 47,
    arenaWins: 23,
    aiBattlesWon: 3,
    totalXP: 12450
  }
};

// Knowledge Equipment - Equipped skills
const EQUIPPED_KNOWLEDGE = [
  {
    slot: 'head',
    name: 'Algorithmic Thinking',
    icon: Brain,
    level: 3,
    maxLevel: 5,
    color: 'from-purple-500 to-indigo-500',
    bonus: '+15% problem decomposition'
  },
  {
    slot: 'body',
    name: 'Data Structure Mastery',
    icon: GitBranch,
    level: 2,
    maxLevel: 5,
    color: 'from-cyan-500 to-blue-500',
    bonus: 'Access to advanced challenges'
  },
  {
    slot: 'hands',
    name: 'BST Operations',
    icon: Code2,
    level: 4,
    maxLevel: 5,
    color: 'from-green-500 to-emerald-500',
    bonus: 'Can challenge AI on BST'
  },
  {
    slot: 'weapon',
    name: 'Sorting Algorithms',
    icon: TrendingUp,
    level: 2,
    maxLevel: 5,
    color: 'from-orange-500 to-red-500',
    bonus: '+20% XP on sorting topics'
  },
  {
    slot: 'accessory',
    name: 'Math Foundations',
    icon: Target,
    level: 1,
    maxLevel: 5,
    color: 'from-pink-500 to-rose-500',
    bonus: 'Unlock math-heavy topics'
  }
];

// Skill Trees / Knowledge Domains
const SKILL_TREES = [
  {
    id: 'dsa',
    name: 'DSA Master',
    icon: GitBranch,
    color: 'purple',
    progress: 3,
    total: 8,
    skills: [
      { name: 'Arrays', mastered: true },
      { name: 'Linked Lists', mastered: true },
      { name: 'BST', mastered: true },
      { name: 'Sorting', mastered: false, inProgress: true },
      { name: 'Graphs', mastered: false },
      { name: 'DP', mastered: false },
      { name: 'Heap', mastered: false },
      { name: 'Hash Tables', mastered: false }
    ]
  },
  {
    id: 'systems',
    name: 'System Sage',
    icon: Cpu,
    color: 'cyan',
    progress: 1,
    total: 5,
    skills: [
      { name: 'OS Basics', mastered: true },
      { name: 'Memory', mastered: false, inProgress: true },
      { name: 'Processes', mastered: false },
      { name: 'Networks', mastered: false },
      { name: 'Databases', mastered: false }
    ]
  },
  {
    id: 'ml',
    name: 'ML Pioneer',
    icon: Brain,
    color: 'pink',
    progress: 0,
    total: 6,
    locked: true,
    skills: [
      { name: 'Linear Algebra', mastered: false },
      { name: 'Statistics', mastered: false },
      { name: 'Neural Networks', mastered: false },
      { name: 'Deep Learning', mastered: false },
      { name: 'NLP', mastered: false },
      { name: 'Computer Vision', mastered: false }
    ]
  }
];

// Achievements
const ACHIEVEMENTS = [
  { id: 'first_topic', name: 'First Steps', description: 'Complete your first topic', icon: BookOpen, earned: true },
  { id: 'streak_7', name: 'Week Warrior', description: '7-day learning streak', icon: Flame, earned: true },
  { id: 'streak_30', name: 'Monthly Master', description: '30-day learning streak', icon: Calendar, earned: false },
  { id: 'arena_10', name: 'Arena Fighter', description: 'Win 10 arena matches', icon: Sword, earned: true },
  { id: 'beat_ai', name: 'AI Challenger', description: 'Beat AI in a challenge', icon: Cpu, earned: true },
  { id: 'perfect_score', name: 'Perfectionist', description: 'Perfect score on a challenge', icon: Star, earned: true },
  { id: 'contributor', name: 'Community Voice', description: 'Write 5 reviews', icon: Users, earned: false },
  { id: 'pioneer', name: 'Knowledge Pioneer', description: 'Propose accepted question', icon: Crown, earned: false, rare: true }
];

// Level titles
const LEVEL_TITLES = [
  { level: 1, title: 'Novice Learner' },
  { level: 5, title: 'Knowledge Seeker' },
  { level: 10, title: 'Skill Collector' },
  { level: 20, title: 'Pattern Master' },
  { level: 35, title: 'Knowledge Warrior' },
  { level: 50, title: 'Frontier Explorer' },
  { level: 75, title: 'Boundary Pusher' },
  { level: 100, title: 'Knowledge Pioneer' }
];

function EquipmentSlot({ equipment, isSelected, onClick }) {
  const Icon = equipment.icon;
  const progress = (equipment.level / equipment.maxLevel) * 100;
  
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative p-4 rounded-xl border transition-all ${
        isSelected 
          ? 'bg-white/10 border-purple-500' 
          : 'bg-white/5 border-white/10 hover:border-white/20'
      }`}
    >
      <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${equipment.color} flex items-center justify-center mb-3`}>
        <Icon size={24} className="text-white" />
      </div>
      
      <h4 className="font-medium text-sm mb-1">{equipment.name}</h4>
      
      <div className="flex items-center gap-1 mb-2">
        {Array.from({ length: equipment.maxLevel }).map((_, i) => (
          <div 
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < equipment.level ? 'bg-yellow-400' : 'bg-white/20'
            }`}
          />
        ))}
      </div>
      
      <p className="text-xs text-gray-500">{equipment.bonus}</p>
      
      <span className="absolute top-2 right-2 text-xs text-gray-400 uppercase">
        {equipment.slot}
      </span>
    </motion.button>
  );
}

function SkillTreeCard({ tree }) {
  const Icon = tree.icon;
  const progress = (tree.progress / tree.total) * 100;
  const colorClasses = {
    purple: 'from-purple-500 to-indigo-500 border-purple-500/30',
    cyan: 'from-cyan-500 to-blue-500 border-cyan-500/30',
    pink: 'from-pink-500 to-rose-500 border-pink-500/30'
  };
  
  return (
    <motion.div
      whileHover={{ scale: tree.locked ? 1 : 1.02 }}
      className={`relative p-4 rounded-xl bg-white/5 border border-white/10 ${
        tree.locked ? 'opacity-60' : ''
      }`}
    >
      {tree.locked && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-950/50 rounded-xl">
          <Lock size={32} className="text-gray-500" />
        </div>
      )}
      
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[tree.color].split(' ')[0]} ${colorClasses[tree.color].split(' ')[1]} flex items-center justify-center`}>
          <Icon size={20} className="text-white" />
        </div>
        <div>
          <h4 className="font-medium">{tree.name}</h4>
          <p className="text-xs text-gray-400">{tree.progress}/{tree.total} skills</p>
        </div>
      </div>
      
      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
        <div 
          className={`h-full bg-gradient-to-r ${colorClasses[tree.color].split(' ')[0]} ${colorClasses[tree.color].split(' ')[1]} rounded-full transition-all`}
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="flex flex-wrap gap-1">
        {tree.skills.map((skill, i) => (
          <span 
            key={i}
            className={`px-2 py-0.5 rounded text-xs ${
              skill.mastered 
                ? 'bg-green-500/20 text-green-400' 
                : skill.inProgress
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-white/5 text-gray-500'
            }`}
          >
            {skill.name}
          </span>
        ))}
      </div>
      
      {progress === 100 && (
        <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br ${colorClasses[tree.color].split(' ')[0]} ${colorClasses[tree.color].split(' ')[1]} flex items-center justify-center`}>
          <Trophy size={16} className="text-white" />
        </div>
      )}
    </motion.div>
  );
}

function AchievementBadge({ achievement }) {
  const Icon = achievement.icon;
  
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`relative flex flex-col items-center p-3 rounded-xl ${
        achievement.earned 
          ? 'bg-white/5' 
          : 'bg-white/[0.02] opacity-40'
      }`}
      title={achievement.description}
    >
      <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
        achievement.earned
          ? achievement.rare 
            ? 'bg-gradient-to-br from-yellow-400 to-orange-500'
            : 'bg-gradient-to-br from-purple-500 to-pink-500'
          : 'bg-white/10'
      }`}>
        <Icon size={24} className={achievement.earned ? 'text-white' : 'text-gray-500'} />
      </div>
      <span className="text-xs text-center">{achievement.name}</span>
      
      {achievement.rare && achievement.earned && (
        <Star size={12} className="absolute top-1 right-1 text-yellow-400 fill-yellow-400" />
      )}
    </motion.div>
  );
}

export default function UserProfile() {
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [activeTab, setActiveTab] = useState('equipment');
  
  const xpProgress = (USER_DATA.xp / USER_DATA.xpToNextLevel) * 100;
  
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-400">
              <Zap size={16} />
              <span className="font-bold">{USER_DATA.stats.totalXP.toLocaleString()} XP</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-yellow-500/20 text-yellow-400">
              <Star size={16} />
              <span className="font-bold">{USER_DATA.points.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </header>
      
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 via-indigo-900/20 to-pink-900/30 border border-white/10 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-500 rounded-full blur-3xl" />
            </div>
            
            <div className="relative flex items-center gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-4xl font-bold">
                  {USER_DATA.username[0]}
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-sm font-bold text-gray-900">
                  {USER_DATA.level}
                </div>
              </div>
              
              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl font-bold">{USER_DATA.username}</h1>
                  <span className="px-2 py-0.5 rounded-full text-xs bg-purple-500/20 text-purple-400">
                    {USER_DATA.title}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <Flame size={14} className="text-orange-400" />
                    {USER_DATA.streak} day streak
                  </span>
                  <span>Member since {USER_DATA.joinDate}</span>
                </div>
                
                {/* XP Bar */}
                <div className="max-w-md">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">Level {USER_DATA.level}</span>
                    <span className="text-purple-400">{USER_DATA.xp.toLocaleString()} / {USER_DATA.xpToNextLevel.toLocaleString()} XP</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${xpProgress}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="text-2xl font-bold text-cyan-400">{USER_DATA.stats.topicsLearned}</div>
                  <div className="text-xs text-gray-400">Topics</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="text-2xl font-bold text-green-400">{USER_DATA.stats.challengesCompleted}</div>
                  <div className="text-xs text-gray-400">Challenges</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="text-2xl font-bold text-pink-400">{USER_DATA.stats.arenaWins}</div>
                  <div className="text-xs text-gray-400">Arena Wins</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="text-2xl font-bold text-yellow-400">{USER_DATA.stats.aiBattlesWon}</div>
                  <div className="text-xs text-gray-400">AI Battles</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'equipment', label: 'Equipment', icon: Shield },
            { id: 'skills', label: 'Skill Trees', icon: GitBranch },
            { id: 'achievements', label: 'Achievements', icon: Trophy }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-transparent'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>
        
        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'equipment' && (
            <motion.div
              key="equipment"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Shield size={24} className="text-purple-400" />
                Knowledge Equipment
              </h2>
              <p className="text-gray-400 mb-6">
                Your mastered knowledge grants abilities and unlocks advanced content.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {EQUIPPED_KNOWLEDGE.map(equipment => (
                  <EquipmentSlot
                    key={equipment.slot}
                    equipment={equipment}
                    isSelected={selectedEquipment === equipment.slot}
                    onClick={() => setSelectedEquipment(
                      selectedEquipment === equipment.slot ? null : equipment.slot
                    )}
                  />
                ))}
              </div>
              
              {/* Equipment Detail */}
              {selectedEquipment && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20"
                >
                  <h4 className="font-medium mb-2">Equipment Details</h4>
                  <p className="text-sm text-gray-400">
                    Level up this knowledge by completing more challenges and mastering related topics.
                  </p>
                  <Link
                    to="/dsa/binary-search-tree"
                    className="inline-flex items-center gap-1 mt-2 text-sm text-purple-400 hover:text-purple-300"
                  >
                    Continue Learning <ChevronRight size={16} />
                  </Link>
                </motion.div>
              )}
            </motion.div>
          )}
          
          {activeTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <GitBranch size={24} className="text-cyan-400" />
                Skill Trees
              </h2>
              <p className="text-gray-400 mb-6">
                Complete skill trees to unlock set bonuses and advanced features.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {SKILL_TREES.map(tree => (
                  <SkillTreeCard key={tree.id} tree={tree} />
                ))}
              </div>
              
              {/* Set Bonuses */}
              <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/10">
                <h3 className="font-medium mb-3 flex items-center gap-2">
                  <Award size={18} className="text-yellow-400" />
                  Set Bonuses
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                    <span>DSA Master (3/8)</span>
                    <span className="text-gray-400">+10% XP on algorithm topics</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-white/5 opacity-50">
                    <span>DSA Master (8/8)</span>
                    <span className="text-gray-400">Unlock "AI Battle: Algorithms"</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          
          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Trophy size={24} className="text-yellow-400" />
                Achievements
              </h2>
              <p className="text-gray-400 mb-6">
                Earn badges by completing milestones. Rare achievements grant special titles!
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                {ACHIEVEMENTS.map(achievement => (
                  <AchievementBadge key={achievement.id} achievement={achievement} />
                ))}
              </div>
              
              <div className="mt-6 text-center text-sm text-gray-400">
                {ACHIEVEMENTS.filter(a => a.earned).length} / {ACHIEVEMENTS.length} achievements unlocked
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

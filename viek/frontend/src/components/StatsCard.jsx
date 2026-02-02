import React from 'react';
import { motion } from 'framer-motion';

/**
 * StatsCard Component
 * 
 * Displays user statistics with animated counters.
 * Used for showing progress, scores, and achievements.
 */
const StatsCard = ({ 
  stats, 
  gradient = 'from-purple-500 to-pink-500', 
  title = 'Your Progress',
  className = '' 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className={`bg-gradient-to-br ${gradient} rounded-2xl shadow-lg p-6 text-white ${className}`}
    >
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <div className="space-y-3">
        {stats.map((stat, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-white/80">{stat.label}</span>
            <motion.span 
              className="text-2xl font-bold"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1, type: 'spring' }}
            >
              {stat.value}
            </motion.span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default StatsCard;

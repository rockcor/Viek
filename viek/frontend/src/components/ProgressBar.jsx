import React from 'react';
import { motion } from 'framer-motion';

/**
 * ProgressBar Component
 * 
 * A reusable progress bar with optional milestones and animated fill.
 * Uses the VieK design system colors and animations.
 */
const ProgressBar = ({ 
  value = 0, 
  milestones = [], 
  className = '',
  showLabel = true,
  size = 'md',
  color = 'primary'
}) => {
  const sizes = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4'
  };

  const colors = {
    primary: 'from-primary-500 to-primary-600',
    success: 'from-green-500 to-emerald-600',
    warning: 'from-amber-500 to-orange-600',
    purple: 'from-purple-500 to-violet-600'
  };

  return (
    <div className={`space-y-2 ${className}`}>
      {showLabel && (
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span className="font-semibold">{Math.round(value)}%</span>
        </div>
      )}
      
      <div className={`w-full bg-gray-200 rounded-full ${sizes[size]} overflow-hidden relative`}>
        {/* Milestone markers */}
        {milestones.map((milestone, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0 w-0.5 bg-gray-400 z-10"
            style={{ left: `${milestone}%` }}
          />
        ))}
        
        {/* Progress fill */}
        <motion.div
          className={`h-full bg-gradient-to-r ${colors[color]} rounded-full`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      
      {/* Milestone labels */}
      {milestones.length > 0 && (
        <div className="flex justify-between text-xs text-gray-500">
          {milestones.map((milestone, i) => (
            <span 
              key={i} 
              className={value >= milestone ? 'text-primary-600 font-semibold' : ''}
              style={{ marginLeft: i === 0 ? 0 : 'auto' }}
            >
              {milestone}%
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;

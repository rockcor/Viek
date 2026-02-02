import React from 'react';
import { motion } from 'framer-motion';

/**
 * Card Component
 * 
 * Reusable card container with optional entrance animation.
 * Follows VieK design system for shadows and border radius.
 */
const Card = ({ 
  children, 
  className = '',
  animate = true,
  delay = 0,
  padding = 'default',
  hover = false
}) => {
  const paddingSizes = {
    none: '',
    sm: 'p-4',
    default: 'p-8',
    lg: 'p-12'
  };

  const hoverStyles = hover 
    ? 'hover:shadow-2xl transform hover:-translate-y-1 transition duration-300 cursor-pointer' 
    : '';

  const baseStyles = `bg-white rounded-2xl shadow-xl ${paddingSizes[padding]} ${hoverStyles}`;
  
  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: 'easeOut' }}
        className={`${baseStyles} ${className}`}
      >
        {children}
      </motion.div>
    );
  }
  
  return (
    <div className={`${baseStyles} ${className}`}>
      {children}
    </div>
  );
};

export default Card;

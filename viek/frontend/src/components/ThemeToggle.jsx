/**
 * @fileoverview Theme Toggle Component
 * 
 * A floating button to toggle between light and dark modes.
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme, isDark } = useTheme();
  
  return (
    <motion.button
      onClick={toggleTheme}
      className={`p-3 rounded-full transition-all shadow-lg ${
        isDark 
          ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400 border border-white/10' 
          : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 shadow-md'
      } ${className}`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </motion.div>
    </motion.button>
  );
}

// Fixed position version for global use
export function FloatingThemeToggle() {
  const { isDark } = useTheme();
  
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <ThemeToggle />
    </div>
  );
}

/**
 * @fileoverview Theme Context for Light/Dark Mode
 * 
 * Provides global theme state and toggle functionality.
 * Persists preference to localStorage.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const THEMES = {
  dark: {
    name: 'dark',
    colors: {
      // Backgrounds
      bg: 'bg-gray-950',
      bgSecondary: 'bg-gray-900',
      bgTertiary: 'bg-gray-800',
      bgCard: 'bg-white/5',
      bgCardHover: 'bg-white/10',
      bgInput: 'bg-gray-800',
      bgSelect: 'bg-gray-800',
      
      // Text
      text: 'text-white',
      textSecondary: 'text-gray-300',
      textTertiary: 'text-gray-400',
      textMuted: 'text-gray-500',
      
      // Borders
      border: 'border-white/10',
      borderHover: 'border-white/20',
      
      // Interactive
      selectOption: 'bg-gray-800 text-white',
      inputText: 'text-white placeholder-gray-500',
      
      // Accents (same in both modes)
      primary: 'text-cyan-400',
      primaryBg: 'bg-cyan-500',
      success: 'text-green-400',
      successBg: 'bg-green-500',
      warning: 'text-amber-400',
      warningBg: 'bg-amber-500',
      error: 'text-red-400',
      errorBg: 'bg-red-500',
    }
  },
  light: {
    name: 'light',
    colors: {
      // Backgrounds
      bg: 'bg-gray-50',
      bgSecondary: 'bg-white',
      bgTertiary: 'bg-gray-100',
      bgCard: 'bg-white',
      bgCardHover: 'bg-gray-50',
      bgInput: 'bg-white',
      bgSelect: 'bg-white',
      
      // Text
      text: 'text-gray-900',
      textSecondary: 'text-gray-700',
      textTertiary: 'text-gray-600',
      textMuted: 'text-gray-500',
      
      // Borders
      border: 'border-gray-200',
      borderHover: 'border-gray-300',
      
      // Interactive
      selectOption: 'bg-white text-gray-900',
      inputText: 'text-gray-900 placeholder-gray-400',
      
      // Accents (same in both modes)
      primary: 'text-cyan-600',
      primaryBg: 'bg-cyan-500',
      success: 'text-green-600',
      successBg: 'bg-green-500',
      warning: 'text-amber-600',
      warningBg: 'bg-amber-500',
      error: 'text-red-600',
      errorBg: 'bg-red-500',
    }
  }
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first
    const saved = localStorage.getItem('viek-theme');
    if (saved && THEMES[saved]) return saved;
    
    // Check system preference
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    
    return 'dark';
  });
  
  useEffect(() => {
    localStorage.setItem('viek-theme', theme);
    
    // Update document class for global CSS
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    
    // Update meta theme-color
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#030712' : '#f9fafb');
    }
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };
  
  const value = {
    theme,
    setTheme,
    toggleTheme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
    colors: THEMES[theme].colors,
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export default ThemeContext;

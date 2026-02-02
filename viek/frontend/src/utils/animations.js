/**
 * Standard Animation Variants for Framer Motion
 * 
 * Use these variants consistently across all topics
 * to maintain a cohesive feel throughout VieK.
 */

// Standard page entrance
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

// Simple fade
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3 }
};

// Scale in (good for modals, cards)
export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
  transition: { duration: 0.2, ease: 'easeOut' }
};

// Slide from left
export const slideInFromLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

// Slide from right
export const slideInFromRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

// Stagger children container
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Stagger item
export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

// Pop effect (for success feedback)
export const pop = {
  initial: { scale: 0 },
  animate: { 
    scale: [0, 1.2, 1],
    transition: { duration: 0.4, ease: [0.68, -0.55, 0.265, 1.55] }
  }
};

// Shake effect (for error feedback)
export const shake = {
  animate: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  }
};

// Pulse effect
export const pulse = {
  animate: {
    scale: [1, 1.05, 1],
    transition: { duration: 0.3 }
  }
};

// Spring configuration for bouncy animations
export const springConfig = {
  type: 'spring',
  stiffness: 300,
  damping: 20
};

// Playful bouncy easing
export const bouncyEase = [0.68, -0.55, 0.265, 1.55];

/**
 * Animation duration constants
 * Use these for consistent timing across the app
 */
export const DURATIONS = {
  fast: 0.15,      // Quick interactions (hover, click)
  normal: 0.2,     // UI state changes (tabs, toggles)
  slow: 0.3,       // Content transitions (panels, modals)
  demo: 0.5,       // Demonstrations (algorithm steps)
  celebration: 2   // Celebrations (confetti, success)
};

/**
 * Create staggered animation delay
 * @param {number} index - Item index
 * @param {number} stagger - Delay between items
 */
export const staggerDelay = (index, stagger = 0.1) => index * stagger;

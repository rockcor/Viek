import { useEffect, useCallback } from 'react';

/**
 * useKeyboardShortcuts Hook
 * 
 * Register keyboard shortcuts for visualizations.
 * Automatically ignores shortcuts when user is typing in inputs.
 * 
 * Usage:
 * useKeyboardShortcuts({
 *   ' ': togglePlay,        // Space
 *   'ArrowRight': stepForward,
 *   'ArrowLeft': stepBackward,
 *   'r': reset
 * });
 */
export const useKeyboardShortcuts = (shortcuts, enabled = true) => {
  const handleKeyPress = useCallback((event) => {
    // Don't trigger if user is typing in an input
    const tagName = event.target.tagName.toLowerCase();
    if (tagName === 'input' || tagName === 'textarea' || event.target.isContentEditable) {
      return;
    }
    
    const key = event.key;
    const code = event.code;
    
    // Check for the shortcut
    const shortcut = shortcuts[key] || shortcuts[code];
    
    if (shortcut && typeof shortcut === 'function') {
      event.preventDefault();
      shortcut(event);
    }
  }, [shortcuts]);

  useEffect(() => {
    if (!enabled) return;
    
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress, enabled]);
};

export default useKeyboardShortcuts;

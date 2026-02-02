import React from 'react';

/**
 * KeyboardShortcuts Component
 * 
 * Displays a list of keyboard shortcuts for the current visualization.
 * Consistent styling across all topics.
 */
const KeyboardShortcuts = ({ shortcuts, className = '' }) => {
  return (
    <div className={`bg-gray-100 rounded-2xl p-6 ${className}`}>
      <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>⌨️</span>
        <span>Keyboard Shortcuts</span>
      </h4>
      <div className="space-y-2 text-sm text-gray-600">
        {shortcuts.map((shortcut, index) => (
          <div key={index} className="flex justify-between items-center">
            <span>{shortcut.action}</span>
            <kbd className="px-2 py-1 bg-white rounded shadow text-xs font-mono">
              {shortcut.key}
            </kbd>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeyboardShortcuts;

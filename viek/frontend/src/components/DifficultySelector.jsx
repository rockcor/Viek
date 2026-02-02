import React from 'react';

/**
 * DifficultySelector Component
 * 
 * Allows users to select difficulty level for challenges.
 * Consistent styling across all topics.
 */
const DifficultySelector = ({ value, onChange, className = '' }) => {
  const levels = [
    { id: 'easy', label: 'Easy', color: 'green' },
    { id: 'medium', label: 'Medium', color: 'yellow' },
    { id: 'hard', label: 'Hard', color: 'red' }
  ];
  
  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-lg font-bold text-gray-800 mb-4">Difficulty</h3>
      <div className="flex gap-3">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => onChange(level.id)}
            className={`flex-1 py-3 rounded-xl font-semibold transition duration-200 ${
              value === level.id
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            aria-pressed={value === level.id}
          >
            {level.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DifficultySelector;

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useTheme } from './contexts/ThemeContext';

// Pages
import Home from './pages/Home';
import TopicPage from './pages/TopicPage';
import UserProfile from './pages/UserProfile';
import Arena from './components/Arena';

// Domain Pages - DSA
import BinarySearchTree from './domains/dsa/binary-search-tree/BinarySearchTree';
import SortingAlgorithms from './domains/dsa/sorting-algorithms/SortingAlgorithms';
import LinkedLists from './domains/dsa/linked-lists/LinkedLists';
import Arrays from './domains/dsa/arrays/Arrays';

function App() {
  const { isDark } = useTheme();
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gray-950 text-white' 
        : 'bg-gray-50 text-gray-900'
    }`}>
      <AnimatePresence mode="wait">
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />
          
          {/* User Profile */}
          <Route path="/profile" element={<UserProfile />} />
          
          {/* Arena */}
          <Route path="/arena/:domain/:topic" element={<Arena />} />
          
          {/* DSA Domain */}
          <Route path="/dsa/binary-search-tree" element={<BinarySearchTree />} />
          <Route path="/dsa/sorting-algorithms" element={<SortingAlgorithms />} />
          <Route path="/dsa/linked-lists" element={<LinkedLists />} />
          <Route path="/dsa/arrays" element={<Arrays />} />
          
          {/* Generic Topic Route */}
          <Route path="/:domain/:topic" element={<TopicPage />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;

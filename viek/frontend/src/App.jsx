import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Pages
import Home from './pages/Home';
import TopicPage from './pages/TopicPage';
import UserProfile from './pages/UserProfile';
import Arena from './components/Arena';

// Domain Pages - DSA
import BinarySearchTree from './domains/dsa/binary-search-tree/BinarySearchTree';
import SortingAlgorithms from './domains/dsa/sorting-algorithms/SortingAlgorithms';

function App() {
  return (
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
        
        {/* Generic Topic Route */}
        <Route path="/:domain/:topic" element={<TopicPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;

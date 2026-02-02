import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Pages
import Home from './pages/Home';
import TopicPage from './pages/TopicPage';
import Arena from './components/Arena';

// Domain Pages
import BinarySearchTree from './domains/dsa/binary-search-tree/BinarySearchTree';

function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />
        
        {/* Arena */}
        <Route path="/arena/:domain/:topic" element={<Arena />} />
        
        {/* DSA Domain */}
        <Route path="/dsa/binary-search-tree" element={<BinarySearchTree />} />
        
        {/* Generic Topic Route */}
        <Route path="/:domain/:topic" element={<TopicPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;

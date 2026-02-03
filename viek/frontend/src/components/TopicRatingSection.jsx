/**
 * @fileoverview Universal Topic Rating Section
 * Wrapper component to easily add ratings to any topic page
 */

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import RatingSystem from './RatingSystem';

export default function TopicRatingSection({ topicId, topicName }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mt-12 pb-12"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <MessageSquare className="w-6 h-6 text-purple-400" />
          Rate This Module
        </h2>
        <RatingSystem 
          topicId={topicId}
          topicName={topicName}
        />
      </div>
    </motion.div>
  );
}

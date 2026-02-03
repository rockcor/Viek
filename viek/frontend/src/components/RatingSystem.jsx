/**
 * @fileoverview Rating System Component - Module Feedback
 * 
 * VI TYPE DOCUMENTATION
 * =====================
 * VI Category: INTERACTIVE VISUALIZATION - Feedback Collection
 * 
 * AI4VIS Tasks:
 * - Assessment: Community quality evaluation
 * - Mining: Aggregate rating insights
 * 
 * Gamification:
 * - Social Proof: Average ratings, review counts
 * - Contribution: Users earn points for reviews
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  Send,
  User,
  ChevronDown,
  ChevronUp,
  Sparkles
} from 'lucide-react';

// Mock data - would come from API in production
const MOCK_REVIEWS = [
  {
    id: 1,
    user: 'AlgoMaster',
    avatar: 'A',
    rating: 5,
    comment: 'Excellent visualization! The animations really helped me understand how BST operations work step by step.',
    date: '2026-01-28',
    helpful: 24
  },
  {
    id: 2,
    user: 'CodeLearner',
    avatar: 'C',
    rating: 4,
    comment: 'Great interactive playground. Would love to see more edge cases covered in the challenges.',
    date: '2026-01-25',
    helpful: 18
  },
  {
    id: 3,
    user: 'TreeHugger',
    avatar: 'T',
    rating: 5,
    comment: 'The challenge mode is addictive! Helped me prepare for my coding interviews.',
    date: '2026-01-22',
    helpful: 31
  }
];

function StarRating({ rating, onRate, size = 24, readonly = false }) {
  const [hovered, setHovered] = useState(0);
  
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onClick={() => !readonly && onRate?.(star)}
          onMouseEnter={() => !readonly && setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          disabled={readonly}
          className={`transition-transform ${readonly ? '' : 'hover:scale-110'}`}
        >
          <Star
            size={size}
            className={`transition-colors ${
              star <= (hovered || rating)
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-gray-600'
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function ReviewCard({ review, onHelpful }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 rounded-xl bg-white/5 border border-white/10"
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-sm">
          {review.avatar}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="font-medium">{review.user}</span>
              <span className="text-xs text-gray-500 ml-2">{review.date}</span>
            </div>
            <StarRating rating={review.rating} readonly size={16} />
          </div>
          
          <p className="text-sm text-gray-300 mb-3">{review.comment}</p>
          
          <button
            onClick={() => onHelpful(review.id)}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-purple-400 transition-colors"
          >
            <ThumbsUp size={14} />
            <span>Helpful ({review.helpful})</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function RatingSystem({ 
  topicId = 'binary-search-tree',
  topicName = 'Binary Search Trees',
  initialRating = 4.7,
  totalReviews = 234
}) {
  const [userRating, setUserRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [averageRating, setAverageRating] = useState(initialRating);
  const [reviewCount, setReviewCount] = useState(totalReviews);
  
  const handleSubmitReview = async () => {
    if (userRating === 0) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newReview = {
      id: Date.now(),
      user: 'You',
      avatar: 'Y',
      rating: userRating,
      comment: comment || 'No comment provided',
      date: new Date().toISOString().split('T')[0],
      helpful: 0
    };
    
    setReviews([newReview, ...reviews]);
    setReviewCount(prev => prev + 1);
    
    // Recalculate average (simplified)
    const newAvg = ((averageRating * (reviewCount)) + userRating) / (reviewCount + 1);
    setAverageRating(Number(newAvg.toFixed(1)));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setUserRating(0);
    setComment('');
  };
  
  const handleHelpful = (reviewId) => {
    setReviews(reviews.map(r => 
      r.id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
    ));
  };
  
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3);
  
  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10">
        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-5xl font-bold text-white mb-1">{averageRating}</div>
            <StarRating rating={Math.round(averageRating)} readonly size={20} />
            <div className="text-sm text-gray-400 mt-1">{reviewCount} reviews</div>
          </div>
          
          <div className="flex-1 space-y-2">
            {[5, 4, 3, 2, 1].map(star => {
              const count = reviews.filter(r => r.rating === star).length;
              const percentage = (count / reviews.length) * 100 || 0;
              
              return (
                <div key={star} className="flex items-center gap-2 text-sm">
                  <span className="w-3 text-gray-400">{star}</span>
                  <Star size={12} className="text-yellow-400 fill-yellow-400" />
                  <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-gray-500">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Write Review */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MessageSquare size={20} className="text-purple-400" />
          Rate this Module
        </h3>
        
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <Sparkles size={48} className="mx-auto text-yellow-400 mb-4" />
            <h4 className="text-xl font-semibold mb-2">Thank You!</h4>
            <p className="text-gray-400 mb-4">Your review helps others learn better.</p>
            <p className="text-sm text-purple-400">+50 XP earned for contributing!</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm"
            >
              Write Another Review
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Your Rating</label>
              <StarRating rating={userRating} onRate={setUserRating} size={32} />
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Your Review (optional)</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your experience with this module..."
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none resize-none text-sm"
              />
            </div>
            
            <button
              onClick={handleSubmitReview}
              disabled={userRating === 0 || isSubmitting}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send size={18} />
                  Submit Review
                </>
              )}
            </button>
          </div>
        )}
      </div>
      
      {/* Reviews List */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <User size={20} className="text-purple-400" />
          Community Reviews
        </h3>
        
        <AnimatePresence>
          {displayedReviews.map((review, index) => (
            <ReviewCard 
              key={review.id} 
              review={review} 
              onHelpful={handleHelpful}
            />
          ))}
        </AnimatePresence>
        
        {reviews.length > 3 && (
          <button
            onClick={() => setShowAllReviews(!showAllReviews)}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-sm text-gray-400"
          >
            {showAllReviews ? (
              <>
                <ChevronUp size={18} />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown size={18} />
                Show All Reviews ({reviews.length})
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

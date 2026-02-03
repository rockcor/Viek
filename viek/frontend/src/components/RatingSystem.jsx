/**
 * @fileoverview Universal Rating System Component - Module Feedback
 * 
 * Features:
 * - User vs Developer feedback toggle
 * - Persistent storage via API
 * - No fake/dummy comments
 * - Developer feedback triggers update workflow
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  Send,
  User,
  Code2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';

const API_BASE = 'http://localhost:8000';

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
  const isDeveloper = review.feedback_type === 'developer';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-4 rounded-xl border ${
        isDeveloper 
          ? 'bg-amber-500/5 border-amber-500/20' 
          : 'bg-white/5 border-white/10'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
          isDeveloper 
            ? 'bg-gradient-to-br from-amber-500 to-orange-500' 
            : 'bg-gradient-to-br from-purple-500 to-pink-500'
        }`}>
          {isDeveloper ? <Code2 size={18} /> : review.user[0].toUpperCase()}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="font-medium">{review.user}</span>
              {isDeveloper && (
                <span className="px-2 py-0.5 rounded text-xs bg-amber-500/20 text-amber-400">
                  Developer
                </span>
              )}
              <span className="text-xs text-gray-500">{review.date}</span>
            </div>
            <StarRating rating={review.rating} readonly size={16} />
          </div>
          
          <p className="text-sm text-gray-300 mb-3">{review.comment}</p>
          
          {review.helpful !== undefined && (
            <button
              onClick={() => onHelpful(review.id)}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-purple-400 transition-colors"
            >
              <ThumbsUp size={14} />
              <span>Helpful ({review.helpful})</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function RatingSystem({ 
  topicId,
  topicName
}) {
  const [userRating, setUserRating] = useState(0);
  const [comment, setComment] = useState('');
  const [feedbackType, setFeedbackType] = useState('user'); // 'user' or 'developer'
  const [reviews, setReviews] = useState([]);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({ average: 0, total: 0 });
  
  // Load existing reviews
  useEffect(() => {
    loadReviews();
  }, [topicId]);
  
  const loadReviews = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/feedback/topic/${topicId}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data.reviews || []);
        setStats({
          average: data.average_rating || 0,
          total: data.total_reviews || 0
        });
      }
    } catch (err) {
      console.log('Feedback API not available, using local state');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSubmitReview = async () => {
    if (userRating === 0) return;
    if (!comment.trim() && feedbackType === 'developer') {
      setError('Developer feedback requires a comment explaining what needs improvement.');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    
    const newReview = {
      id: Date.now(),
      user: feedbackType === 'developer' ? 'Developer' : 'Anonymous User',
      rating: userRating,
      comment: comment.trim() || 'No comment provided',
      date: new Date().toISOString().split('T')[0],
      feedback_type: feedbackType,
      topic_id: topicId,
      topic_name: topicName,
      helpful: 0,
      implemented: false
    };
    
    try {
      const response = await fetch(`${API_BASE}/feedback/topic/${topicId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview)
      });
      
      if (response.ok) {
        const data = await response.json();
        setReviews([data.review, ...reviews]);
        setStats(prev => ({
          average: ((prev.average * prev.total) + userRating) / (prev.total + 1),
          total: prev.total + 1
        }));
      } else {
        // Fallback to local state if API fails
        setReviews([newReview, ...reviews]);
      }
    } catch (err) {
      // Fallback to local state
      setReviews([newReview, ...reviews]);
    }
    
    setIsSubmitting(false);
    setSubmitted(true);
    
    // Celebration confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#a855f7', '#ec4899', '#22d3ee', '#10b981']
    });
    
    // Auto-reset after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setUserRating(0);
      setComment('');
      setFeedbackType('user');
    }, 3000);
  };
  
  const handleHelpful = async (reviewId) => {
    setReviews(reviews.map(r => 
      r.id === reviewId ? { ...r, helpful: (r.helpful || 0) + 1 } : r
    ));
    
    try {
      await fetch(`${API_BASE}/feedback/helpful/${reviewId}`, { method: 'POST' });
    } catch (err) {
      // Silent fail for helpful votes
    }
  };
  
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3);
  const developerReviews = reviews.filter(r => r.feedback_type === 'developer');
  const pendingDevFeedback = developerReviews.filter(r => r.rating < 5 && !r.implemented);
  
  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      {stats.total > 0 && (
        <div className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10">
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-1">
                {stats.average.toFixed(1)}
              </div>
              <StarRating rating={Math.round(stats.average)} readonly size={20} />
              <div className="text-sm text-gray-400 mt-1">{stats.total} reviews</div>
            </div>
            
            {pendingDevFeedback.length > 0 && (
              <div className="flex-1 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-center gap-2 text-amber-400 text-sm">
                  <AlertCircle size={16} />
                  <span>{pendingDevFeedback.length} developer feedback pending review</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Write Review */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MessageSquare size={20} className="text-purple-400" />
          Rate This Module
        </h3>
        
        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="text-center py-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
            >
              <CheckCircle2 size={64} className="mx-auto text-green-400 mb-4" />
            </motion.div>
            
            <motion.h4 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl font-bold mb-2"
            >
              {feedbackType === 'developer' ? 'Feedback Recorded!' : 'Thank You!'}
            </motion.h4>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-gray-400 mb-4"
            >
              {feedbackType === 'developer' 
                ? 'Your feedback has been saved and will be reviewed in the next update cycle.'
                : 'Your review helps the community learn better.'}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center gap-2 text-sm text-purple-400"
            >
              <Sparkles size={16} />
              <span>+50 XP earned for contributing!</span>
            </motion.div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-gray-500 mt-6"
            >
              Returning to review form in a moment...
            </motion.p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {/* Feedback Type Toggle */}
            <div className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
              <span className="text-sm text-gray-400">I am a:</span>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="feedbackType"
                  value="user"
                  checked={feedbackType === 'user'}
                  onChange={() => setFeedbackType('user')}
                  className="w-4 h-4 accent-purple-500"
                />
                <User size={16} className="text-purple-400" />
                <span className="text-sm">User / Learner</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="feedbackType"
                  value="developer"
                  checked={feedbackType === 'developer'}
                  onChange={() => setFeedbackType('developer')}
                  className="w-4 h-4 accent-amber-500"
                />
                <Code2 size={16} className="text-amber-400" />
                <span className="text-sm">Developer</span>
              </label>
            </div>
            
            {feedbackType === 'developer' && (
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-sm text-amber-300">
                <strong>Developer Mode:</strong> Your feedback will be tracked and reviewed during update cycles. 
                Give 5 stars when satisfied - modules with 5-star developer ratings are considered complete.
              </div>
            )}
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">Your Rating</label>
              <StarRating rating={userRating} onRate={setUserRating} size={32} />
            </div>
            
            <div>
              <label className="text-sm text-gray-400 mb-2 block">
                Your Feedback {feedbackType === 'developer' && <span className="text-amber-400">*</span>}
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={feedbackType === 'developer' 
                  ? "Describe what needs to be improved or added..."
                  : "Share your experience with this module (optional)..."
                }
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none resize-none text-sm"
              />
            </div>
            
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400">
                {error}
              </div>
            )}
            
            <motion.button
              onClick={handleSubmitReview}
              disabled={userRating === 0 || isSubmitting}
              whileHover={{ scale: userRating > 0 && !isSubmitting ? 1.02 : 1 }}
              whileTap={{ scale: userRating > 0 && !isSubmitting ? 0.98 : 1 }}
              className={`flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed ${
                feedbackType === 'developer'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600'
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  Submit {feedbackType === 'developer' ? 'Developer Feedback' : 'Review'}
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>
      
      {/* Reviews List */}
      {reviews.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <User size={20} className="text-purple-400" />
            Feedback ({reviews.length})
          </h3>
          
          <AnimatePresence>
            {displayedReviews.map((review) => (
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
                  Show All ({reviews.length})
                </>
              )}
            </button>
          )}
        </div>
      )}
      
      {reviews.length === 0 && !isLoading && (
        <div className="text-center py-8 text-gray-500">
          <MessageSquare size={32} className="mx-auto mb-2 opacity-50" />
          <p>No feedback yet. Be the first to rate this module!</p>
        </div>
      )}
    </div>
  );
}

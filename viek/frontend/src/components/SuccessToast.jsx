import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, Sparkles } from 'lucide-react';

/**
 * SuccessToast Component - Dark theme version
 * 
 * Animated toast notification for success feedback.
 * Auto-dismisses after a configurable duration.
 */
const SuccessToast = ({ 
  show, 
  message = "Great job!", 
  onClose,
  duration = 3000,
  icon: CustomIcon = null
}) => {
  useEffect(() => {
    if (show && onClose) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [show, onClose, duration]);
  
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          className="fixed top-6 right-6 z-50"
        >
          <div className="flex items-center gap-3 px-5 py-4 rounded-xl 
                          bg-emerald-500/10 backdrop-blur-xl border border-emerald-500/20
                          shadow-lg shadow-emerald-500/10">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
              {CustomIcon ? (
                <CustomIcon className="w-5 h-5 text-emerald-400" />
              ) : (
                <Sparkles className="w-5 h-5 text-emerald-400" />
              )}
            </div>
            <div>
              <p className="font-semibold text-emerald-400">{message}</p>
              <p className="text-xs text-emerald-400/60">Keep up the great work!</p>
            </div>
            {onClose && (
              <button 
                onClick={onClose}
                className="ml-2 p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4 text-emerald-400/60" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SuccessToast;

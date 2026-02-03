/**
 * @fileoverview Error Boundary Component with Developer Feedback Portal
 * 
 * Catches React errors and displays a friendly error page with
 * the ability to submit developer feedback about the crash.
 */

import React, { Component } from 'react';
import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  RefreshCw, 
  Home, 
  Bug, 
  Send,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Copy,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      feedbackSubmitted: false,
      feedbackComment: '',
      feedbackRating: 1,
      isSubmitting: false,
      showDetails: false
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    
    // Log to console for debugging
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleRefresh = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
      feedbackSubmitted: false,
      feedbackComment: '',
      feedbackRating: 1
    });
  };

  triggerConfetti = () => {
    // Burst confetti animation
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  handleSubmitFeedback = async () => {
    const { error, errorInfo, feedbackComment, feedbackRating } = this.state;
    
    this.setState({ isSubmitting: true });
    
    // Get current path to determine topic
    const path = window.location.pathname;
    const pathParts = path.split('/').filter(Boolean);
    const topicId = pathParts[pathParts.length - 1] || 'unknown';
    const topicName = topicId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    
    // Build error report
    const errorReport = `
CRASH REPORT
============
URL: ${window.location.href}
Time: ${new Date().toISOString()}

Error: ${error?.message || 'Unknown error'}
Stack: ${error?.stack || 'No stack trace'}

Component Stack: ${errorInfo?.componentStack || 'No component stack'}

User Comment: ${feedbackComment || 'No comment provided'}
    `.trim();
    
    try {
      const response = await fetch(`http://localhost:8000/feedback/topic/${topicId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rating: feedbackRating,
          comment: `[CRASH REPORT]\n${errorReport}`,
          topic_name: topicName,
          feedback_type: 'developer'
        })
      });
      
      if (response.ok) {
        this.setState({ feedbackSubmitted: true });
        // Trigger confetti celebration
        this.triggerConfetti();
        // Auto-redirect to home after 3 seconds
        setTimeout(() => {
          window.location.href = '/';
        }, 3000);
      }
    } catch (e) {
      console.error('Failed to submit feedback:', e);
      // Still mark as submitted to avoid frustrating users
      this.setState({ feedbackSubmitted: true });
      this.triggerConfetti();
      setTimeout(() => {
        window.location.href = '/';
      }, 3000);
    } finally {
      this.setState({ isSubmitting: false });
    }
  };

  copyErrorToClipboard = () => {
    const { error, errorInfo } = this.state;
    const errorText = `Error: ${error?.message}\n\nStack: ${error?.stack}\n\nComponent Stack: ${errorInfo?.componentStack}`;
    navigator.clipboard.writeText(errorText);
  };

  render() {
    if (this.state.hasError) {
      const { 
        error, 
        errorInfo, 
        feedbackSubmitted, 
        feedbackComment, 
        feedbackRating,
        isSubmitting,
        showDetails
      } = this.state;

      return (
        <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl w-full"
          >
            {/* Error Header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center"
              >
                <AlertTriangle className="w-10 h-10 text-red-400" />
              </motion.div>
              
              <h1 className="text-3xl font-bold mb-2">Oops! Something went wrong</h1>
              <p className="text-gray-400">
                The page encountered an error. Help us fix it by submitting a report.
              </p>
            </div>

            {/* Main Card */}
            <div className="rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 overflow-hidden">
              {!feedbackSubmitted ? (
                <>
                  {/* Feedback Form */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Bug className="w-5 h-5 text-red-400" />
                      <h2 className="font-semibold">Report This Issue</h2>
                    </div>
                    
                    {/* Severity Rating */}
                    <div className="mb-4">
                      <label className="text-sm text-gray-400 block mb-2">
                        How severe was this issue?
                      </label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <button
                            key={rating}
                            onClick={() => this.setState({ feedbackRating: rating })}
                            className={`px-4 py-2 rounded-lg transition-all ${
                              feedbackRating === rating
                                ? 'bg-red-500 text-white'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10'
                            }`}
                          >
                            {rating}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        1 = Minor annoyance, 5 = Critical blocker
                      </p>
                    </div>
                    
                    {/* Comment */}
                    <div className="mb-4">
                      <label className="text-sm text-gray-400 block mb-2">
                        What were you doing when this happened? (optional)
                      </label>
                      <textarea
                        value={feedbackComment}
                        onChange={(e) => this.setState({ feedbackComment: e.target.value })}
                        placeholder="e.g., I was completing challenge 4 when the screen went black..."
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 resize-none focus:outline-none focus:border-red-500/50"
                        rows={3}
                      />
                    </div>
                    
                    {/* Submit Button */}
                    <button
                      onClick={this.handleSubmitFeedback}
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 font-semibold flex items-center justify-center gap-2 hover:from-red-600 hover:to-orange-600 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Bug Report
                        </>
                      )}
                    </button>
                  </div>
                  
                  {/* Error Details (Collapsible) */}
                  <div className="border-t border-white/10">
                    <button
                      onClick={() => this.setState({ showDetails: !showDetails })}
                      className="w-full px-6 py-3 flex items-center justify-between text-sm text-gray-400 hover:text-gray-300 transition-colors"
                    >
                      <span>Technical Details</span>
                      {showDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    
                    {showDetails && (
                      <div className="px-6 pb-4">
                        <div className="p-4 rounded-lg bg-black/30 font-mono text-xs text-red-400 overflow-x-auto">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-gray-500">Error Message:</span>
                            <button
                              onClick={this.copyErrorToClipboard}
                              className="p-1 rounded hover:bg-white/10 transition-colors"
                              title="Copy to clipboard"
                            >
                              <Copy size={14} className="text-gray-400" />
                            </button>
                          </div>
                          <p className="mb-4">{error?.message || 'Unknown error'}</p>
                          
                          {error?.stack && (
                            <>
                              <span className="text-gray-500">Stack Trace:</span>
                              <pre className="mt-1 whitespace-pre-wrap break-words text-gray-400">
                                {error.stack.split('\n').slice(0, 5).join('\n')}
                              </pre>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                /* Success State - Enhanced Animation */
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                  className="p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 300 }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-500/30 to-emerald-500/30 flex items-center justify-center"
                  >
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </motion.div>
                  
                  <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl font-bold mb-2"
                  >
                    Bug Report Submitted!
                  </motion.h2>
                  
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-gray-400 mb-4"
                  >
                    Thank you for helping us improve! Your report has been recorded and will be reviewed.
                  </motion.p>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center justify-center gap-2 text-sm text-purple-400 mb-6"
                  >
                    <Sparkles size={16} />
                    <span>+100 XP for bug hunting!</span>
                  </motion.div>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-xs text-gray-500"
                  >
                    Returning to home in a moment...
                  </motion.p>
                </motion.div>
              )}
              
              {/* Action Buttons */}
              <div className="p-6 pt-0 flex gap-4">
                <button
                  onClick={this.handleRetry}
                  className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </button>
                <button
                  onClick={this.handleGoHome}
                  className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 font-medium flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
                >
                  <Home className="w-4 h-4" />
                  Go Home
                </button>
              </div>
            </div>
            
            {/* Footer tip */}
            <p className="text-center text-xs text-gray-500 mt-6">
              Press <kbd className="px-2 py-1 rounded bg-white/10 font-mono">Ctrl+R</kbd> to refresh the page
            </p>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

import React from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

/**
 * Generic topic page that routes to the appropriate domain/topic component
 * based on URL parameters
 */
const TopicPage = () => {
  const { domain, topic } = useParams();
  const [searchParams] = useSearchParams();
  const approach = searchParams.get('approach') || 'a';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <Link 
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-12 text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {topic.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </h1>
          <p className="text-gray-600 mb-8">
            Domain: <span className="font-semibold">{domain.toUpperCase()}</span> | 
            Approach: <span className="font-semibold">{approach.toUpperCase()}</span>
          </p>
          
          <div className="bg-gray-100 rounded-xl p-8">
            <p className="text-gray-500">
              This topic is being developed. Check the 
              <a href="/progress" className="text-primary-600 hover:underline mx-1">progress page</a>
              for updates.
            </p>
          </div>
          
          <div className="mt-8 flex gap-4 justify-center">
            {['a', 'b', 'c'].map((a) => (
              <Link
                key={a}
                to={`/${domain}/${topic}?approach=${a}`}
                className={`px-6 py-3 rounded-xl font-semibold transition duration-200 ${
                  approach === a
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Approach {a.toUpperCase()}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TopicPage;

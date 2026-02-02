import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, RefreshCw } from 'lucide-react';
import Button from './Button';
import Card from './Card';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                         ARENA COMPONENT                                      ║
 * ║                       VI Type Documentation                                  ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  VI CATEGORY: DIAGRAM (Comparative) + INTERACTIVE VISUALIZATION              ║
 * ║  ─────────────────────────────────────────────────────────────────────────── ║
 * ║  Reference: AI4VIS (2021) - "Comparison estimates similarity/difference     ║
 * ║  between two visualizations"; "Assessment measures quality of visualization" ║
 * ║                                                                              ║
 * ║  AI4VIS TASKS:                                                               ║
 * ║  • Comparison - Primary task: compare two learning approaches                ║
 * ║  • Assessment - Users evaluate and vote on approach quality                  ║
 * ║  • Mining - Aggregate voting data to find best approaches                    ║
 * ║                                                                              ║
 * ║  BURKHARD FRAMEWORK:                                                         ║
 * ║  • Function Type: Elaboration (deep comparison), New Insights (preferences)  ║
 * ║  • Knowledge Type: Know-What (approach differences), Know-Why (preferences)  ║
 * ║  • Recipient Type: Individuals + Community (collective intelligence)         ║
 * ║                                                                              ║
 * ║  VISUAL ENCODING:                                                            ║
 * ║  • Position (Side-by-side): Facilitates comparison                           ║
 * ║  • Border/Highlight: Selection and hover state                               ║
 * ║  • Icon (Trophy): Gamification and competition metaphor                      ║
 * ║  • Progress Bar (standings): Proportional vote representation                ║
 * ║  • Percentage: Normalized comparison metric                                  ║
 * ║                                                                              ║
 * ║  INTERACTION PATTERNS:                                                       ║
 * ║  • Compare → Decide → Vote: Sequential decision workflow                     ║
 * ║  • Vote → Feedback → Standings: Immediate gratification loop                 ║
 * ║  • New Match: Refresh for continued engagement                               ║
 * ║                                                                              ║
 * ║  GAMIFICATION ELEMENTS (Psychological Hooks):                                ║
 * ║  • Dopamine: Voting action + immediate feedback                              ║
 * ║  • Serotonin: Contributing to community knowledge                            ║
 * ║  • Curiosity: "Which approach do others prefer?"                             ║
 * ║  • Competition: Trophy icon, winner/loser framing                            ║
 * ║                                                                              ║
 * ║  CROWDSOURCED ASSESSMENT:                                                    ║
 * ║  • Leverages collective intelligence for approach ranking                    ║
 * ║  • ELO-style comparison (pairwise voting) for robust rankings                ║
 * ║  • Transparent standings show community consensus                            ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */
const Arena = () => {
  const { domain, topic } = useParams();
  const [match, setMatch] = useState(null);
  const [voted, setVoted] = useState(false);
  const [standings, setStandings] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMatch = async () => {
    setLoading(true);
    setVoted(false);
    try {
      const response = await fetch(`/api/arena/random-match/${domain}/${topic}`);
      const data = await response.json();
      setMatch(data);
    } catch (error) {
      console.error('Failed to fetch match:', error);
      // Fallback for demo
      setMatch({
        domain,
        topic,
        approach_a: 'a',
        approach_b: 'b'
      });
    }
    setLoading(false);
  };

  const fetchStandings = async () => {
    try {
      const response = await fetch(`/api/arena/standings/${domain}/${topic}`);
      const data = await response.json();
      setStandings(data);
    } catch (error) {
      console.error('Failed to fetch standings:', error);
    }
  };

  useEffect(() => {
    fetchMatch();
    fetchStandings();
  }, [domain, topic]);

  const handleVote = async (winner, loser) => {
    try {
      await fetch('/api/arena/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain,
          topic,
          winner,
          loser
        })
      });
    } catch (error) {
      console.error('Failed to submit vote:', error);
    }
    setVoted(true);
    fetchStandings();
  };

  const approachLabels = {
    a: { name: 'Animated Demo', icon: '🎬', color: '#10b981' },
    b: { name: 'Interactive Playground', icon: '🧪', color: '#0ea5e9' },
    c: { name: 'Challenge Mode', icon: '🎮', color: '#8b5cf6' }
  };

  const topicName = topic.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 p-8">
      <div className="max-w-7xl mx-auto">
        <Link 
          to={`/${domain}/${topic}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {topicName}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            <Trophy className="inline-block w-10 h-10 text-yellow-500 mr-2" />
            Arena: {topicName}
          </h1>
          <p className="text-gray-600">
            Compare two approaches and vote for your favorite!
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-primary-500" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {match && ['approach_a', 'approach_b'].map((key) => {
                const approachId = match[key];
                const approach = approachLabels[approachId];
                
                return (
                  <Card key={key} className="text-center">
                    <div className="text-5xl mb-4">{approach.icon}</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Approach {approachId.toUpperCase()}
                    </h2>
                    <p className="text-gray-600 mb-6">{approach.name}</p>
                    
                    <div className="bg-gray-100 rounded-xl p-8 mb-6 min-h-[200px] flex items-center justify-center">
                      <p className="text-gray-500">
                        Preview of {approach.name} would appear here
                      </p>
                    </div>
                    
                    <AnimatePresence mode="wait">
                      {!voted ? (
                        <motion.div
                          key="vote"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        >
                          <Button
                            onClick={() => handleVote(
                              approachId,
                              key === 'approach_a' ? match.approach_b : match.approach_a
                            )}
                            className="w-full"
                          >
                            Vote for Approach {approachId.toUpperCase()}
                          </Button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="voted"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-3"
                        >
                          <span className="text-2xl">✓</span>
                          <p className="text-gray-600 mt-1">Vote recorded!</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                );
              })}
            </div>

            {voted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <Button
                  variant="secondary"
                  icon={RefreshCw}
                  onClick={fetchMatch}
                >
                  New Match
                </Button>
              </motion.div>
            )}

            {standings && (
              <Card className="mt-8" delay={0.3}>
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                  Current Standings
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  {['a', 'b', 'c'].map((id) => {
                    const approach = approachLabels[id];
                    const votes = standings.standings?.[id] || 0;
                    const percentage = standings.percentages?.[id] || 0;
                    
                    return (
                      <div key={id} className="text-center p-4 bg-gray-50 rounded-xl">
                        <div className="text-2xl mb-2">{approach.icon}</div>
                        <p className="font-semibold text-gray-900">
                          Approach {id.toUpperCase()}
                        </p>
                        <p className="text-2xl font-bold text-primary-600 mt-2">
                          {percentage}%
                        </p>
                        <p className="text-sm text-gray-500">{votes} votes</p>
                      </div>
                    );
                  })}
                </div>
                <p className="text-center text-gray-500 text-sm mt-4">
                  Total votes: {standings.total_votes || 0}
                </p>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Arena;

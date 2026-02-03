import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                    KNOWLEDGE TREE OVERVIEW COMPONENT                         ║
 * ║                         VI Type Documentation                                ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  VI CATEGORY: MAP (Knowledge Structure Map)                                  ║
 * ║  ─────────────────────────────────────────────────────────────────────────── ║
 * ║  Reference: Meyer (2008) - "Maps present overview and detail at the same    ║
 * ║  time, help to structure information, establish a common story"              ║
 * ║                                                                              ║
 * ║  AI4VIS TASKS:                                                               ║
 * ║  • Querying - Users can navigate to find relevant knowledge domains          ║
 * ║  • Reasoning - Visual structure helps understand domain relationships        ║
 * ║                                                                              ║
 * ║  BURKHARD FRAMEWORK:                                                         ║
 * ║  • Function Type: Overview, Attention, Coordination                          ║
 * ║  • Knowledge Type: Know-What (domain existence), Know-Where (location)       ║
 * ║  • Recipient Type: Individual learners exploring knowledge landscape         ║
 * ║                                                                              ║
 * ║  VISUAL ENCODING:                                                            ║
 * ║  • Position (Radial): Hierarchical level from center                         ║
 * ║  • Color: Domain differentiation using semantic color mapping                ║
 * ║  • Size: Node importance (center > domains > topics)                         ║
 * ║  • Connection Lines: Parent-child relationships                              ║
 * ║  • Animation: Attention-grabbing entrance, state change feedback             ║
 * ║                                                                              ║
 * ║  INTERACTION PATTERNS:                                                       ║
 * ║  • Hover → Highlight: Emphasize related nodes and connections                ║
 * ║  • Click → Expand/Navigate: Reveal children or navigate to topic             ║
 * ║  • Progressive Disclosure: Domains shown first, children on interaction      ║
 * ║                                                                              ║
 * ║  GESTALT PRINCIPLES APPLIED:                                                 ║
 * ║  • Proximity: Child nodes grouped near parent                                ║
 * ║  • Connectedness: Lines show explicit relationships                          ║
 * ║  • Similarity: Same-level nodes share visual properties                      ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

const KNOWLEDGE_DOMAINS = {
  core: {
    id: 'core',
    name: 'All Knowledge',
    icon: '🌌',
    color: '#6366f1',
    x: 400,
    y: 300,
    size: 60
  },
  children: [
    {
      id: 'cs',
      name: 'Computer Science',
      icon: '💻',
      color: '#22d3ee',
      topics: ['Data Structures', 'Algorithms', 'Systems', 'Networks', 'AI/ML', 'Databases'],
      children: [
        { id: 'arrays', name: 'Arrays', icon: '📦', color: '#f97316', path: '/dsa/arrays', topics: 6, hot: true },
        { id: 'linked', name: 'Linked Lists', icon: '🔗', color: '#06b6d4', path: '/dsa/linked-lists', topics: 6, hot: true },
        { id: 'dsa', name: 'BST', icon: '🌳', color: '#10b981', path: '/dsa/binary-search-tree', topics: 15, hot: true },
        { id: 'sorting', name: 'Sorting', icon: '📊', color: '#22c55e', path: '/dsa/sorting-algorithms', topics: 8, hot: true },
        { id: 'systems', name: 'Systems', icon: '⚙️', color: '#f59e0b', path: '/systems', topics: 8 },
      ]
    },
    {
      id: 'math',
      name: 'Mathematics',
      icon: '📐',
      color: '#f43f5e',
      topics: ['Calculus', 'Linear Algebra', 'Statistics', 'Discrete Math', 'Number Theory'],
      children: [
        { id: 'calculus', name: 'Calculus', icon: '∫', color: '#ec4899', path: '/math/calculus', topics: 10 },
        { id: 'algebra', name: 'Algebra', icon: 'λ', color: '#f472b6', path: '/math/algebra', topics: 8 },
        { id: 'stats', name: 'Statistics', icon: '📊', color: '#fb7185', path: '/math/stats', topics: 6 },
      ]
    },
    {
      id: 'science',
      name: 'Sciences',
      icon: '🔬',
      color: '#10b981',
      topics: ['Physics', 'Chemistry', 'Biology', 'Astronomy', 'Earth Science'],
      children: [
        { id: 'physics', name: 'Physics', icon: '⚛️', color: '#34d399', path: '/science/physics', topics: 15 },
        { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: '#4ade80', path: '/science/chemistry', topics: 12 },
        { id: 'biology', name: 'Biology', icon: '🧬', color: '#22c55e', path: '/science/biology', topics: 14 },
      ]
    },
    {
      id: 'tools',
      name: 'Tools & Skills',
      icon: '🛠️',
      color: '#a855f7',
      topics: ['Vim', 'Git', 'Shell', 'Docker', 'Cloud'],
      children: [
        { id: 'vim', name: 'Vim', icon: '📝', color: '#c084fc', path: '/tools/vim', topics: 6, hot: true },
        { id: 'git', name: 'Git', icon: '📂', color: '#a78bfa', path: '/tools/git', topics: 8 },
        { id: 'shell', name: 'Shell', icon: '💻', color: '#8b5cf6', path: '/tools/shell', topics: 5 },
      ]
    },
    {
      id: 'languages',
      name: 'Languages',
      icon: '🌍',
      color: '#f59e0b',
      topics: ['English', 'Chinese', 'Spanish', 'Japanese', 'Programming'],
      children: [
        { id: 'english', name: 'English', icon: '🇬🇧', color: '#fbbf24', path: '/lang/english', topics: 10 },
        { id: 'chinese', name: 'Chinese', icon: '🇨🇳', color: '#f59e0b', path: '/lang/chinese', topics: 12 },
        { id: 'japanese', name: 'Japanese', icon: '🇯🇵', color: '#d97706', path: '/lang/japanese', topics: 8 },
      ]
    },
    {
      id: 'humanities',
      name: 'Humanities',
      icon: '📚',
      color: '#64748b',
      topics: ['History', 'Philosophy', 'Psychology', 'Economics', 'Art'],
      children: [
        { id: 'history', name: 'History', icon: '🏛️', color: '#94a3b8', path: '/humanities/history', topics: 20 },
        { id: 'philosophy', name: 'Philosophy', icon: '🤔', color: '#78716c', path: '/humanities/philosophy', topics: 10 },
        { id: 'psychology', name: 'Psychology', icon: '🧠', color: '#a8a29e', path: '/humanities/psychology', topics: 12 },
      ]
    }
  ]
};

const KnowledgeTreeOverview = ({ onSelectDomain }) => {
  const svgRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

  useEffect(() => {
    const updateDimensions = () => {
      if (svgRef.current) {
        const rect = svgRef.current.parentElement.getBoundingClientRect();
        setDimensions({ width: rect.width, height: Math.min(600, rect.width * 0.75) });
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;
  const radius = Math.min(dimensions.width, dimensions.height) * 0.35;

  // Calculate positions for domain nodes
  const domainPositions = KNOWLEDGE_DOMAINS.children.map((domain, i) => {
    const angle = (2 * Math.PI * i) / KNOWLEDGE_DOMAINS.children.length - Math.PI / 2;
    return {
      ...domain,
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
    };
  });

  // Calculate positions for child nodes
  const getChildPositions = (domain, parentX, parentY, index) => {
    if (!domain.children) return [];
    const childRadius = 70;
    const startAngle = (2 * Math.PI * index) / KNOWLEDGE_DOMAINS.children.length - Math.PI / 2;
    
    return domain.children.map((child, i) => {
      const angleSpread = Math.PI / 3;
      const angle = startAngle + (i - (domain.children.length - 1) / 2) * (angleSpread / Math.max(domain.children.length - 1, 1));
      return {
        ...child,
        x: parentX + childRadius * Math.cos(angle),
        y: parentY + childRadius * Math.sin(angle),
      };
    });
  };

  return (
    <div className="relative w-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        className="w-full"
        style={{ height: dimensions.height }}
      >
        {/* Background glow */}
        <defs>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(99, 102, 241, 0.2)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <circle cx={centerX} cy={centerY} r={radius * 1.5} fill="url(#centerGlow)" />

        {/* Connection lines from center to domains */}
        {domainPositions.map((domain) => (
          <motion.line
            key={`line-${domain.id}`}
            x1={centerX}
            y1={centerY}
            x2={domain.x}
            y2={domain.y}
            stroke={hoveredNode === domain.id ? domain.color : 'rgba(255,255,255,0.1)'}
            strokeWidth={hoveredNode === domain.id ? 2 : 1}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        ))}

        {/* Child connection lines */}
        {domainPositions.map((domain, i) => {
          const children = getChildPositions(domain, domain.x, domain.y, i);
          return children.map((child) => (
            <motion.line
              key={`line-child-${child.id}`}
              x1={domain.x}
              y1={domain.y}
              x2={child.x}
              y2={child.y}
              stroke={hoveredNode === domain.id || hoveredNode === child.id ? child.color : 'rgba(255,255,255,0.05)'}
              strokeWidth={1}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            />
          ));
        })}

        {/* Center node */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
        >
          <circle
            cx={centerX}
            cy={centerY}
            r={45}
            fill="rgba(99, 102, 241, 0.2)"
            stroke="rgba(99, 102, 241, 0.5)"
            strokeWidth={2}
            filter="url(#glow)"
          />
          <text
            x={centerX}
            y={centerY - 8}
            textAnchor="middle"
            fill="white"
            fontSize="24"
          >
            🌌
          </text>
          <text
            x={centerX}
            y={centerY + 18}
            textAnchor="middle"
            fill="white"
            fontSize="10"
            fontWeight="500"
          >
            Knowledge
          </text>
        </motion.g>

        {/* Domain nodes */}
        {domainPositions.map((domain, i) => (
          <motion.g
            key={domain.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
            onMouseEnter={() => setHoveredNode(domain.id)}
            onMouseLeave={() => setHoveredNode(null)}
            onClick={() => setSelectedDomain(selectedDomain === domain.id ? null : domain.id)}
            style={{ cursor: 'pointer' }}
            className="knowledge-node"
          >
            <circle
              cx={domain.x}
              cy={domain.y}
              r={hoveredNode === domain.id ? 38 : 35}
              fill={`${domain.color}20`}
              stroke={domain.color}
              strokeWidth={hoveredNode === domain.id ? 3 : 2}
              style={{ transition: 'all 0.3s ease' }}
            />
            <text
              x={domain.x}
              y={domain.y - 5}
              textAnchor="middle"
              fill="white"
              fontSize="18"
            >
              {domain.icon}
            </text>
            <text
              x={domain.x}
              y={domain.y + 14}
              textAnchor="middle"
              fill="white"
              fontSize="9"
              fontWeight="500"
            >
              {domain.name}
            </text>
          </motion.g>
        ))}

        {/* Child nodes */}
        {domainPositions.map((domain, i) => {
          const children = getChildPositions(domain, domain.x, domain.y, i);
          return children.map((child, j) => (
            <motion.g
              key={child.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: hoveredNode === domain.id || selectedDomain === domain.id ? 1 : 0.7, 
                opacity: hoveredNode === domain.id || selectedDomain === domain.id ? 1 : 0.3 
              }}
              transition={{ duration: 0.3, delay: j * 0.05 }}
              onMouseEnter={() => setHoveredNode(child.id)}
              onMouseLeave={() => setHoveredNode(domain.id)}
              style={{ cursor: 'pointer' }}
              className="knowledge-node"
            >
              <Link to={child.path || '#'}>
                <circle
                  cx={child.x}
                  cy={child.y}
                  r={22}
                  fill={`${child.color}30`}
                  stroke={child.color}
                  strokeWidth={hoveredNode === child.id ? 2 : 1}
                />
                {child.hot && (
                  <circle
                    cx={child.x + 15}
                    cy={child.y - 15}
                    r={6}
                    fill="#f43f5e"
                  />
                )}
                <text
                  x={child.x}
                  y={child.y - 2}
                  textAnchor="middle"
                  fill="white"
                  fontSize="12"
                >
                  {child.icon}
                </text>
                <text
                  x={child.x}
                  y={child.y + 12}
                  textAnchor="middle"
                  fill="white"
                  fontSize="7"
                  fontWeight="500"
                >
                  {child.name}
                </text>
              </Link>
            </motion.g>
          ));
        })}
      </svg>

      {/* Hover tooltip */}
      <AnimatePresence>
        {hoveredNode && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 glass-card px-4 py-2 text-center"
          >
            <p className="text-sm text-gray-300">
              Click to explore{' '}
              <span className="text-white font-semibold">
                {KNOWLEDGE_DOMAINS.children.find(d => d.id === hoveredNode)?.name || 
                 domainPositions.flatMap(d => d.children || []).find(c => c?.id === hoveredNode)?.name}
              </span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default KnowledgeTreeOverview;

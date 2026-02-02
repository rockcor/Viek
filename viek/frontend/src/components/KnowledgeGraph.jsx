import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * KnowledgeGraph Component
 * 
 * Displays an interactive knowledge graph showing topic relationships.
 * Shows prerequisites and connected topics.
 */
const KnowledgeGraph = ({ domain, currentTopic, className = '' }) => {
  const canvasRef = useRef(null);
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    const fetchGraph = async () => {
      try {
        const response = await fetch(`/api/knowledge/graph/${domain}`);
        const data = await response.json();
        setNodes(data.nodes || []);
        setEdges(data.edges || []);
      } catch (error) {
        console.error('Failed to fetch knowledge graph:', error);
        // Demo data
        setNodes([
          { id: 'arrays', name: 'Arrays', difficulty: 'beginner' },
          { id: 'recursion', name: 'Recursion', difficulty: 'beginner' },
          { id: 'binary-search-tree', name: 'Binary Search Trees', difficulty: 'intermediate' }
        ]);
        setEdges([
          { from: 'arrays', to: 'binary-search-tree' },
          { from: 'recursion', to: 'binary-search-tree' }
        ]);
      }
    };

    if (domain) {
      fetchGraph();
    }
  }, [domain]);

  const difficultyColors = {
    beginner: '#10b981',
    intermediate: '#f59e0b',
    advanced: '#ef4444'
  };

  // Simple node layout
  const getNodePosition = (index, total) => {
    const angle = (2 * Math.PI * index) / total - Math.PI / 2;
    const radius = 120;
    return {
      x: 150 + radius * Math.cos(angle),
      y: 150 + radius * Math.sin(angle)
    };
  };

  const nodePositions = nodes.reduce((acc, node, index) => {
    acc[node.id] = getNodePosition(index, nodes.length);
    return acc;
  }, {});

  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 ${className}`}>
      <h3 className="text-lg font-bold text-gray-800 mb-4">Knowledge Graph</h3>
      
      <svg
        ref={canvasRef}
        viewBox="0 0 300 300"
        className="w-full h-64"
      >
        {/* Edges */}
        {edges.map((edge, index) => {
          const from = nodePositions[edge.from];
          const to = nodePositions[edge.to];
          if (!from || !to) return null;
          
          return (
            <motion.line
              key={index}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#d1d5db"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
            />
          );
        })}
        
        {/* Arrow marker */}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="10"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#9ca3af"
            />
          </marker>
        </defs>
        
        {/* Nodes */}
        {nodes.map((node, index) => {
          const pos = nodePositions[node.id];
          const isActive = node.id === currentTopic;
          const isHovered = hoveredNode === node.id;
          
          return (
            <motion.g
              key={node.id}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isActive ? 28 : isHovered ? 26 : 24}
                fill={isActive ? difficultyColors[node.difficulty] : '#f3f4f6'}
                stroke={difficultyColors[node.difficulty]}
                strokeWidth={isActive ? 3 : 2}
              />
              <text
                x={pos.x}
                y={pos.y + 40}
                textAnchor="middle"
                fill="#374151"
                fontSize="10"
                fontWeight={isActive ? '600' : '400'}
              >
                {node.name}
              </text>
            </motion.g>
          );
        })}
      </svg>
      
      {/* Legend */}
      <div className="flex justify-center gap-4 mt-4 text-xs text-gray-600">
        {Object.entries(difficultyColors).map(([level, color]) => (
          <div key={level} className="flex items-center gap-1">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: color }}
            />
            <span className="capitalize">{level}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KnowledgeGraph;

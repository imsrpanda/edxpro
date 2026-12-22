import React from 'react';
import { motion } from 'framer-motion';
import { Topic } from '../types';

interface TopicHeroArtworkProps {
  topic: Topic;
}

const chapterAccent: Record<string, string> = {
  'ch-agent-foundations': '#10b981',
  'ch-memory-planning': '#06b6d4',
  'ch-mcp-sandboxes': '#f59e0b',
  'ch-multi-agent': '#6366f1',
  'ch-swarms': '#d946ef',
  'ch-prod-agents': '#f43f5e'
};

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topic }) => {
  const accent = chapterAccent[topic.chapterId] || '#10b981';

  return (
    <div className="relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-slate-800/80 bg-[#05090f] flex items-center justify-between px-6">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 85% 45%, ${accent}, transparent 55%)`
        }}
      />
      <div className="relative z-10 max-w-lg">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700/70 text-[11px] font-mono text-slate-300 mb-2">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
          <span>agent://edxagents/{topic.id}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">
          {topic.realWorldScenarioTitle}: {topic.realWorldScenarioDescription}
        </p>
      </div>

      <motion.svg
        viewBox="0 0 120 120"
        className="hidden sm:block w-28 h-28 relative z-10 shrink-0"
        initial={{ opacity: 0.75, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <circle cx="60" cy="60" r="46" fill="none" stroke={accent} strokeOpacity="0.22" strokeWidth="1.5" />
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
          style={{ originX: '60px', originY: '60px' }}
        >
          <circle cx="60" cy="60" r="34" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 5" />
          <circle cx="60" cy="26" r="5" fill="#0f172a" stroke={accent} strokeWidth="2" />
          <circle cx="90" cy="77" r="5" fill="#0f172a" stroke={accent} strokeWidth="2" />
          <circle cx="30" cy="77" r="5" fill="#0f172a" stroke={accent} strokeWidth="2" />
        </motion.g>
        <circle cx="60" cy="60" r="14" fill="#0f172a" stroke={accent} strokeWidth="2" />
        <circle cx="60" cy="60" r="4.5" fill={accent} />
      </motion.svg>
    </div>
  );
};

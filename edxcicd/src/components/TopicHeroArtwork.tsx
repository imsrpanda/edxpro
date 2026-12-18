import React from 'react';
import { motion } from 'framer-motion';
import { Topic } from '../types';

interface TopicHeroArtworkProps {
  topic: Topic;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topic }) => {
  const accent =
    topic.chapterId === 'ch-gha-basics'
      ? '#6366f1'
      : topic.chapterId === 'ch-reusable'
      ? '#8b5cf6'
      : topic.chapterId === 'ch-oidc'
      ? '#10b981'
      : topic.chapterId === 'ch-release'
      ? '#f59e0b'
      : '#06b6d4';

  return (
    <div className="relative h-36 sm:h-44 rounded-2xl overflow-hidden border border-slate-800/80 bg-[#05070e] flex items-center justify-between px-6">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 85% 40%, ${accent}, transparent 55%)`
        }}
      />
      <div className="relative z-10 max-w-lg">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700/70 text-[11px] font-mono text-slate-300 mb-2">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
          <span>pipeline://edxcicd/{topic.id}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 line-clamp-2">
          {topic.realWorldScenarioTitle}: {topic.realWorldScenarioDescription}
        </p>
      </div>

      <motion.svg
        viewBox="0 0 120 120"
        className="hidden sm:block w-28 h-28 relative z-10 shrink-0"
        initial={{ opacity: 0.7, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <circle cx="60" cy="60" r="46" fill="none" stroke={accent} strokeOpacity="0.25" strokeWidth="2" />
        <motion.circle
          cx="60"
          cy="60"
          r="35"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="8 6"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          style={{ originX: '60px', originY: '60px' }}
        />
        <circle cx="38" cy="60" r="8" fill="#0f172a" stroke={accent} strokeWidth="2" />
        <circle cx="60" cy="40" r="8" fill="#0f172a" stroke={accent} strokeWidth="2" />
        <circle cx="82" cy="60" r="8" fill="#0f172a" stroke={accent} strokeWidth="2" />
        <line x1="45" y1="55" x2="53" y2="45" stroke={accent} strokeWidth="2" />
        <line x1="67" y1="45" x2="75" y2="55" stroke={accent} strokeWidth="2" />
      </motion.svg>
    </div>
  );
};

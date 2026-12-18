import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  Circle, 
  Bookmark, 
  BookmarkCheck, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  Cpu, 
  Zap, 
  Activity, 
  Layers, 
  Shield, 
  Compass,
  Filter,
  Search,
  X
} from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { sounds } from '../utils/sound';

const chapterIcons: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
  Compass: <Compass className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
};

const levelBadgeColors: Record<Level, string> = {
  Beginner: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60',
  Intermediate: 'text-teal-400 bg-teal-950/60 border-teal-800/60',
  Advanced: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60',
  Master: 'text-amber-400 bg-amber-950/60 border-amber-800/60',
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { progress, activeTopicId, setActiveTopicId, toggleBookmark } = useProgress();
  const [filterMode, setFilterMode] = useState<'all' | 'bookmarked' | 'completed'>('all');
  const [sidebarSearch, setSidebarSearch] = useState<string>('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    'ch-vue-foundations': true,
    'ch-vue-reactivity-engine': true,
    'ch-vue-component-architecture': true,
    'ch-vue-composables-patterns': true,
    'ch-vue-pinia-state-management': true,
    'ch-vue-router-and-async': true,
    'ch-vue-production-performance-testing': true,
  });

  const toggleChapter = (chapterId: string) => {
    sounds.playClick();
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const handleSelectTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  // Filter topics based on search and tab
  const getFilteredTopics = (chapterTopics: typeof chapters[0]['topics']) => {
    return chapterTopics.filter(topic => {
      // Search filter
      const matchesSearch = sidebarSearch === '' ||
        topic.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
        topic.summary.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
        topic.subtitle.toLowerCase().includes(sidebarSearch.toLowerCase());

      if (!matchesSearch) return false;

      // Category filter
      if (filterMode === 'bookmarked') {
        return progress.bookmarkedTopicIds.includes(topic.id);
      }
      if (filterMode === 'completed') {
        return progress.completedTopicIds.includes(topic.id);
      }
      return true;
    });
  };

  const totalTopics = chapters.reduce((acc, ch) => acc + ch.topics.length, 0);
  const completedCount = progress.completedTopicIds.length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800/80">
        {/* Top Filters & Search */}
        <div className="p-4 border-b border-slate-800 space-y-3 shrink-0 bg-slate-950/95">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search Vue 3 topics..."
                value={sidebarSearch}
                onChange={e => setSidebarSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-8 pr-7 py-1.5 text-xs text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-emerald-500 transition-colors"
              />
              {sidebarSearch && (
                <button
                  onClick={() => setSidebarSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 lg:hidden transition-colors"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex rounded-lg bg-slate-900 p-1 border border-slate-800/80 text-[11px] font-semibold">
            <button
              onClick={() => {
                sounds.playClick();
                setFilterMode('all');
              }}
              className={`flex-1 py-1 rounded-md text-center transition-all ${
                filterMode === 'all'
                  ? 'bg-emerald-600 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All ({totalTopics})
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setFilterMode('bookmarked');
              }}
              className={`flex-1 py-1 rounded-md text-center transition-all flex items-center justify-center gap-1 ${
                filterMode === 'bookmarked'
                  ? 'bg-emerald-600 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bookmark className="w-3 h-3" /> Saved ({progress.bookmarkedTopicIds.length})
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setFilterMode('completed');
              }}
              className={`flex-1 py-1 rounded-md text-center transition-all flex items-center justify-center gap-1 ${
                filterMode === 'completed'
                  ? 'bg-emerald-600 text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3 h-3" /> Done ({completedCount})
            </button>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="px-4 py-3 border-b border-slate-800/80 bg-slate-900/30 shrink-0">
          <div className="flex items-center justify-between text-xs mb-1.5 font-mono">
            <span className="text-slate-400">Mastery Progress</span>
            <span className="text-emerald-400 font-bold">{completedCount} / {totalTopics} ({progressPercent}%)</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400"
            />
          </div>
        </div>

        {/* Chapters & Topics Accordion List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scrollbar">
          {chapters.map(chapter => {
            const filteredTopics = getFilteredTopics(chapter.topics);
            if (filteredTopics.length === 0 && sidebarSearch !== '') {
              return null;
            }
            const isExpanded = expandedChapters[chapter.id] !== false;

            return (
              <div
                key={chapter.id}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/20 overflow-hidden"
              >
                {/* Chapter Accordion Header */}
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full p-3 flex items-center justify-between text-left hover:bg-slate-900/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="p-1.5 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 shrink-0">
                      {chapterIcons[chapter.iconName] || <Layers className="w-4 h-4" />}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Chapter 0{chapter.number}
                      </div>
                      <div className="font-bold text-xs text-slate-200 truncate">
                        {chapter.title}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono text-slate-500">
                      {filteredTopics.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Topics Sub-list */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-slate-800/60 divide-y divide-slate-800/40 bg-slate-950/40"
                    >
                      {filteredTopics.map(topic => {
                        const isActive = activeTopicId === topic.id;
                        const isCompleted = progress.completedTopicIds.includes(topic.id);
                        const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);

                        return (
                          <div
                            key={topic.id}
                            className={`group relative flex items-center justify-between p-2.5 transition-all cursor-pointer ${
                              isActive
                                ? 'bg-emerald-950/40 border-l-2 border-emerald-400 text-white'
                                : 'hover:bg-slate-900/50 text-slate-300'
                            }`}
                            onClick={() => handleSelectTopic(topic.id)}
                          >
                            <div className="flex items-start gap-2.5 min-w-0">
                              <span className="mt-0.5 shrink-0">
                                {isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                ) : (
                                  <Circle className="w-4 h-4 text-slate-600 group-hover:text-slate-400" />
                                )}
                              </span>

                              <div className="min-w-0">
                                <div className={`text-xs font-semibold leading-snug truncate ${
                                  isActive ? 'text-emerald-300 font-bold' : ''
                                }`}>
                                  {topic.title}
                                </div>
                                <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 font-mono">
                                  <span className={`px-1.5 py-0.2 rounded border text-[9px] ${levelBadgeColors[topic.level]}`}>
                                    {topic.level}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-2.5 h-2.5" /> {topic.estimatedMinutes}m
                                  </span>
                                </div>
                              </div>
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleBookmark(topic.id);
                              }}
                              className="p-1 rounded text-slate-600 hover:text-amber-400 transition-colors opacity-0 group-hover:opacity-100"
                            >
                              {isBookmarked ? (
                                <BookmarkCheck className="w-3.5 h-3.5 text-amber-400 opacity-100" />
                              ) : (
                                <Bookmark className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
  );

  return (
    <>
      {/* Desktop In-Flow Sticky Sidebar */}
      <aside className="hidden lg:flex sticky top-16 z-30 h-[calc(100vh-4rem)] w-80 shrink-0 rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile Backdrop & Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            {/* Dark overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Slide-in sidebar container */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-80 max-w-[85vw] h-full shadow-2xl z-10 flex flex-col bg-slate-950 border-r border-slate-800"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

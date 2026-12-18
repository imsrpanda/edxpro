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
  X,
  Flame,
  Globe,
  Sliders,
  Image,
  Code
} from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { sounds } from '../utils/sound';

const chapterIcons: Record<string, React.ReactNode> = {
  Layers: <Layers className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Sliders: <Sliders className="w-4 h-4" />,
  Image: <Image className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
  Globe: <Globe className="w-4 h-4" />,
  Code: <Code className="w-4 h-4" />,
};

const levelBadgeColors: Record<Level, string> = {
  Beginner: 'text-orange-400 bg-orange-950/60 border-orange-800/60',
  Intermediate: 'text-amber-400 bg-amber-950/60 border-amber-800/60',
  Advanced: 'text-rose-400 bg-rose-950/60 border-rose-800/60',
  Master: 'text-purple-400 bg-purple-950/60 border-purple-800/60',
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
    'ch-semantic-architecture': true,
    'ch-interactive-elements': true,
    'ch-forms-and-validation': true,
    'ch-media-and-performance': true,
    'ch-accessibility-aria': true,
    'ch-head-seo-social': true,
    'ch-web-components-modern-platform': true,
  });

  const toggleChapter = (chapterId: string) => {
    sounds.playClick();
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const handleSelectTopic = (topicId: string) => {
    sounds.playClick();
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
  const progressPercent = Math.round((completedCount / (totalTopics || 1)) * 100);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800/80">
      {/* Sidebar Header & Progress Bar */}
      <div className="p-4 border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
            Mastery Progress
          </span>
          <span className="text-xs font-mono font-bold text-orange-400">
            {completedCount} / {totalTopics} ({progressPercent}%)
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-400"
            animate={{ width: `${progressPercent}%` }}
            transition={{ ease: 'easeInOut', duration: 0.3 }}
          />
        </div>

        {/* Quick Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={sidebarSearch}
            onChange={(e) => setSidebarSearch(e.target.value)}
            placeholder="Search HTML topics..."
            className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-colors"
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

        {/* Filter Pills */}
        <div className="grid grid-cols-3 gap-1.5 text-xs font-mono">
          <button
            onClick={() => {
              sounds.playClick();
              setFilterMode('all');
            }}
            className={`py-1 px-2 rounded-lg text-center font-bold transition-all ${
              filterMode === 'all'
                ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                : 'bg-slate-900/60 text-slate-400 hover:text-white'
            }`}
          >
            All ({totalTopics})
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setFilterMode('bookmarked');
            }}
            className={`py-1 px-2 rounded-lg text-center font-bold transition-all ${
              filterMode === 'bookmarked'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-slate-900/60 text-slate-400 hover:text-white'
            }`}
          >
            Saved ({progress.bookmarkedTopicIds.length})
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setFilterMode('completed');
            }}
            className={`py-1 px-2 rounded-lg text-center font-bold transition-all ${
              filterMode === 'completed'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'bg-slate-900/60 text-slate-400 hover:text-white'
            }`}
          >
            Done ({completedCount})
          </button>
        </div>
      </div>

      {/* Chapters & Topics Accordion List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scrollbar">
        {chapters.map((ch) => {
          const filteredTopics = getFilteredTopics(ch.topics);
          if (filteredTopics.length === 0 && sidebarSearch !== '') {
            return null;
          }

          const isExpanded = expandedChapters[ch.id] ?? true;
          const chapterCompletedCount = ch.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;

          return (
            <div key={ch.id} className="rounded-2xl border border-slate-900/80 bg-slate-950/40 overflow-hidden">
              {/* Chapter Accordion Header */}
              <button
                onClick={() => toggleChapter(ch.id)}
                className="w-full p-3 flex items-center justify-between text-left hover:bg-slate-900/50 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <div className="w-7 h-7 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                    {chapterIcons[ch.iconName] || <Flame className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                      Chapter 0{ch.number}
                    </span>
                    <h3 className="text-xs font-bold text-slate-200 group-hover:text-white truncate">
                      {ch.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono text-slate-500">
                    {chapterCompletedCount}/{ch.topics.length}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </div>
              </button>

              {/* Topics List */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="p-1 space-y-1 border-t border-slate-900/90">
                      {filteredTopics.map((topic) => {
                        const isCurrent = topic.id === activeTopicId;
                        const isDone = progress.completedTopicIds.includes(topic.id);
                        const isSaved = progress.bookmarkedTopicIds.includes(topic.id);

                        return (
                          <div
                            key={topic.id}
                            className={`group rounded-xl transition-all flex items-center justify-between p-2 cursor-pointer ${
                              isCurrent
                                ? 'bg-orange-500/15 border border-orange-500/40 text-orange-200'
                                : 'hover:bg-slate-900/60 text-slate-400 hover:text-slate-200'
                            }`}
                            onClick={() => handleSelectTopic(topic.id)}
                          >
                            <div className="flex items-center gap-2.5 min-w-0 flex-1">
                              {isDone ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                              ) : (
                                <Circle className="w-3.5 h-3.5 text-slate-600 group-hover:text-slate-400 shrink-0" />
                              )}
                              <div className="min-w-0">
                                <span className={`text-xs block truncate ${isCurrent ? 'font-bold text-white' : 'font-medium'}`}>
                                  {topic.title}
                                </span>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className={`text-[9px] px-1.5 py-0.2 rounded border font-mono ${levelBadgeColors[topic.level]}`}>
                                    {topic.level}
                                  </span>
                                  <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                                    <Clock className="w-2.5 h-2.5" /> {topic.estimatedMinutes}m
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Bookmark Toggle Icon */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                sounds.playClick();
                                toggleBookmark(topic.id);
                              }}
                              className={`p-1 rounded hover:bg-slate-800 transition-colors shrink-0 ${
                                isSaved ? 'text-amber-400' : 'text-slate-600 opacity-0 group-hover:opacity-100'
                              }`}
                              title={isSaved ? 'Remove bookmark' : 'Bookmark topic'}
                            >
                              {isSaved ? (
                                <BookmarkCheck className="w-3.5 h-3.5" />
                              ) : (
                                <Bookmark className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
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
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block fixed lg:sticky top-16 z-40 h-[calc(100vh-4rem)] w-80 shrink-0 rounded-2xl overflow-hidden border border-slate-800/80 shadow-2xl">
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
              className="relative w-80 max-w-[85vw] h-full shadow-2xl z-10"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

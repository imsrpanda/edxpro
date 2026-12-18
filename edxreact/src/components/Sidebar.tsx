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
  TrendingUp, 
  Layers, 
  Filter 
} from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { sounds } from '../utils/sound';

const chapterIcons: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  TrendingUp: <TrendingUp className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
};

const levelBadgeColors: Record<Level, string> = {
  Beginner: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60',
  Intermediate: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60',
  Advanced: 'text-amber-400 bg-amber-950/60 border-amber-800/60',
  Master: 'text-rose-400 bg-rose-950/60 border-rose-800/60',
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
    'chapter-1': true,
    'chapter-2': true,
    'chapter-3': true,
    'chapter-4': true,
    'chapter-5': true,
    'chapter-6': true,
    'chapter-7': true,
  });

  const toggleChapter = (chapterId: string) => {
    sounds.playClick();
    setExpandedChapters(prev => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const handleSelectTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  // Filter topics
  const filteredChapters = chapters.map(ch => {
    const matchingTopics = ch.topics.filter(t => {
      const matchesSearch = t.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
                            t.subtitle.toLowerCase().includes(sidebarSearch.toLowerCase());
      if (!matchesSearch) return false;

      if (filterMode === 'bookmarked') {
        return progress.bookmarkedTopicIds.includes(t.id);
      }
      if (filterMode === 'completed') {
        return progress.completedTopicIds.includes(t.id);
      }
      return true;
    });

    return { ...ch, topics: matchingTopics };
  }).filter(ch => ch.topics.length > 0);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-950/95 backdrop-blur-xl border-r border-slate-800/80">
        {/* Search & Filter Header */}
        <div className="p-4 border-b border-slate-800/80 space-y-3">
          <input
            type="text"
            value={sidebarSearch}
            onChange={e => setSidebarSearch(e.target.value)}
            placeholder="Filter topics..."
            className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
          />

          <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800 text-[11px] font-medium text-slate-400">
            <button
              onClick={() => {
                sounds.playSwitch();
                setFilterMode('all');
              }}
              className={`flex-1 py-1 rounded-lg text-center transition-all ${
                filterMode === 'all' ? 'bg-cyan-500 text-slate-950 font-bold' : 'hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setFilterMode('bookmarked');
              }}
              className={`flex-1 py-1 rounded-lg text-center transition-all flex items-center justify-center gap-1 ${
                filterMode === 'bookmarked' ? 'bg-cyan-500 text-slate-950 font-bold' : 'hover:text-slate-200'
              }`}
            >
              <Bookmark className="w-3 h-3" /> Saved ({progress.bookmarkedTopicIds.length})
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setFilterMode('completed');
              }}
              className={`flex-1 py-1 rounded-lg text-center transition-all flex items-center justify-center gap-1 ${
                filterMode === 'completed' ? 'bg-cyan-500 text-slate-950 font-bold' : 'hover:text-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3 h-3" /> Done
            </button>
          </div>
        </div>

        {/* Chapters & Topics List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-4">
          {filteredChapters.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 italic">
              No matching topics found.
            </div>
          ) : (
            filteredChapters.map(chapter => {
              const isExpanded = expandedChapters[chapter.id] ?? true;
              const completedInChapter = chapter.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;

              return (
                <div key={chapter.id} className="space-y-1">
                  {/* Chapter Header */}
                  <button
                    onClick={() => toggleChapter(chapter.id)}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-900/60 transition-colors text-left group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="p-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 group-hover:border-cyan-500/40 transition-colors">
                        {chapterIcons[chapter.iconName] || <Cpu className="w-4 h-4" />}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                          Ch {chapter.number}: {chapter.title}
                        </div>
                        <div className="text-[10px] text-slate-500 flex items-center gap-2">
                          <span>{completedInChapter}/{chapter.topics.length} done</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border uppercase ${levelBadgeColors[chapter.level]}`}>
                        {chapter.level}
                      </span>
                      {isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                      )}
                    </div>
                  </button>

                  {/* Topics under Chapter */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-2 space-y-1 overflow-hidden"
                      >
                        {chapter.topics.map(topic => {
                          const isActive = activeTopicId === topic.id;
                          const isCompleted = progress.completedTopicIds.includes(topic.id);
                          const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);

                          return (
                            <div
                              key={topic.id}
                              className={`group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all cursor-pointer ${
                                isActive
                                  ? 'bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 font-semibold shadow-sm shadow-cyan-950'
                                  : 'hover:bg-slate-900/50 text-slate-400 hover:text-slate-200 border border-transparent'
                              }`}
                              onClick={() => handleSelectTopic(topic.id)}
                            >
                              <div className="flex items-center gap-2.5 truncate">
                                {isCompleted ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                ) : (
                                  <Circle className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                                )}
                                <span className="truncate">{topic.title}</span>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0 opacity-80 group-hover:opacity-100">
                                <span className="text-[10px] text-slate-500 font-mono flex items-center gap-0.5">
                                  <Clock className="w-2.5 h-2.5" /> {topic.estimatedMinutes}m
                                </span>

                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleBookmark(topic.id);
                                  }}
                                  className="p-0.5 text-slate-500 hover:text-cyan-400 transition-colors"
                                  title={isBookmarked ? 'Remove bookmark' : 'Bookmark topic'}
                                >
                                  {isBookmarked ? (
                                    <BookmarkCheck className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/20" />
                                  ) : (
                                    <Bookmark className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950 text-center text-[11px] font-mono text-slate-500">
          React 19 • TypeScript • Concurrent Architecture
        </div>
      </div>
  );

  return (
    <>
      {/* Desktop In-Flow Sticky Sidebar */}
      <aside className="hidden lg:flex sticky top-16 z-30 h-[calc(100vh-4rem)] w-80 shrink-0 border-r border-slate-800/80 bg-slate-950/95 backdrop-blur-xl flex-col">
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

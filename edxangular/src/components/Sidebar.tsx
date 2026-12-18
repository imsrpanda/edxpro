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
  FileCheck,
  Route,
  Layers,
  Shield,
  Filter
} from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { sounds } from '../utils/sound';

const chapterIcons: Record<string, React.ReactNode> = {
  Shield: <Shield className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  FileCheck: <FileCheck className="w-4 h-4" />,
  Route: <Route className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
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
    'ch-foundations': true,
    'ch-signals': true,
    'ch-di': true,
    'ch-change-detection': true,
    'ch-forms-http': true,
    'ch-routing-lazy': true,
    'ch-enterprise-ngrx': true,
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
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800/80">
      {/* Top Filters & Search */}
      <div className="p-4 border-b border-slate-800 space-y-3 shrink-0 bg-slate-950/95">
        <input
          type="text"
          value={sidebarSearch}
          onChange={e => setSidebarSearch(e.target.value)}
          placeholder="Filter topics..."
          className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-rose-500"
        />

        <div className="flex rounded-lg bg-slate-900 p-1 border border-slate-800/80">
          <button
            onClick={() => { sounds.playClick(); setFilterMode('all'); }}
            className={`flex-1 py-1 rounded-md text-[11px] font-semibold transition-all ${filterMode === 'all' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
          >
            All ({chapters.reduce((a, c) => a + c.topics.length, 0)})
          </button>
          <button
            onClick={() => { sounds.playClick(); setFilterMode('bookmarked'); }}
            className={`flex-1 py-1 rounded-md text-[11px] font-semibold transition-all ${filterMode === 'bookmarked' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
          >
            Saved ({progress.bookmarkedTopicIds.length})
          </button>
          <button
            onClick={() => { sounds.playClick(); setFilterMode('completed'); }}
            className={`flex-1 py-1 rounded-md text-[11px] font-semibold transition-all ${filterMode === 'completed' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
          >
            Done ({progress.completedTopicIds.length})
          </button>
        </div>
      </div>

      {/* Scrollable Chapter & Topic Navigation */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {filteredChapters.map(chapter => {
          const isExpanded = expandedChapters[chapter.id] !== false;
          const completedInChapter = chapter.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;

          return (
            <div key={chapter.id} className="space-y-1">
              {/* Chapter Accordion Header */}
              <button
                onClick={() => toggleChapter(chapter.id)}
                className="w-full flex items-center justify-between p-2 rounded-xl text-left hover:bg-slate-900/60 text-slate-300 hover:text-white transition-colors group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-rose-400 group-hover:border-rose-500/40 transition-colors">
                    {chapterIcons[chapter.iconName] || <Layers className="w-4 h-4" />}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-rose-400 tracking-wider uppercase font-bold">
                      Chapter {chapter.number}
                    </div>
                    <div className="text-xs font-bold text-slate-200 truncate group-hover:text-rose-300">
                      {chapter.title}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono text-slate-500">
                    {completedInChapter}/{chapter.topics.length}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                  )}
                </div>
              </button>

              {/* Topic Items in Chapter */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-0.5 pl-3 pt-0.5 border-l border-slate-800/80 ml-4"
                  >
                    {chapter.topics.map(topic => {
                      const isActive = topic.id === activeTopicId;
                      const isCompleted = progress.completedTopicIds.includes(topic.id);
                      const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);

                      return (
                        <div
                          key={topic.id}
                          className={`group flex items-center justify-between rounded-xl p-2 transition-all cursor-pointer ${isActive
                              ? 'bg-rose-950/40 border border-rose-500/40 text-rose-200 shadow-md shadow-rose-950/30'
                              : 'hover:bg-slate-900/50 text-slate-400 hover:text-slate-200'
                            }`}
                          onClick={() => handleSelectTopic(topic.id)}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-rose-400' : 'text-slate-600'}`} />
                            )}
                            <span className={`text-xs truncate ${isActive ? 'font-bold text-white' : ''}`}>
                              {topic.title}
                            </span>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark(topic.id);
                            }}
                            className="p-1 text-slate-500 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Topic'}
                          >
                            {isBookmarked ? (
                              <BookmarkCheck className="w-3.5 h-3.5 text-rose-400 opacity-100" />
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
      <aside className="hidden lg:flex sticky top-16 z-30 h-[calc(100vh-4rem)] w-80 shrink-0 border-r border-slate-800/80 bg-slate-950 flex-col">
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

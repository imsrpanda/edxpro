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
  Search,
  X,
  Code2
} from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { sounds } from '../utils/sound';

const chapterIcons: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-4 h-4" />,
  Layers: <Layers className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Activity: <Activity className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
};

const levelBadgeColors: Record<Level, string> = {
  Beginner: 'text-amber-400 bg-amber-950/60 border-amber-800/60',
  Intermediate: 'text-yellow-400 bg-yellow-950/60 border-yellow-800/60',
  Advanced: 'text-orange-400 bg-orange-950/60 border-orange-800/60',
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
    'ch-foundations': true,
    'ch-closures-prototypes': true,
    'ch-async-event-loop': true,
    'ch-dom-web-apis': true,
    'ch-functional-iterators': true,
    'ch-modules-performance': true,
    'ch-security-modern-enterprise': true,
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

  const getFilteredTopics = (chapterTopics: typeof chapters[0]['topics']) => {
    return chapterTopics.filter(topic => {
      const matchesSearch = sidebarSearch === '' ||
        topic.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
        topic.summary.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
        topic.subtitle.toLowerCase().includes(sidebarSearch.toLowerCase());

      if (!matchesSearch) return false;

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
            JS Mastery Progress
          </span>
          <span className="text-xs font-mono font-bold text-yellow-400">
            {completedCount} / {totalTopics} ({progressPercent}%)
          </span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500"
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
            placeholder="Search JS topics..."
            className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-yellow-400 transition-colors"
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
                ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/40'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-900'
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
                ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/40'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-900'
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
                ? 'bg-yellow-400/20 text-yellow-300 border border-yellow-400/40'
                : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            Done ({completedCount})
          </button>
        </div>
      </div>

      {/* Chapters & Topics Accordion */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        {chapters.map(chapter => {
          const filteredTopics = getFilteredTopics(chapter.topics);
          const isExpanded = expandedChapters[chapter.id] ?? true;
          const chapterCompleted = chapter.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;

          if (sidebarSearch && filteredTopics.length === 0) return null;

          return (
            <div key={chapter.id} className="rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden">
              <button
                onClick={() => toggleChapter(chapter.id)}
                className="w-full p-3 flex items-center justify-between text-left hover:bg-slate-900/80 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <span className="p-1.5 rounded-lg bg-yellow-400/10 text-yellow-400 shrink-0">
                    {chapterIcons[chapter.iconName] || <Zap className="w-4 h-4" />}
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono uppercase text-slate-400 block tracking-wider">
                      Chapter 0{chapter.number}
                    </span>
                    <span className="text-xs font-bold text-white truncate block">
                      {chapter.title}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[10px] font-mono text-slate-400">
                    {chapterCompleted}/{chapter.topics.length}
                  </span>
                  {isExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Topics list */}
              {isExpanded && (
                <div className="p-1.5 space-y-1 bg-slate-950/40 border-t border-slate-800/60">
                  {filteredTopics.map(topic => {
                    const isActive = activeTopicId === topic.id;
                    const isDone = progress.completedTopicIds.includes(topic.id);
                    const isSaved = progress.bookmarkedTopicIds.includes(topic.id);

                    return (
                      <div
                        key={topic.id}
                        onClick={() => handleSelectTopic(topic.id)}
                        className={`group relative p-2.5 rounded-xl cursor-pointer transition-all flex items-start gap-2.5 ${
                          isActive
                            ? 'bg-gradient-to-r from-yellow-400/15 via-yellow-400/5 to-transparent border border-yellow-400/30'
                            : 'hover:bg-slate-900/70 border border-transparent'
                        }`}
                      >
                        <div className="pt-0.5 shrink-0">
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Circle className={`w-3.5 h-3.5 ${isActive ? 'text-yellow-400' : 'text-slate-600'}`} />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className={`text-xs leading-snug line-clamp-2 ${isActive ? 'text-yellow-300 font-bold' : 'text-slate-300 font-medium group-hover:text-white'}`}>
                            {topic.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1 text-[10px] font-mono text-slate-400">
                            <span className={`px-1.5 py-0.2 rounded border text-[9px] ${levelBadgeColors[topic.level]}`}>
                              {topic.level}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5" />
                              {topic.estimatedMinutes}m
                            </span>
                          </div>
                        </div>

                        {isSaved && (
                          <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0 mt-1" />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-80 shrink-0 h-[calc(100vh-5rem)] sticky top-20 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-80 max-w-[85vw] h-full z-10"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  Circle, 
  Bookmark, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  Clock, 
  Cpu, 
  Zap, 
  Boxes, 
  ShieldCheck, 
  Shield, 
  Search,
  X,
  Code2,
  GitBranch
} from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { Level } from '../types';
import { sounds } from '../utils/sound';

const chapterIcons: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-4 h-4" />,
  Boxes: <Boxes className="w-4 h-4" />,
  GitBranch: <GitBranch className="w-4 h-4" />,
  Cpu: <Cpu className="w-4 h-4" />,
  Sparkles: <Sparkles className="w-4 h-4" />,
  Zap: <Zap className="w-4 h-4" />,
  Shield: <Shield className="w-4 h-4" />,
  Code2: <Code2 className="w-4 h-4" />,
};

const levelBadgeColors: Record<Level, string> = {
  Beginner: 'text-blue-400 bg-blue-950/60 border-blue-800/60',
  Intermediate: 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60',
  Advanced: 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60',
  Master: 'text-purple-400 bg-purple-950/60 border-purple-800/60',
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { progress, activeTopicId, setActiveTopicId } = useProgress();
  const [filterMode, setFilterMode] = useState<'all' | 'bookmarked' | 'completed'>('all');
  const [sidebarSearch, setSidebarSearch] = useState<string>('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    'ch-foundations': true,
    'ch-objects-interfaces': true,
    'ch-unions-narrowing': true,
    'ch-generics-constraints': true,
    'ch-advanced-types': true,
    'ch-modern-ts5': true,
    'ch-enterprise-patterns': true,
  });

  const toggleChapter = (chapterId: string) => {
    sounds.playClick();
    setExpandedChapters(prev => ({
      ...prev,
      [chapterId]: !prev[chapterId]
    }));
  };

  const handleSelectTopic = (topicId: string) => {
    sounds.playClick();
    setActiveTopicId(topicId);
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  const totalTopics = chapters.reduce((acc, c) => acc + c.topics.length, 0);
  const completedCount = progress.completedTopicIds.length;
  const progressPercent = Math.round((completedCount / totalTopics) * 100);

  const sidebarContent = (
    <div className="h-full flex flex-col bg-slate-950 border-r border-slate-800/80">
      {/* Header with Stats */}
      <div className="p-4 border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            Mastery Progress
          </span>
          <span className="text-xs font-mono font-bold text-blue-400">
            {completedCount} / {totalTopics} ({progressPercent}%)
          </span>
        </div>

        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Quick Filter Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={sidebarSearch}
            onChange={e => setSidebarSearch(e.target.value)}
            placeholder="Search TS topics..."
            className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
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
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] font-bold">
          <button
            onClick={() => { sounds.playClick(); setFilterMode('all'); }}
            className={`flex-1 py-1 rounded-lg transition-colors cursor-pointer text-center ${
              filterMode === 'all' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({totalTopics})
          </button>
          <button
            onClick={() => { sounds.playClick(); setFilterMode('bookmarked'); }}
            className={`flex-1 py-1 rounded-lg transition-colors cursor-pointer text-center ${
              filterMode === 'bookmarked' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Saved ({progress.bookmarkedTopicIds.length})
          </button>
          <button
            onClick={() => { sounds.playClick(); setFilterMode('completed'); }}
            className={`flex-1 py-1 rounded-lg transition-colors cursor-pointer text-center ${
              filterMode === 'completed' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Done ({completedCount})
          </button>
        </div>
      </div>

      {/* Chapters & Topics List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {chapters.map(chapter => {
          const isExpanded = expandedChapters[chapter.id] ?? true;

          const filteredTopics = chapter.topics.filter(t => {
            const matchesSearch = sidebarSearch === '' || 
              t.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
              t.subtitle.toLowerCase().includes(sidebarSearch.toLowerCase());
            
            if (!matchesSearch) return false;

            if (filterMode === 'bookmarked') return progress.bookmarkedTopicIds.includes(t.id);
            if (filterMode === 'completed') return progress.completedTopicIds.includes(t.id);
            return true;
          });

          if (filteredTopics.length === 0 && sidebarSearch !== '') {
            return null;
          }

          const chapterCompleted = chapter.topics.filter(t => progress.completedTopicIds.includes(t.id)).length;

          return (
            <div
              key={chapter.id}
              className="rounded-2xl border border-slate-800/80 bg-slate-900/40 overflow-hidden"
            >
              {/* Chapter Header */}
              <button
                onClick={() => toggleChapter(chapter.id)}
                className="w-full p-3 flex items-center justify-between text-left hover:bg-slate-900/80 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0 pr-2">
                  <span className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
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
                            ? 'bg-gradient-to-r from-blue-600/20 via-blue-600/10 to-transparent border border-blue-500/40'
                            : 'hover:bg-slate-900/70 border border-transparent'
                        }`}
                      >
                        <div className="pt-0.5 shrink-0">
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          ) : (
                            <Circle className={`w-3.5 h-3.5 ${isActive ? 'text-blue-400' : 'text-slate-600'}`} />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className={`text-xs leading-snug line-clamp-2 ${isActive ? 'text-blue-300 font-bold' : 'text-slate-300 font-medium group-hover:text-white'}`}>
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
                          <Bookmark className="w-3 h-3 text-blue-400 fill-blue-400 shrink-0 mt-1" />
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

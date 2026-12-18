import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronRight, BookOpen, Clock, Zap } from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/sound';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState<string>('');
  const { setActiveTopicId } = useProgress();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        sounds.playClick();
        if (isOpen) onClose();
        else {
          // Open handled by parent or toggle
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allTopics = chapters.flatMap(ch => 
    ch.topics.map(t => ({ ...t, chapterNumber: ch.number, chapterTitle: ch.title }))
  );

  const filteredTopics = allTopics.filter(t => 
    query === '' ||
    t.title.toLowerCase().includes(query.toLowerCase()) ||
    t.subtitle.toLowerCase().includes(query.toLowerCase()) ||
    t.summary.toLowerCase().includes(query.toLowerCase()) ||
    t.chapterTitle.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (topicId: string) => {
    setActiveTopicId(topicId);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-md"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[75vh]"
        >
          {/* Search Header */}
          <div className="p-4 border-b border-slate-800 flex items-center gap-3">
            <Search className="w-5 h-5 text-emerald-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search Vue 3 topics, composition API, pinia, composables..."
              className="w-full bg-transparent border-none text-white text-sm focus:outline-none placeholder-slate-500 font-sans"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
            {filteredTopics.length === 0 ? (
              <div className="py-12 text-center text-slate-500 text-xs font-mono">
                No matching Vue topics found for "{query}".
              </div>
            ) : (
              filteredTopics.map(t => (
                <div
                  key={t.id}
                  onClick={() => handleSelect(t.id)}
                  className="p-3 rounded-xl hover:bg-slate-800/80 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div className="space-y-1 min-w-0 pr-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                      <span className="text-emerald-400 font-bold">Ch 0{t.chapterNumber}</span>
                      <span>•</span>
                      <span className="truncate">{t.chapterTitle}</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-emerald-300 transition-colors truncate">
                      {t.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1">
                      {t.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                      {t.level}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Navigate: <kbd className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300">↑</kbd> <kbd className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300">↓</kbd></span>
            <span>Select: <kbd className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300">Enter</kbd></span>
            <span>Close: <kbd className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-300">Esc</kbd></span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronRight } from 'lucide-react';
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
    sounds.playClick();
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
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[70vh]"
        >
          {/* Search Header */}
          <div className="p-4 border-b border-slate-800 flex items-center gap-3">
            <Search className="w-5 h-5 text-blue-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search TypeScript topics, keywords, utilities (e.g. infer, satisfies, generics)..."
              className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 rounded-lg text-slate-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="hidden sm:inline-block px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-400 border border-slate-700">
              ESC
            </kbd>
          </div>

          {/* Search Results */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredTopics.length > 0 ? (
              filteredTopics.map(topic => (
                <div
                  key={topic.id}
                  onClick={() => handleSelect(topic.id)}
                  className="p-3 rounded-xl hover:bg-slate-800/80 cursor-pointer transition-colors flex items-center justify-between gap-4 group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                      <span className="text-blue-400 font-bold uppercase">
                        Ch 0{topic.chapterNumber}
                      </span>
                      <span>•</span>
                      <span className="truncate">{topic.chapterTitle}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors truncate mt-0.5">
                      {topic.title}
                    </h4>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {topic.subtitle}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 shrink-0 transition-colors" />
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-sm text-slate-500">
                No TypeScript topics matching "{query}"
              </div>
            )}
          </div>

          {/* Footer Quick Tips */}
          <div className="p-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>ProTip: Press ⌘K or Ctrl+K anywhere to open</span>
            <span>{filteredTopics.length} topics available</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

import React, { useState } from 'react';
import { chapters } from '../data/chaptersData';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Bookmark,
  Search,
} from 'lucide-react';

interface SidebarProps {
  currentTopicId: string;
  onSelectTopic: (topicId: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTopicId,
  onSelectTopic,
  isOpenMobile,
  onCloseMobile,
}) => {
  const { isTopicCompleted, isTopicBookmarked, progress } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedChapterIds, setExpandedChapterIds] = useState<string[]>(() =>
    chapters.map((c) => c.id)
  );
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const toggleChapter = (chapterId: string) => {
    setExpandedChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const filteredChapters = chapters
    .map((chapter) => {
      const filteredTopics = chapter.topics.filter((topic) => {
        if (showBookmarksOnly && !isTopicBookmarked(topic.id)) return false;
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          topic.title.toLowerCase().includes(q) ||
          topic.summary.toLowerCase().includes(q) ||
          chapter.title.toLowerCase().includes(q)
        );
      });
      return { ...chapter, topics: filteredTopics };
    })
    .filter((c) => c.topics.length > 0);

  return (
    <>
      {/* Mobile backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed lg:sticky top-16 bottom-0 left-0 z-40 w-80 shrink-0 bg-[#060a17] border-r border-white/10 flex flex-col transition-transform duration-300 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Search & Filter Header */}
        <div className="p-4 border-b border-white/10 space-y-2.5">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics (e.g. 'gil', 'asyncio', 'polars')..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400 transition-colors"
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <button
              onClick={() => setShowBookmarksOnly((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                showBookmarksOnly
                  ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/40'
                  : 'text-slate-400 hover:text-white bg-slate-900/60'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Bookmarks ({progress.bookmarkedTopicIds.length})</span>
            </button>
            <span className="text-[11px] font-mono text-slate-400">
              {progress.completedTopicIds.length} done
            </span>
          </div>
        </div>

        {/* Chapters & Topics Accordion */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5 custom-scrollbar">
          {filteredChapters.map((chapter) => {
            const isExpanded = expandedChapterIds.includes(chapter.id);
            const completedInChapter = chapter.topics.filter((t) =>
              isTopicCompleted(t.id)
            ).length;

            return (
              <div
                key={chapter.id}
                className="rounded-2xl border border-white/5 bg-slate-900/40 overflow-hidden"
              >
                {/* Chapter Title Bar */}
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full p-3 flex items-start justify-between text-left hover:bg-slate-900/80 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start gap-2.5 min-w-0 pr-2">
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0 shadow-sm"
                      style={{ backgroundColor: chapter.color }}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold tracking-wider">
                          Ch {chapter.number}
                        </span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 font-mono">
                          {chapter.level}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-white group-hover:text-yellow-400 transition-colors line-clamp-1 leading-snug">
                        {chapter.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 mt-0.5">
                    <span className="text-[10px] font-mono text-slate-400">
                      {completedInChapter}/{chapter.topics.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Topics List */}
                {isExpanded && (
                  <div className="p-1.5 pt-0 space-y-0.5 border-t border-white/5">
                    {chapter.topics.map((topic, idx) => {
                      const isCurrent = topic.id === currentTopicId;
                      const isDone = isTopicCompleted(topic.id);
                      const isSaved = isTopicBookmarked(topic.id);

                      return (
                        <button
                          key={topic.id}
                          onClick={() => {
                            onSelectTopic(topic.id);
                            onCloseMobile();
                          }}
                          className={`w-full p-2 rounded-xl flex items-center justify-between text-left transition-all cursor-pointer group/topic ${
                            isCurrent
                              ? 'bg-yellow-500/15 border border-yellow-400/40 text-yellow-300 shadow-sm'
                              : 'hover:bg-slate-800/60 text-slate-300 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0 pr-1">
                            <span className="text-[10px] font-mono text-slate-400 w-4 shrink-0">
                              {chapter.number}.{idx + 1}
                            </span>
                            <span className="text-xs font-medium truncate">
                              {topic.title}
                            </span>
                          </div>

                          <div className="flex items-center gap-1 shrink-0 ml-1">
                            {isSaved && (
                              <Bookmark className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                            )}
                            {isDone ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-3 h-3 text-slate-600 group-hover/topic:text-slate-400 shrink-0" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
};

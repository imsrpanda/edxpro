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
  Clock,
  Layers,
  BookMarked,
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
        className={`fixed lg:sticky top-16 bottom-0 left-0 z-40 w-80 shrink-0 bg-[#070b16] border-r border-white/10 flex flex-col transition-transform duration-300 ${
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
              placeholder="Search topics (e.g. 'flex', 'grid', ':has')..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          <div className="flex items-center justify-between text-xs">
            <button
              onClick={() => setShowBookmarksOnly((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                showBookmarksOnly
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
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

        {/* Chapters & Topics List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
          {filteredChapters.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              No matching topics found.
            </div>
          ) : (
            filteredChapters.map((chapter) => {
              const isExpanded = expandedChapterIds.includes(chapter.id);
              const completedInChapter = chapter.topics.filter((t) =>
                isTopicCompleted(t.id)
              ).length;

              return (
                <div
                  key={chapter.id}
                  className="rounded-xl border border-white/5 bg-slate-900/40 overflow-hidden"
                >
                  {/* Chapter Header */}
                  <button
                    onClick={() => toggleChapter(chapter.id)}
                    className="w-full flex items-center justify-between p-3 text-left hover:bg-slate-800/40 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-6 h-6 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {chapter.number}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-200 group-hover:text-white truncate">
                          {chapter.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                          <span>{chapter.level}</span>
                          <span>•</span>
                          <span>
                            {completedInChapter}/{chapter.topics.length} done
                          </span>
                        </div>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>

                  {/* Topics List */}
                  {isExpanded && (
                    <div className="p-1.5 space-y-1 border-t border-white/5 bg-slate-950/60">
                      {chapter.topics.map((topic) => {
                        const isCurrent = topic.id === currentTopicId;
                        const isDone = isTopicCompleted(topic.id);
                        const isBookmarked = isTopicBookmarked(topic.id);

                        return (
                          <button
                            key={topic.id}
                            onClick={() => {
                              onSelectTopic(topic.id);
                              onCloseMobile();
                            }}
                            className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all cursor-pointer ${
                              isCurrent
                                ? 'bg-blue-600 text-white font-semibold shadow-md'
                                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {isDone ? (
                                <CheckCircle2
                                  className={`w-4 h-4 shrink-0 ${
                                    isCurrent ? 'text-white' : 'text-emerald-400'
                                  }`}
                                />
                              ) : (
                                <Circle
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isCurrent ? 'text-blue-200' : 'text-slate-600'
                                  }`}
                                />
                              )}
                              <span className="text-xs truncate">{topic.title}</span>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0 ml-2">
                              {isBookmarked && (
                                <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400" />
                              )}
                              <span
                                className={`text-[10px] font-mono ${
                                  isCurrent ? 'text-blue-100' : 'text-slate-400'
                                }`}
                              >
                                {topic.estimatedMinutes}m
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
};

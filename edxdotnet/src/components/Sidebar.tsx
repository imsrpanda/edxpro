import React, { useState, useMemo } from 'react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import {
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Circle,
  Search,
  BookOpen,
  X,
  Zap,
} from 'lucide-react';
import { sounds } from '../utils/sound';

interface SidebarProps {
  currentTopicId: string;
  onSelectTopic: (id: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTopicId,
  onSelectTopic,
  isOpenMobile,
  onCloseMobile,
}) => {
  const { isTopicCompleted } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  
  // Find which chapter holds the current topic and open it by default
  const activeChapterId = useMemo(() => {
    const found = chapters.find((ch) =>
      ch.topics.some((t) => t.id === currentTopicId)
    );
    return found ? found.id : chapters[0]?.id;
  }, [currentTopicId]);

  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    [activeChapterId || '']: true,
  });

  const toggleChapter = (chapterId: string) => {
    sounds.playClick();
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const filteredChapters = useMemo(() => {
    if (!searchQuery.trim()) return chapters;
    const q = searchQuery.toLowerCase();
    return chapters
      .map((ch) => ({
        ...ch,
        topics: ch.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.summary.toLowerCase().includes(q)
        ),
      }))
      .filter((ch) => ch.topics.length > 0);
  }, [searchQuery]);

  const sidebarContent = (
    <aside className="w-80 h-full flex flex-col bg-[#060a17] border-r border-white/10">
      {/* Search Header */}
      <div className="p-3.5 border-b border-white/10">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search .NET 10 topics, Span<T>, EF Core 10, Aspire..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
      </div>

      {/* Chapters Tree */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filteredChapters.map((chapter) => {
          const isExpanded = !!expandedChapters[chapter.id] || !!searchQuery.trim();
          const completedInChapter = chapter.topics.filter((t) =>
            isTopicCompleted(t.id)
          ).length;

          return (
            <div
              key={chapter.id}
              className="rounded-xl border border-white/5 bg-slate-950/40 overflow-hidden"
            >
              {/* Chapter Header */}
              <button
                onClick={() => toggleChapter(chapter.id)}
                className="w-full flex items-center justify-between p-2.5 text-left hover:bg-white/5 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2 min-w-0 pr-2">
                  <span className="text-base">{chapter.icon}</span>
                  <div className="truncate">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 block font-bold">
                      Chapter {chapter.order}
                    </span>
                    <h4 className="text-xs font-bold text-white truncate">
                      {chapter.title}
                    </h4>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-white/5">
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
                <div className="p-1 space-y-0.5 border-t border-white/5 bg-[#050711]/60">
                  {chapter.topics.map((topic, idx) => {
                    const isSelected = topic.id === currentTopicId;
                    const isCompleted = isTopicCompleted(topic.id);

                    return (
                      <button
                        key={topic.id}
                        onClick={() => {
                          sounds.playClick();
                          onSelectTopic(topic.id);
                          onCloseMobile();
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-purple-600/20 border border-purple-500/40 text-purple-200 shadow-sm'
                            : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0 pr-1">
                          {isCompleted ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          ) : (
                            <Circle className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />
                          )}
                          <div className="truncate">
                            <span className="text-[10px] font-mono text-slate-500 mr-1.5">
                              {chapter.order}.{idx + 1}
                            </span>
                            <span className="text-xs font-medium truncate">
                              {topic.title}
                            </span>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-slate-900 text-purple-400 border border-white/5 flex-shrink-0">
                          +{topic.xpReward || 50}
                        </span>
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
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 h-[calc(100vh-4rem)] sticky top-16 flex-shrink-0 z-10">
        {sidebarContent}
      </div>

      {/* Mobile Sidebar Overlay */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-[85vw] h-full z-10 flex flex-col">
            <div className="absolute top-3 right-3 z-20">
              <button
                onClick={onCloseMobile}
                className="p-1.5 rounded-lg bg-slate-900 border border-white/10 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

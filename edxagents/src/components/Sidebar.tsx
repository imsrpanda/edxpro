import React, { useState, useMemo } from 'react';
import {
  Search,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  Bookmark,
  Bot,
  Brain,
  Plug,
  Network,
  Orbit,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/sound';

interface SidebarProps {
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const chapterIcons: Record<string, React.ReactNode> = {
  Bot: <Bot className="w-4 h-4 text-emerald-400" />,
  Brain: <Brain className="w-4 h-4 text-cyan-400" />,
  Plug: <Plug className="w-4 h-4 text-amber-400" />,
  Network: <Network className="w-4 h-4 text-indigo-400" />,
  Orbit: <Orbit className="w-4 h-4 text-fuchsia-400" />,
  ShieldCheck: <ShieldCheck className="w-4 h-4 text-rose-400" />
};

export const Sidebar: React.FC<SidebarProps> = ({
  selectedTopicId,
  onSelectTopic,
  isOpen,
  onClose
}) => {
  const [search, setSearch] = useState('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({
    'ch-agent-foundations': true,
    'ch-memory-planning': true,
    'ch-mcp-sandboxes': true,
    'ch-multi-agent': true,
    'ch-swarms': true,
    'ch-prod-agents': true
  });

  const { isTopicCompleted, isTopicBookmarked, progress, resetProgress } = useProgress();

  const toggleChapter = (id: string) => {
    sounds.playClick();
    setExpandedChapters((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return chapters;
    return chapters
      .map((ch) => ({
        ...ch,
        topics: ch.topics.filter(
          (t) =>
            t.title.toLowerCase().includes(q) ||
            t.subtitle.toLowerCase().includes(q) ||
            t.summary.toLowerCase().includes(q)
        )
      }))
      .filter((ch) => ch.topics.length > 0);
  }, [search]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-16 left-0 z-50 lg:z-20 h-[calc(100vh-4rem)] w-80 bg-[#090f16] border-r border-slate-800/80 flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-3.5 border-b border-slate-800/80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter 28 agent & swarm lessons..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-900/90 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500/60"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {filteredChapters.map((chapter) => {
            const isExpanded = expandedChapters[chapter.id] ?? true;
            const doneInChapter = chapter.topics.filter((t) => isTopicCompleted(t.id)).length;

            return (
              <div
                key={chapter.id}
                className="rounded-xl border border-slate-800/70 bg-slate-900/40 overflow-hidden"
              >
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full px-3 py-2.5 flex items-start gap-2.5 text-left hover:bg-slate-800/40 transition"
                >
                  <div className="mt-0.5 shrink-0">
                    {chapterIcons[chapter.iconName] || <Bot className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Ch 0{chapter.number} · {chapter.level}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400">
                        {doneInChapter}/{chapter.topics.length}
                      </span>
                    </div>
                    <h3 className="text-xs font-semibold text-slate-200 leading-snug mt-0.5">
                      {chapter.title}
                    </h3>
                  </div>
                  <div className="mt-1 text-slate-500">
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-2 pb-2 space-y-1 border-t border-slate-800/50 pt-1.5">
                    {chapter.topics.map((topic, idx) => {
                      const active = topic.id === selectedTopicId;
                      const completed = isTopicCompleted(topic.id);
                      const bookmarked = isTopicBookmarked(topic.id);

                      return (
                        <button
                          key={topic.id}
                          onClick={() => {
                            sounds.playClick();
                            onSelectTopic(topic.id);
                            onClose();
                          }}
                          className={`w-full px-2.5 py-2 rounded-lg text-left flex items-start gap-2 transition text-xs ${
                            active
                              ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-500/40 shadow-sm'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
                          }`}
                        >
                          <span className="mt-0.5 shrink-0">
                            {completed ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <span
                                className={`inline-block w-4 text-[10px] font-mono ${
                                  active ? 'text-emerald-400 font-bold' : 'text-slate-600'
                                }`}
                              >
                                {chapter.number}.{idx + 1}
                              </span>
                            )}
                          </span>
                          <span className="flex-1 leading-snug font-medium">{topic.title}</span>
                          {bookmarked && (
                            <Bookmark className="w-3 h-3 text-emerald-400 fill-emerald-400 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-3 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-500">
          <span>{progress.completedTopicIds.length} completed · {progress.xp} XP</span>
          <button
            onClick={() => {
              if (window.confirm('Reset all edxagents XP and completed lessons?')) {
                resetProgress();
              }
            }}
            className="flex items-center gap-1 text-slate-500 hover:text-rose-400 transition"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
      </aside>
    </>
  );
};

const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../edxdotnet/src');
const compDir = path.join(srcDir, 'components');
if (!fs.existsSync(compDir)) {
  fs.mkdirSync(compDir, { recursive: true });
}

// 1. main.tsx
fs.writeFileSync(path.join(srcDir, 'main.tsx'), `import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { ProgressProvider } from './context/ProgressContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ProgressProvider>
      <App />
    </ProgressProvider>
  </React.StrictMode>
);
`);

// 2. App.tsx
fs.writeFileSync(path.join(srcDir, 'App.tsx'), `import React, { useState, useMemo } from 'react';
import { chapters, getAllTopics, getTopicById } from './data/chaptersData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { BookReaderView } from './components/BookReaderView';
import { CheatSheetModal } from './components/CheatSheetModal';
import { useProgress } from './context/ProgressContext';
import { ViewMode } from './types';
import { Menu } from 'lucide-react';

export function App() {
  const allTopics = useMemo(() => getAllTopics(), []);
  const [currentTopicId, setCurrentTopicId] = useState<string>(
    allTopics[0]?.id || 'csharp13-toplevel-statements-cli'
  );
  const [viewMode, setViewMode] = useState<ViewMode>('visual');
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const { progress } = useProgress();

  const currentTopicData = useMemo(
    () => getTopicById(currentTopicId),
    [currentTopicId]
  );

  const currentTopicIndex = allTopics.findIndex((t) => t.id === currentTopicId);
  const hasPrev = currentTopicIndex > 0;
  const hasNext = currentTopicIndex < allTopics.length - 1;

  const handleNextTopic = () => {
    if (hasNext) {
      setCurrentTopicId(allTopics[currentTopicIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevTopic = () => {
    if (hasPrev) {
      setCurrentTopicId(allTopics[currentTopicIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050711] text-slate-100 flex flex-col antialiased selection:bg-purple-500/30 selection:text-purple-200">
      {/* Top Navigation */}
      <Navbar
        totalTopics={allTopics.length}
        completedCount={progress.completedTopicIds.length}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
      />

      {/* Mobile Drawer Trigger Bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-2.5 bg-slate-900/60 border-b border-white/5 sticky top-16 z-20 backdrop-blur-md">
        <button
          onClick={() => setIsMobileSidebarOpen(true)}
          className="flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
        >
          <Menu className="w-4 h-4 text-purple-400" />
          <span>Curriculum Syllabus</span>
        </button>
        <span className="text-[11px] font-mono text-purple-400">
          Lesson {currentTopicIndex + 1} of {allTopics.length}
        </span>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex w-full">
        {/* Left Sidebar */}
        <Sidebar
          currentTopicId={currentTopicId}
          onSelectTopic={(id) => {
            setCurrentTopicId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Center Content Viewport */}
        <main className="flex-1 overflow-y-auto min-w-0">
          {viewMode === 'visual' && currentTopicData ? (
            <TopicView
              topic={currentTopicData.topic}
              chapter={currentTopicData.chapter}
              onNextTopic={handleNextTopic}
              onPrevTopic={handlePrevTopic}
              hasNext={hasNext}
              hasPrev={hasPrev}
              onSwitchToBookMode={() => setViewMode('book')}
            />
          ) : (
            <BookReaderView
              onSelectTopic={(id) => {
                setCurrentTopicId(id);
                setViewMode('visual');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}
        </main>
      </div>

      {/* Cheatsheet Modal */}
      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />
    </div>
  );
}
`);

// 3. Navbar.tsx
fs.writeFileSync(path.join(compDir, 'Navbar.tsx'), `import React from 'react';
import { useProgress } from '../context/ProgressContext';
import { ViewMode } from '../types';
import {
  Sparkles,
  Volume2,
  VolumeX,
  BookOpen,
  Eye,
  RotateCcw,
  Zap,
} from 'lucide-react';

interface NavbarProps {
  totalTopics: number;
  completedCount: number;
  viewMode: ViewMode;
  onToggleViewMode: (mode: ViewMode) => void;
  onOpenCheatSheet: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalTopics,
  completedCount,
  viewMode,
  onToggleViewMode,
  onOpenCheatSheet,
}) => {
  const { progress, toggleSound, resetProgress } = useProgress();
  const percent = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#060a17]/90 backdrop-blur-xl border-b border-white/10 px-4 md:px-6 flex items-center justify-between gap-4">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <a
          href="https://edxpro.in"
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-500 via-violet-600 to-indigo-500 flex items-center justify-center text-white font-black shadow-lg group-hover:scale-105 transition-transform shadow-purple-500/20">
            ⚡
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black tracking-tight text-white leading-none">
              edxpro<span className="text-purple-400">.in</span>
            </span>
            <span className="text-[10px] font-mono font-semibold text-purple-300 tracking-wider">
              .NET 9 & C# 13 MASTERCLASS
            </span>
          </div>
        </a>

        {/* Global Hub Backlink */}
        <a
          href="http://localhost:5173"
          className="hidden lg:inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 hover:text-purple-400 px-2 py-0.5 rounded bg-slate-900 border border-white/5 transition-colors ml-2"
        >
          <span>← Skill Atlas</span>
        </a>
      </div>

      {/* Progress & XP Status */}
      <div className="hidden sm:flex items-center gap-4">
        {/* Progress Bar */}
        <div className="flex flex-col w-36 md:w-48">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1">
            <span>Progress</span>
            <span className="text-purple-400 font-bold">{percent}%</span>
          </div>
          <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-400 rounded-full transition-all duration-500"
              style={{ width: \`\${percent}%\` }}
            />
          </div>
        </div>

        {/* XP Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold shadow-sm">
          <Zap className="w-3.5 h-3.5 text-purple-400 fill-purple-400" />
          <span>{progress.xp} XP</span>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center gap-2">
        {/* Cheatsheet Button */}
        <button
          onClick={onOpenCheatSheet}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-400 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
          title="Open .NET 9 Cheatsheet"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span className="hidden md:inline">Cheatsheet</span>
        </button>

        {/* View Mode Toggle */}
        <div className="flex items-center p-0.5 rounded-xl bg-slate-900 border border-white/10">
          <button
            onClick={() => onToggleViewMode('visual')}
            className={\`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer \${
              viewMode === 'visual'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }\`}
            title="Interactive Studio Mode"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Studio</span>
          </button>
          <button
            onClick={() => onToggleViewMode('book')}
            className={\`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer \${
              viewMode === 'book'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }\`}
            title="Continuous Book Reader View"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Book</span>
          </button>
        </div>

        {/* Audio Mute/Unmute */}
        <button
          onClick={toggleSound}
          className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
          title={progress.soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}
        >
          {progress.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-purple-400" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {/* Reset Progress */}
        <button
          onClick={() => {
            if (window.confirm('Reset all .NET 9 learning progress and XP?')) {
              resetProgress();
            }
          }}
          className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
          title="Reset Progress"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
`);

// 4. Sidebar.tsx
fs.writeFileSync(path.join(compDir, 'Sidebar.tsx'), `import React, { useState, useMemo } from 'react';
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
            placeholder="Search .NET 9 topics, Span<T>, EF Core..."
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
                        className={\`w-full flex items-center justify-between p-2 rounded-lg text-left transition-all cursor-pointer \${
                          isSelected
                            ? 'bg-purple-600/20 border border-purple-500/40 text-purple-200 shadow-sm'
                            : 'hover:bg-white/5 text-slate-400 hover:text-slate-200'
                        }\`}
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
`);

console.log('Successfully generated App.tsx, main.tsx, Navbar.tsx, Sidebar.tsx');

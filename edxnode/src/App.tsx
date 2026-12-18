import React, { useState, useMemo } from 'react';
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
    allTopics[0]?.id || 'node-architecture-libuv'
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
    <div className="min-h-screen bg-[#050d0a] text-slate-100 flex flex-col antialiased selection:bg-emerald-600/30 selection:text-emerald-200">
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
          className="flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-white"
        >
          <Menu className="w-4 h-4 text-emerald-400" />
          <span>Curriculum Syllabus</span>
        </button>
        <span className="text-[11px] font-mono text-emerald-400">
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

      {/* Quick Cheatsheet Modal */}
      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />
    </div>
  );
}

export default App;

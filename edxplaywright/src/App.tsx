import React, { useState, useMemo } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { CheatSheetModal } from './components/CheatSheetModal';
import { BookReaderView } from './components/BookReaderView';
import { chapters, getTopicById, getAllTopics } from './data/chaptersData';
import { sounds } from './utils/sound';

const MainApp: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('browser-context-page-isolation');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState<boolean>(false);
  const [isBookMode, setIsBookMode] = useState<boolean>(false);

  const allTopics = useMemo(() => getAllTopics(), []);

  const currentTopic = useMemo(() => {
    return getTopicById(selectedTopicId) || allTopics[0];
  }, [selectedTopicId, allTopics]);

  const currentChapter = useMemo(() => {
    return chapters.find((ch) => ch.id === currentTopic.chapterId) || chapters[0];
  }, [currentTopic]);

  const currentIndex = useMemo(() => {
    return allTopics.findIndex((item) => item.id === currentTopic.id);
  }, [allTopics, currentTopic]);

  const handleNextTopic = () => {
    if (currentIndex < allTopics.length - 1) {
      setSelectedTopicId(allTopics[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevTopic = () => {
    if (currentIndex > 0) {
      setSelectedTopicId(allTopics[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTopic = (id: string) => {
    setSelectedTopicId(id);
    setIsBookMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0b060a] text-slate-100 flex flex-col">
      <Navbar
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        isSidebarOpen={sidebarOpen}
        onOpenCheatSheet={() => setCheatSheetOpen(true)}
        isBookMode={isBookMode}
        onToggleBookMode={() => {
          sounds.playSwitch();
          setIsBookMode((b) => !b);
        }}
      />

      {!isBookMode ? (
        <div className="flex-1 flex">
          <Sidebar
            selectedTopicId={currentTopic.id}
            onSelectTopic={handleSelectTopic}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          <main className="flex-1 min-w-0 overflow-y-auto">
            <TopicView
              topic={currentTopic}
              chapter={currentChapter}
              onNextTopic={handleNextTopic}
              onPrevTopic={handlePrevTopic}
              hasNext={currentIndex < allTopics.length - 1}
              hasPrev={currentIndex > 0}
            />
          </main>
        </div>
      ) : (
        <BookReaderView
          onSelectTopic={handleSelectTopic}
          onExitBookMode={() => {
            sounds.playSwitch();
            setIsBookMode(false);
          }}
        />
      )}

      <CheatSheetModal
        isOpen={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <ProgressProvider>
      <MainApp />
    </ProgressProvider>
  );
}

export default App;

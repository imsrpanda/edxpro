import React, { useState } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { CheatSheetModal } from './components/CheatSheetModal';
import { BookReaderView } from './components/BookReaderView';
import { getTopicById, getAllTopics } from './data/chaptersData';

function AppContent() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('rag-pipeline-embeddings-intuition');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [isBookMode, setIsBookMode] = useState(false);

  const currentTopic = getTopicById(selectedTopicId) || getAllTopics()[0];

  return (
    <div className="min-h-screen bg-[#040b0a] text-slate-100 flex flex-col">
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen((v) => !v)}
        isSidebarOpen={isSidebarOpen}
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
        isBookMode={isBookMode}
        onToggleBookMode={() => setIsBookMode((v) => !v)}
      />

      <div className="flex flex-1">
        {!isBookMode && (
          <Sidebar
            selectedTopicId={currentTopic.id}
            onSelectTopic={setSelectedTopicId}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="flex-1 min-w-0">
          {isBookMode ? (
            <BookReaderView
              onSelectTopic={setSelectedTopicId}
              onExitBookMode={() => setIsBookMode(false)}
            />
          ) : (
            <TopicView topic={currentTopic} onSelectTopic={setSelectedTopicId} />
          )}
        </main>
      </div>

      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppContent />
    </ProgressProvider>
  );
}

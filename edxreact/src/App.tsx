import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { CommandPalette } from './components/CommandPalette';
import { CheatSheetModal } from './components/CheatSheetModal';
import { chapters } from './data/chaptersData';
import { useProgress } from './context/ProgressContext';
import { Menu, X } from 'lucide-react';
import { sounds } from './utils/sound';

export const App: React.FC = () => {
  const { activeTopicId } = useProgress();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);

  // Automatically scroll to top on topic change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeTopicId]);

  // Flatten all topics for sequential navigation
  const allTopics = chapters.flatMap(ch => 
    ch.topics.map(t => ({
      ...t,
      parentChapter: ch,
    }))
  );

  const currentIndex = allTopics.findIndex(t => t.id === activeTopicId);
  const activeTopicWithChapter = currentIndex !== -1 ? allTopics[currentIndex] : allTopics[0];

  const currentTopic = activeTopicWithChapter;
  const currentChapter = activeTopicWithChapter.parentChapter;
  const previousTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : undefined;
  const nextTopic = currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : undefined;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navigation */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
      />

      {/* Main Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Navigation Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Content View Area */}
        <main className="flex-1 min-w-0 pb-16">
          <TopicView
            topic={currentTopic}
            chapter={currentChapter}
            previousTopic={previousTopic}
            nextTopic={nextTopic}
          />
        </main>
      </div>

      {/* Mobile Floating Menu Toggle */}
      <div className="fixed bottom-4 right-4 z-40 lg:hidden">
        <button
          onClick={() => {
            sounds.playClick();
            setSidebarOpen(s => !s);
          }}
          className="p-3.5 rounded-full bg-cyan-500 text-slate-950 font-bold shadow-xl shadow-cyan-500/30 flex items-center justify-center"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Command Palette Modal (Ctrl+K) */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Architecture Cheat Sheet Modal */}
      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />
    </div>
  );
};

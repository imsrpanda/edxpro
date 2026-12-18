import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProgress, ViewMode } from '../types';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface ProgressContextType {
  progress: UserProgress;
  activeTopicId: string;
  setActiveTopicId: (id: string) => void;
  markTopicComplete: (id: string) => void;
  toggleBookmark: (id: string) => void;
  isTopicCompleted: (id: string) => boolean;
  isTopicBookmarked: (id: string) => boolean;
  saveQuizScore: (topicId: string, score: number, total: number) => void;
  toggleSound: () => void;
  triggerCelebration: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
}

const STORAGE_KEY = 'htmlverse_progress_v1';
const VIEW_MODE_KEY = 'htmlverse_view_mode_v1';

const defaultProgress: UserProgress = {
  completedTopicIds: [],
  bookmarkedTopicIds: [],
  quizScores: {},
  xp: 150,
  soundEnabled: true,
  searchHistory: [],
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load progress from localStorage', e);
    }
    return defaultProgress;
  });

  const [activeTopicId, setActiveTopicId] = useState<string>('why-html-meet-skeletor-web-builder');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    try {
      const saved = localStorage.getItem(VIEW_MODE_KEY);
      if (saved === 'visual' || saved === 'book') return saved;
    } catch (e) {
      console.error('Failed to load viewMode', e);
    }
    return 'visual';
  });

  const setViewMode = (mode: ViewMode) => {
    sounds.playSwitch();
    setViewModeState(mode);
    try {
      localStorage.setItem(VIEW_MODE_KEY, mode);
    } catch (e) {
      console.error('Failed to save viewMode', e);
    }
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'visual' ? 'book' : 'visual');
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress', e);
    }
    sounds.setMuted(!progress.soundEnabled);
  }, [progress]);

  const markTopicComplete = (id: string) => {
    setProgress(prev => {
      if (prev.completedTopicIds.includes(id)) {
        return {
          ...prev,
          completedTopicIds: prev.completedTopicIds.filter(t => t !== id),
        };
      }
      return {
        ...prev,
        completedTopicIds: [...prev.completedTopicIds, id],
        xp: prev.xp + 100,
      };
    });
  };

  const toggleBookmark = (id: string) => {
    sounds.playClick();
    setProgress(prev => {
      const isBookmarked = prev.bookmarkedTopicIds.includes(id);
      return {
        ...prev,
        bookmarkedTopicIds: isBookmarked
          ? prev.bookmarkedTopicIds.filter(t => t !== id)
          : [...prev.bookmarkedTopicIds, id],
      };
    });
  };

  const isTopicCompleted = (id: string) => progress.completedTopicIds.includes(id);
  const isTopicBookmarked = (id: string) => progress.bookmarkedTopicIds.includes(id);

  const saveQuizScore = (topicId: string, score: number, total: number) => {
    setProgress(prev => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [topicId]: { score, total, completedAt: new Date().toISOString() },
      },
      xp: prev.xp + score * 50,
    }));
  };

  const toggleSound = () => {
    setProgress(prev => {
      const nextSound = !prev.soundEnabled;
      sounds.setMuted(!nextSound);
      if (nextSound) sounds.playClick();
      return { ...prev, soundEnabled: nextSound };
    });
  };

  const triggerCelebration = () => {
    sounds.playLevelUp();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#E34F26', '#F97316', '#F59E0B', '#38BDF8', '#10B981'],
    });
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        activeTopicId,
        setActiveTopicId,
        markTopicComplete,
        toggleBookmark,
        isTopicCompleted,
        isTopicBookmarked,
        saveQuizScore,
        toggleSound,
        triggerCelebration,
        searchQuery,
        setSearchQuery,
        viewMode,
        setViewMode,
        toggleViewMode,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress must be used within ProgressProvider');
  return context;
};

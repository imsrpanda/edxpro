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

const STORAGE_KEY = 'tsverse_progress_v1';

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

  const [activeTopicId, setActiveTopicId] = useState<string>('static-vs-dynamic-tsc');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_view_mode`);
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
      localStorage.setItem(`${STORAGE_KEY}_view_mode`, mode);
    } catch (e) {
      console.error('Failed to save viewMode', e);
    }
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'visual' ? 'book' : 'visual');
  };

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [progress]);

  // Keep sound helper in sync
  useEffect(() => {
    sounds.enabled = progress.soundEnabled;
  }, [progress.soundEnabled]);

  const markTopicComplete = (id: string) => {
    setProgress(prev => {
      if (prev.completedTopicIds.includes(id)) return prev;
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
      const exists = prev.bookmarkedTopicIds.includes(id);
      return {
        ...prev,
        bookmarkedTopicIds: exists
          ? prev.bookmarkedTopicIds.filter(item => item !== id)
          : [...prev.bookmarkedTopicIds, id],
      };
    });
  };

  const isTopicCompleted = (id: string) => progress.completedTopicIds.includes(id);
  const isTopicBookmarked = (id: string) => progress.bookmarkedTopicIds.includes(id);

  const saveQuizScore = (topicId: string, score: number, total: number) => {
    const isPassing = score === total;
    const earnedXp = score * 50;
    
    setProgress(prev => {
      const alreadyPassed = prev.quizScores[topicId]?.score === total;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [topicId]: {
            score,
            total,
            completedAt: new Date().toISOString(),
          },
        },
        xp: alreadyPassed ? prev.xp : prev.xp + earnedXp,
      };
    });

    if (isPassing) {
      markTopicComplete(topicId);
      sounds.playSuccess();
    }
  };

  const toggleSound = () => {
    setProgress(prev => {
      const next = !prev.soundEnabled;
      sounds.enabled = next;
      return { ...prev, soundEnabled: next };
    });
  };

  const triggerCelebration = () => {
    sounds.playLevelUp();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3178C6', '#60A5FA', '#38BDF8', '#FFFFFF'],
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
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

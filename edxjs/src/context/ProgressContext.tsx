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

const STORAGE_KEY = 'jsverse_progress_v1';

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

  const [activeTopicId, setActiveTopicId] = useState<string>('variables-memory-tdz');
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

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [progress]);

  const toggleSound = () => {
    const nextSound = !progress.soundEnabled;
    sounds.setMuted(!nextSound);
    setProgress(prev => ({ ...prev, soundEnabled: nextSound }));
    if (nextSound) {
      sounds.playClick();
    }
  };

  const markTopicComplete = (id: string) => {
    setProgress(prev => {
      const alreadyDone = prev.completedTopicIds.includes(id);
      const nextDone = alreadyDone
        ? prev.completedTopicIds.filter(t => t !== id)
        : [...prev.completedTopicIds, id];
      
      const xpDelta = alreadyDone ? -50 : 100;
      return {
        ...prev,
        completedTopicIds: nextDone,
        xp: Math.max(0, prev.xp + xpDelta)
      };
    });
  };

  const toggleBookmark = (id: string) => {
    setProgress(prev => {
      const isBookmarked = prev.bookmarkedTopicIds.includes(id);
      return {
        ...prev,
        bookmarkedTopicIds: isBookmarked
          ? prev.bookmarkedTopicIds.filter(t => t !== id)
          : [...prev.bookmarkedTopicIds, id]
      };
    });
  };

  const isTopicCompleted = (id: string) => progress.completedTopicIds.includes(id);
  const isTopicBookmarked = (id: string) => progress.bookmarkedTopicIds.includes(id);

  const saveQuizScore = (topicId: string, score: number, total: number) => {
    setProgress(prev => {
      const existing = prev.quizScores[topicId];
      const isFirstPerfect = score === total && (!existing || existing.score < total);
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [topicId]: {
            score,
            total,
            completedAt: new Date().toISOString()
          }
        },
        xp: isFirstPerfect ? prev.xp + 100 : prev.xp
      };
    });
  };

  const triggerCelebration = () => {
    sounds.playLevelUp();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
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

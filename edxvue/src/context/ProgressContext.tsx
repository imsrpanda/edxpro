import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProgress, ViewMode } from '../types';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface ProgressContextType {
  progress: UserProgress;
  activeTopicId: string;
  setActiveTopicId: (id: string) => void;
  markTopicComplete: (topicId: string) => void;
  saveQuizScore: (topicId: string, score: number, xpGained: number) => void;
  recordQuizScore: (topicId: string, score: number, totalQuestions: number) => void;
  toggleBookmark: (topicId: string) => void;
  toggleSound: () => void;
  triggerCelebration: () => void;
  resetProgress: () => void;
  isTopicCompleted: (topicId: string) => boolean;
  isTopicBookmarked: (topicId: string) => boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
}

const STORAGE_KEY = 'vueverse_progress_v1';

const defaultProgress: UserProgress = {
  completedTopicIds: [],
  quizScores: {},
  xp: 150, // Welcome bonus XP
  bookmarkedTopicIds: [],
  soundEnabled: true,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return defaultProgress;
  });

  const [activeTopicId, setActiveTopicIdState] = useState<string>('options-vs-script-setup');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_view_mode`);
      if (saved === 'visual' || saved === 'book') return saved;
    } catch {
      // Ignore
    }
    return 'visual';
  });

  const setViewMode = (mode: ViewMode) => {
    sounds.playSwitch();
    setViewModeState(mode);
    try {
      localStorage.setItem(`${STORAGE_KEY}_view_mode`, mode);
    } catch {
      // Ignore
    }
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'visual' ? 'book' : 'visual');
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore
    }
    sounds.enabled = progress.soundEnabled;
  }, [progress]);

  const setActiveTopicId = (id: string) => {
    sounds.playSwitch();
    setActiveTopicIdState(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const markTopicComplete = (topicId: string) => {
    setProgress(prev => {
      if (prev.completedTopicIds.includes(topicId)) return prev;
      return {
        ...prev,
        completedTopicIds: [...prev.completedTopicIds, topicId],
        xp: prev.xp + 100,
      };
    });
  };

  const saveQuizScore = (topicId: string, score: number, xpGained: number) => {
    setProgress(prev => {
      const alreadyAnswered = prev.quizScores[topicId] !== undefined;
      const effectiveXp = alreadyAnswered ? 0 : xpGained;
      const completedList = prev.completedTopicIds.includes(topicId)
        ? prev.completedTopicIds
        : [...prev.completedTopicIds, topicId];

      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [topicId]: Math.max(score, prev.quizScores[topicId] || 0),
        },
        xp: prev.xp + effectiveXp,
        completedTopicIds: completedList,
      };
    });
  };

  const recordQuizScore = (topicId: string, score: number, totalQuestions: number) => {
    saveQuizScore(topicId, score, score * 50);
  };

  const toggleBookmark = (topicId: string) => {
    sounds.playSwitch();
    setProgress(prev => {
      const exists = prev.bookmarkedTopicIds.includes(topicId);
      return {
        ...prev,
        bookmarkedTopicIds: exists
          ? prev.bookmarkedTopicIds.filter(id => id !== topicId)
          : [...prev.bookmarkedTopicIds, topicId],
      };
    });
  };

  const toggleSound = () => {
    setProgress(prev => {
      const next = !prev.soundEnabled;
      sounds.enabled = next;
      if (next) sounds.playSwitch();
      return { ...prev, soundEnabled: next };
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

  const resetProgress = () => {
    sounds.playClick();
    setProgress(defaultProgress);
    localStorage.removeItem(STORAGE_KEY);
  };

  const isTopicCompleted = (topicId: string) => progress.completedTopicIds.includes(topicId);
  const isTopicBookmarked = (topicId: string) => progress.bookmarkedTopicIds.includes(topicId);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        activeTopicId,
        setActiveTopicId,
        markTopicComplete,
        saveQuizScore,
        recordQuizScore,
        toggleBookmark,
        toggleSound,
        triggerCelebration,
        resetProgress,
        isTopicCompleted,
        isTopicBookmarked,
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

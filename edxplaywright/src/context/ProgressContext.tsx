import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProgress } from '../types';
import { sounds } from '../utils/sound';

interface ProgressContextType {
  progress: UserProgress;
  markTopicCompleted: (topicId: string, xpEarned?: number) => void;
  toggleBookmark: (topicId: string) => void;
  recordQuizScore: (topicId: string, score: number, total: number) => void;
  toggleSound: () => void;
  resetProgress: () => void;
  isTopicCompleted: (topicId: string) => boolean;
  isTopicBookmarked: (topicId: string) => boolean;
}

const STORAGE_KEY = 'edxplaywright_progress_v1';

const defaultProgress: UserProgress = {
  completedTopicIds: [],
  bookmarkedTopicIds: [],
  quizScores: {},
  xp: 0,
  soundEnabled: true,
  searchHistory: [],
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultProgress, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to parse saved progress', e);
    }
    return defaultProgress;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save progress', e);
    }
    sounds.setEnabled(progress.soundEnabled);
  }, [progress]);

  const markTopicCompleted = (topicId: string, xpEarned: number = 25) => {
    setProgress((prev) => {
      if (prev.completedTopicIds.includes(topicId)) return prev;
      sounds.playSuccess();
      return {
        ...prev,
        completedTopicIds: [...prev.completedTopicIds, topicId],
        xp: prev.xp + xpEarned,
      };
    });
  };

  const toggleBookmark = (topicId: string) => {
    setProgress((prev) => {
      sounds.playClick();
      const isBookmarked = prev.bookmarkedTopicIds.includes(topicId);
      return {
        ...prev,
        bookmarkedTopicIds: isBookmarked
          ? prev.bookmarkedTopicIds.filter((id) => id !== topicId)
          : [...prev.bookmarkedTopicIds, topicId],
      };
    });
  };

  const recordQuizScore = (topicId: string, score: number, total: number) => {
    setProgress((prev) => {
      const xpBonus = score === total ? 50 : score * 10;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [topicId]: { score, total },
        },
        xp: prev.xp + xpBonus,
      };
    });
  };

  const toggleSound = () => {
    setProgress((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const resetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(defaultProgress);
  };

  const isTopicCompleted = (topicId: string) => progress.completedTopicIds.includes(topicId);
  const isTopicBookmarked = (topicId: string) => progress.bookmarkedTopicIds.includes(topicId);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        markTopicCompleted,
        toggleBookmark,
        recordQuizScore,
        toggleSound,
        resetProgress,
        isTopicCompleted,
        isTopicBookmarked,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
};

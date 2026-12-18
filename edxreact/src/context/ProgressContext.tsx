import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProgress, ViewMode } from '../types';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface ProgressContextType {
  progress: UserProgress;
  activeTopicId: string;
  setActiveTopicId: (id: string) => void;
  markTopicComplete: (topicId: string) => void;
  recordQuizScore: (topicId: string, score: number, totalQuestions: number) => void;
  toggleBookmark: (topicId: string) => void;
  toggleSound: () => void;
  triggerCelebration: () => void;
  resetProgress: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
}

const STORAGE_KEY = 'reactverse_progress_v1';

const defaultProgress: UserProgress = {
  completedTopicIds: [],
  quizScores: {},
  xp: 150, // Starting bonus
  bookmarkedTopicIds: [],
  soundEnabled: true,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to load progress from localStorage', e);
    }
    return defaultProgress;
  });

  const [activeTopicId, setActiveTopicIdState] = useState<string>('declarative-vs-imperative');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewModeState] = useState<ViewMode>(() => {
    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_view_mode`);
      if (saved === 'visual' || saved === 'book') return saved;
    } catch (e) {
      console.warn('Failed to load viewMode', e);
    }
    return 'visual';
  });

  const setViewMode = (mode: ViewMode) => {
    sounds.playSwitch();
    setViewModeState(mode);
    try {
      localStorage.setItem(`${STORAGE_KEY}_view_mode`, mode);
    } catch (e) {
      console.warn('Failed to save viewMode', e);
    }
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'visual' ? 'book' : 'visual');
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Failed to save progress', e);
    }
    sounds.enabled = progress.soundEnabled;
  }, [progress]);

  const setActiveTopicId = (id: string) => {
    sounds.playClick();
    setActiveTopicIdState(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerCelebration = () => {
    sounds.playLevelUp();
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#818cf8', '#34d399', '#f43f5e', '#fbbf24']
      });
    } catch {}
  };

  const markTopicComplete = (topicId: string) => {
    if (progress.completedTopicIds.includes(topicId)) return;
    
    setProgress(prev => ({
      ...prev,
      completedTopicIds: [...prev.completedTopicIds, topicId],
      xp: prev.xp + 100,
    }));
    triggerCelebration();
  };

  const recordQuizScore = (topicId: string, score: number, totalQuestions: number) => {
    const existing = progress.quizScores[topicId] || 0;
    const earnedXp = Math.max(0, (score - existing) * 50);

    setProgress(prev => ({
      ...prev,
      quizScores: { ...prev.quizScores, [topicId]: Math.max(existing, score) },
      xp: prev.xp + earnedXp,
      completedTopicIds: score === totalQuestions && !prev.completedTopicIds.includes(topicId)
        ? [...prev.completedTopicIds, topicId]
        : prev.completedTopicIds,
    }));

    if (score === totalQuestions) {
      triggerCelebration();
    } else {
      sounds.playSuccess();
    }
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

  const resetProgress = () => {
    sounds.playError();
    if (window.confirm('Are you sure you want to reset all your learning progress and XP?')) {
      setProgress(defaultProgress);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        activeTopicId,
        setActiveTopicId,
        markTopicComplete,
        recordQuizScore,
        toggleBookmark,
        toggleSound,
        triggerCelebration,
        resetProgress,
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

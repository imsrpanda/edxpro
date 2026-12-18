export type Level = 'Beginner' | 'Intermediate' | 'Advanced' | 'Master';
export type ViewMode = 'visual' | 'book';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodeSample {
  title: string;
  description: string;
  language: string;
  code: string;
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  chapterId: string;
  level: Level;
  estimatedMinutes: number;
  summary: string;
  realWorldScenarioTitle: string;
  realWorldScenarioDescription: string;
  mentalModelAnalogy: string;
  underTheHoodNotes: string[];
  keyTakeaways: string[];
  codeSample: CodeSample;
  quiz: QuizQuestion[];
  badgeReward: string;
  playgroundType?: 'boxmodel' | 'flexbox' | 'grid' | 'specificity' | 'position' | 'cascade' | 'animations' | 'has-selector';
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  level: Level;
  iconName: string;
  color: string;
  gradient: string;
  topics: Topic[];
}

export interface UserProgress {
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  xp: number;
  soundEnabled: boolean;
  searchHistory: string[];
}

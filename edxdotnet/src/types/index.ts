export type Level = 'Beginner' | 'Intermediate' | 'Advanced' | 'Master' | 'Masterclass';
export type ViewMode = 'visual' | 'book';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex?: number;
  correctAnswer?: number;
  explanation: string;
}

export interface CodeSample {
  title: string;
  description: string;
  language: string;
  code: string;
}

export interface VisualStory {
  title: string;
  emoji: string;
  imageUrl?: string;
  tagline: string;
  storyScenario: string;
  theProblemWithoutIt: {
    codeSnippet: string;
    description: string;
  };
  theSolution: {
    codeSnippet: string;
    description: string;
  };
  visualSteps: {
    label: string;
    sublabel: string;
    accent: 'rose' | 'red' | 'purple' | 'amber' | 'cyan' | 'emerald' | 'yellow' | 'sky' | 'indigo' | string;
  }[];
  realLifeExamples: {
    icon: string;
    title: string;
    desc: string;
  }[];
  teachingTakeaway: string;
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  chapterId: string;
  imageUrl?: string;
  level?: Level;
  difficulty?: string;
  estimatedMinutes: number;
  summary: string;
  story?: VisualStory;
  realWorldScenarioTitle?: string;
  realWorldScenarioDescription?: string;
  mentalModelAnalogy?: string;
  underTheHood?: string;
  underTheHoodNotes?: string[];
  keyTakeaways?: string[];
  codeSample?: CodeSample;
  codeDeepDive?: {
    code: string;
    filename?: string;
    explanation?: string;
  };
  quiz?: QuizQuestion[];
  badgeReward?: string;
  xpReward?: number;
  playgroundType?: string;
}

export interface Chapter {
  id: string;
  number?: number;
  order?: number;
  title: string;
  subtitle?: string;
  description?: string;
  level?: Level;
  icon?: string;
  iconName?: string;
  color?: string;
  gradient?: string;
  imageUrl?: string;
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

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
    accent: 'rose' | 'red' | 'purple' | 'amber' | 'cyan' | 'emerald';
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
  level: Level;
  estimatedMinutes: number;
  summary: string;
  story?: VisualStory;
  realWorldScenarioTitle: string;
  realWorldScenarioDescription: string;
  mentalModelAnalogy: string;
  underTheHoodNotes: string[];
  keyTakeaways: string[];
  codeSample: CodeSample;
  quiz: QuizQuestion[];
  badgeReward: string;
  playgroundType?: 'event-loop' | 'streams' | 'worker-threads' | 'http-raw' | 'clustering' | 'buffers' | 'async-context' | 'heap-profiling' | 'fastify';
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

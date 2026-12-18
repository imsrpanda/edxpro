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
  imageUrl?: string;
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
  imageUrl?: string;
}

export interface VisualStory {
  title: string;
  emoji: string;
  tagline: string;
  storyScenario: string;
  imageUrl?: string;
  problemImageUrl?: string;
  solutionImageUrl?: string;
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
    accent: string;
  }[];
  realLifeExamples: {
    icon: string;
    title: string;
    desc: string;
  }[];
  teachingTakeaway: string;
}

export interface UserProgress {
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  quizScores: Record<string, { score: number; total: number; completedAt: string }>;
  xp: number;
  soundEnabled: boolean;
  searchHistory: string[];
}

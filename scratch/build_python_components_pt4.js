const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '../edxpython/src');
const compDir = path.join(srcDir, 'components');

// 9. TopicView.tsx
const topicViewCode = `import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { VisualStoryExplainer } from './VisualStoryExplainer';
import { ComicStoryAnimator } from './ComicStoryAnimator';
import { TopicHeroArtwork } from './TopicHeroArtwork';
import { TopicArchitectureObject } from './TopicArchitectureObject';
import { ScenarioRenderer } from './scenarios/ScenarioRenderer';
import { getStoryForTopic } from '../data/visualStoriesData';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  FlaskConical,
  Brain,
  Code2,
  HelpCircle,
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Clock,
  Copy,
  Check,
  Cpu,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  Award,
  Zap,
} from 'lucide-react';

interface TopicViewProps {
  topic: Topic;
  chapter: Chapter;
  onNextTopic: () => void;
  onPrevTopic: () => void;
  hasNext: boolean;
  hasPrev: boolean;
  onSwitchToBookMode?: () => void;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  chapter,
  onNextTopic,
  onPrevTopic,
  hasNext,
  hasPrev,
  onSwitchToBookMode,
}) => {
  const { isTopicCompleted, markTopicCompleted, isTopicBookmarked, toggleBookmark, recordQuizScore } =
    useProgress();
  const [activeTab, setActiveTab] = useState<'story' | 'scenario' | 'mentalModel' | 'code' | 'quiz'>('story');
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab('story');
    setSelectedAnswers({});
    setQuizSubmitted(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [topic.id]);

  const story = topic.story || getStoryForTopic(topic.id) || {
    title: \`\${topic.title} Comic 🎬\`,
    emoji: '🐍',
    tagline: topic.subtitle || topic.summary.slice(0, 80),
    storyScenario: topic.realWorldScenarioDescription,
    theProblemWithoutIt: {
      codeSnippet: '# Unoptimized anti-pattern',
      description: 'Without this pattern, performance degrades.'
    },
    theSolution: {
      codeSnippet: '# Modern Python 3.12-3.13 solution',
      description: 'Leverages CPython internals for speed and safety.'
    },
    visualSteps: [
      { label: 'Parse AST', sublabel: 'Tokenization', accent: 'yellow' },
      { label: 'Bytecode', sublabel: 'PyCodeObject', accent: 'sky' },
      { label: 'Execute', sublabel: 'CEval Loop', accent: 'emerald' },
      { label: 'Yield', sublabel: 'Zero-copy return', accent: 'amber' },
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'High Speed', desc: 'Optimized execution' }
    ],
    teachingTakeaway: topic.keyTakeaways ? topic.keyTakeaways.join(' ') : 'Master modern Python.'
  };

  const isCompleted = isTopicCompleted(topic.id);
  const isBookmarked = isTopicBookmarked(topic.id);

  const handleCopyCode = () => {
    sounds.playClick();
    if (topic.codeSample?.code) {
      navigator.clipboard.writeText(topic.codeSample.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleOptionSelect = (qId: string, optIdx: number) => {
    sounds.playClick();
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    topic.quiz.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });
    recordQuizScore(topic.id, correctCount, topic.quiz.length);
    markTopicCompleted(topic.id, 50);

    if (correctCount === topic.quiz.length) {
      sounds.playLevelUp();
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#facc15', '#38bdf8', '#10b981', '#f59e0b'],
      });
    } else {
      sounds.playSuccess();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 md:px-8 space-y-6">
      {/* Lesson Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-950 to-yellow-950/20 border border-yellow-500/20 shadow-xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shadow-sm"
              style={{ backgroundColor: chapter.color }}
            />
            <span className="text-xs font-mono font-bold uppercase text-yellow-400 tracking-wider">
              Chapter {chapter.number} • {chapter.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {topic.estimatedMinutes} min
            </span>

            <button
              onClick={() => toggleBookmark(topic.id)}
              className={\`p-1.5 rounded-xl border transition-colors cursor-pointer \${
                isBookmarked
                  ? 'bg-yellow-500/20 border-yellow-400/50 text-yellow-300'
                  : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
              }\`}
              title="Bookmark lesson"
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>

            {isCompleted && (
              <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-xl border border-emerald-500/30">
                <CheckCircle2 className="w-3.5 h-3.5" /> Done
              </span>
            )}
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-snug">
          {topic.title}
        </h1>
        <p className="text-sm text-slate-300 mt-2 max-w-3xl leading-relaxed">
          {topic.summary}
        </p>
      </div>

      {/* 5 Interactive Tabs Navigation */}
      <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-900/90 border border-white/10 overflow-x-auto custom-scrollbar">
        {[
          { id: 'story', label: 'Visual Comic 🎬', icon: Sparkles },
          { id: 'scenario', label: 'Interactive Lab 🧪', icon: FlaskConical },
          { id: 'mentalModel', label: 'Mental Model 🧠', icon: Brain },
          { id: 'code', label: 'Code Deep Dive 💻', icon: Code2 },
          { id: 'quiz', label: 'Mastery Quiz 🏆', icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playSwitch();
                setActiveTab(tab.id as any);
              }}
              className={\`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap \${
                isActive
                  ? 'bg-yellow-500 text-slate-950 shadow-md font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }\`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Visual Story & Comic Explainer */}
      {activeTab === 'story' && (
        <div className="space-y-6 animate-in fade-in">
          <TopicHeroArtwork topicId={topic.id} story={story} />
          <ComicStoryAnimator story={story} />
          <VisualStoryExplainer story={story} />
        </div>
      )}

      {/* Tab 2: Interactive Scenario Lab */}
      {activeTab === 'scenario' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="p-4 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-xs text-yellow-200 flex items-start gap-3">
            <FlaskConical className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Real-World Production Scenario: </span>
              {topic.realWorldScenarioDescription}
            </div>
          </div>
          <ScenarioRenderer topic={topic} />
        </div>
      )}

      {/* Tab 3: Mental Model & Architecture */}
      {activeTab === 'mentalModel' && (
        <div className="space-y-6 animate-in fade-in">
          {/* Mental Model Analogy Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-950/40 via-slate-900 to-indigo-950/40 border border-sky-500/30 flex items-start gap-4">
            <Lightbulb className="w-6 h-6 text-yellow-400 shrink-0 mt-1" />
            <div>
              <h3 className="text-sm font-bold text-white mb-1">
                The Mental Model Analogy
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed">
                {topic.mentalModelAnalogy}
              </p>
            </div>
          </div>

          <TopicArchitectureObject topicId={topic.id} />

          {/* Under-the-hood notes */}
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-yellow-400 flex items-center gap-2">
              <Cpu className="w-4 h-4" />
              <span>CPython Runtime Under-The-Hood Mechanics</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {topic.underTheHoodNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-yellow-400 font-bold shrink-0">▸</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Tab 4: Code Deep Dive */}
      {activeTab === 'code' && (
        <div className="space-y-6 animate-in fade-in">
          {topic.codeSample && (
            <div className="rounded-2xl border border-white/10 bg-slate-950 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between p-4 bg-slate-900/80 border-b border-white/10">
                <div>
                  <h3 className="text-xs font-bold text-white">
                    {topic.codeSample.title}
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {topic.codeSample.description}
                  </p>
                </div>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 transition-colors cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 md:p-6 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed custom-scrollbar">
                <code>{topic.codeSample.code}</code>
              </pre>
            </div>
          )}

          {/* Key Takeaways */}
          <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase text-emerald-400 flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Key Architectural Takeaways</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.keyTakeaways.map((takeaway, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-900 border border-white/5 text-xs text-slate-300 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Mastery Quiz */}
      {activeTab === 'quiz' && (
        <div className="space-y-6 animate-in fade-in">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-yellow-500/20 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Mastery Challenge Quiz</h3>
              <p className="text-xs text-slate-400">
                Answer all questions to claim {topic.badgeReward || 'Mastery'} Badge &amp; 50 XP!
              </p>
            </div>
            <Award className="w-8 h-8 text-yellow-400" />
          </div>

          <div className="space-y-4">
            {topic.quiz.map((q, qIdx) => {
              const selectedIdx = selectedAnswers[q.id];
              const isCorrect = selectedIdx === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="text-xs font-mono font-bold text-yellow-400 mt-0.5">
                      Q{qIdx + 1}.
                    </span>
                    <h4 className="text-sm font-semibold text-white">
                      {q.question}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = selectedIdx === optIdx;
                      const showResult = quizSubmitted;

                      return (
                        <button
                          key={optIdx}
                          disabled={quizSubmitted}
                          onClick={() => handleOptionSelect(q.id, optIdx)}
                          className={\`p-3 rounded-xl text-xs text-left font-medium transition-all cursor-pointer border \${
                            showResult
                              ? optIdx === q.correctIndex
                                ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-200'
                                : isChosen
                                ? 'bg-rose-500/20 border-rose-500/60 text-rose-200'
                                : 'bg-slate-950/40 border-white/5 text-slate-400'
                              : isChosen
                              ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300 shadow-sm'
                              : 'bg-slate-950/40 border-white/5 hover:border-white/20 text-slate-300 hover:text-white'
                          }\`}
                        >
                          <span className="font-mono text-slate-400 mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div
                      className={\`p-3 rounded-xl text-xs leading-relaxed \${
                        isCorrect
                          ? 'bg-emerald-950/40 border border-emerald-500/30 text-emerald-200'
                          : 'bg-rose-950/40 border border-rose-500/30 text-rose-200'
                      }\`}
                    >
                      <span className="font-bold">
                        {isCorrect ? '✔ Correct: ' : '✖ Explanation: '}
                      </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            {!quizSubmitted ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
                className="w-full py-3 rounded-xl bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
              >
                Submit Answers &amp; Verify Mastery
              </button>
            ) : (
              <div className="w-full p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-center font-bold text-xs">
                Challenge Complete! +50 XP Earned
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Lesson Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-white/10">
        <button
          onClick={onPrevTopic}
          disabled={!hasPrev}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 disabled:opacity-30 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Lesson</span>
        </button>

        <button
          onClick={onNextTopic}
          disabled={!hasNext}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 disabled:opacity-30 text-slate-950 font-bold text-xs transition-all cursor-pointer shadow-md"
        >
          <span>Next Lesson</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.join(compDir, 'TopicView.tsx'), topicViewCode);

// 10. BookReaderView.tsx
const bookReaderCode = `import React from 'react';
import { chapters } from '../data/chaptersData';
import { BookOpen, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

interface BookReaderViewProps {
  onSelectTopic: (topicId: string) => void;
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({ onSelectTopic }) => {
  const { isTopicCompleted } = useProgress();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:px-8 space-y-12">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-xs font-mono font-bold">
          <BookOpen className="w-3.5 h-3.5" />
          Continuous Textbook Reader Mode
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          Modern Python 3.12-3.13: The Complete Architectural Handbook
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto">
          Read sequentially through all 7 chapters and 32 topics. Click any topic header to open the interactive studio.
        </p>
      </div>

      <div className="space-y-12">
        {chapters.map((chapter) => (
          <div key={chapter.id} className="space-y-6">
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-yellow-400">
                  Chapter {chapter.number}
                </span>
                <h2 className="text-xl font-bold text-white mt-1">
                  {chapter.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1">{chapter.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              {chapter.topics.map((topic, idx) => (
                <div
                  key={topic.id}
                  className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 space-y-4 hover:border-yellow-500/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono text-yellow-400 font-bold">
                        {chapter.number}.{idx + 1}
                      </span>
                      <h3
                        onClick={() => onSelectTopic(topic.id)}
                        className="text-lg font-bold text-white hover:text-yellow-400 transition-colors cursor-pointer mt-0.5"
                      >
                        {topic.title}
                      </h3>
                    </div>
                    <button
                      onClick={() => onSelectTopic(topic.id)}
                      className="px-3 py-1.5 rounded-lg bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 text-xs font-semibold cursor-pointer shrink-0"
                    >
                      Open Studio ➔
                    </button>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {topic.summary}
                  </p>

                  {topic.codeSample && (
                    <pre className="p-4 rounded-xl bg-slate-950 text-xs font-mono text-slate-200 overflow-x-auto border border-white/5">
                      <code>{topic.codeSample.code}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
`;

fs.writeFileSync(path.join(compDir, 'BookReaderView.tsx'), bookReaderCode);

// 11. App.tsx
const appCode = `import React, { useState, useMemo } from 'react';
import { chapters, getAllTopics, getTopicById } from './data/chaptersData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TopicView } from './components/TopicView';
import { BookReaderView } from './components/BookReaderView';
import { CheatSheetModal } from './components/CheatSheetModal';
import { useProgress } from './context/ProgressContext';
import { ViewMode } from './types';
import { Menu } from 'lucide-react';

export function App() {
  const allTopics = useMemo(() => getAllTopics(), []);
  const [currentTopicId, setCurrentTopicId] = useState<string>(
    allTopics[0]?.id || 'python-fundamentals-syntax'
  );
  const [viewMode, setViewMode] = useState<ViewMode>('visual');
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const { progress } = useProgress();

  const currentTopicData = useMemo(
    () => getTopicById(currentTopicId),
    [currentTopicId]
  );

  const currentTopicIndex = allTopics.findIndex((t) => t.id === currentTopicId);
  const hasPrev = currentTopicIndex > 0;
  const hasNext = currentTopicIndex < allTopics.length - 1;

  const handleNextTopic = () => {
    if (hasNext) {
      setCurrentTopicId(allTopics[currentTopicIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevTopic = () => {
    if (hasPrev) {
      setCurrentTopicId(allTopics[currentTopicIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050711] text-slate-100 flex flex-col antialiased selection:bg-yellow-500/30 selection:text-yellow-200">
      {/* Top Navigation */}
      <Navbar
        totalTopics={allTopics.length}
        completedCount={progress.completedTopicIds.length}
        viewMode={viewMode}
        onToggleViewMode={setViewMode}
        onOpenCheatSheet={() => setIsCheatSheetOpen(true)}
      />

      {/* Mobile Drawer Trigger Bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-2.5 bg-slate-900/60 border-b border-white/5 sticky top-16 z-20 backdrop-blur-md">
        <button
          onClick={() => setIsMobileSidebarOpen(true)}
          className="flex items-center gap-2 text-xs font-semibold text-slate-200 hover:text-white cursor-pointer"
        >
          <Menu className="w-4 h-4 text-yellow-400" />
          <span>Curriculum Syllabus</span>
        </button>
        <span className="text-[11px] font-mono text-yellow-400">
          Lesson {currentTopicIndex + 1} of {allTopics.length}
        </span>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex w-full">
        {/* Left Sidebar */}
        <Sidebar
          currentTopicId={currentTopicId}
          onSelectTopic={(id) => {
            setCurrentTopicId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Center Content Viewport */}
        <main className="flex-1 overflow-y-auto min-w-0">
          {viewMode === 'visual' && currentTopicData ? (
            <TopicView
              topic={currentTopicData.topic}
              chapter={currentTopicData.chapter}
              onNextTopic={handleNextTopic}
              onPrevTopic={handlePrevTopic}
              hasNext={hasNext}
              hasPrev={hasPrev}
              onSwitchToBookMode={() => setViewMode('book')}
            />
          ) : (
            <BookReaderView
              onSelectTopic={(id) => {
                setCurrentTopicId(id);
                setViewMode('visual');
              }}
            />
          )}
        </main>
      </div>

      {/* Python Quick Reference Cheat Sheet Modal */}
      <CheatSheetModal
        isOpen={isCheatSheetOpen}
        onClose={() => setIsCheatSheetOpen(false)}
      />
    </div>
  );
}
`;

fs.writeFileSync(path.join(srcDir, 'App.tsx'), appCode);

// 12. main.tsx
const mainCode = `import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import { ProgressProvider } from './context/ProgressContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ProgressProvider>
      <App />
    </ProgressProvider>
  </React.StrictMode>
);
`;

fs.writeFileSync(path.join(srcDir, 'main.tsx'), mainCode);
console.log('Successfully generated TopicView, BookReaderView, App, and main.');

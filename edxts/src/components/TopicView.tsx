import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  FlaskConical, 
  Brain, 
  Code2, 
  HelpCircle, 
  Copy, 
  Check, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Lightbulb,
  ShieldCheck,
  RotateCcw,
  Zap,
  BookOpen
} from 'lucide-react';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/sound';
import { getStoryForTopic } from '../data/visualStoriesData';
import { VisualStoryExplainer } from './VisualStoryExplainer';
import { ScenarioRenderer } from './scenarios/ScenarioRenderer';
import { BookReaderView } from './BookReaderView';
import confetti from 'canvas-confetti';

interface TopicViewProps {
  topic: Topic;
  chapter: Chapter;
  onNextTopic?: () => void;
  onPrevTopic?: () => void;
}

type TabType = 'story' | 'scenario' | 'mentalModel' | 'code' | 'quiz';

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  chapter,
  onNextTopic,
  onPrevTopic
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('story');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);

  const {
    isTopicCompleted,
    isTopicBookmarked,
    toggleBookmark,
    markTopicComplete,
    saveQuizScore,
    viewMode,
    setViewMode
  } = useProgress();

  const isCompleted = isTopicCompleted(topic.id);
  const isBookmarked = isTopicBookmarked(topic.id);
  const story = getStoryForTopic(topic.id, topic.title, topic.mentalModelAnalogy);

  // Reset quiz state when topic changes and scroll to top
  useEffect(() => {
    setActiveTab('story');
    setSelectedAnswers({});
    setShowQuizResults(false);
    setCopiedCode(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [topic.id]);

  if (viewMode === 'book') {
    return (
      <BookReaderView
        topic={topic}
        chapter={chapter}
        onNextTopic={onNextTopic}
        onPrevTopic={onPrevTopic}
      />
    );
  }

  const handleCopyCode = () => {
    sounds.playClick();
    navigator.clipboard.writeText(topic.codeSample.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    sounds.playClick();
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    topic.quiz.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        correctCount++;
      }
    });

    const isAllCorrect = correctCount === topic.quiz.length;
    if (isAllCorrect) {
      sounds.playLevelUp();
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    } else {
      sounds.playError();
    }

    const xpGained = correctCount * 50;
    saveQuizScore(topic.id, correctCount, xpGained);
    setShowQuizResults(true);

    if (isAllCorrect && !isCompleted) {
      markTopicComplete(topic.id);
    }
  };

  const handleRestartQuiz = () => {
    sounds.playClick();
    setSelectedAnswers({});
    setShowQuizResults(false);
  };

  const handleToggleCompleted = () => {
    if (!isCompleted) {
      sounds.playLevelUp();
      confetti({ particleCount: 50, spread: 60 });
    } else {
      sounds.playClick();
    }
    markTopicComplete(topic.id);
  };

  const handleToggleBookmarked = () => {
    sounds.playClick();
    toggleBookmark(topic.id);
  };

  return (
    <div className="space-y-6">
      {/* Topic Header Card */}
      <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 border-2 border-blue-400/40 shadow-lg shadow-blue-500/20 shrink-0 hidden sm:flex items-center justify-center text-white font-black text-2xl group">
              TS
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
                <span className="text-blue-400 font-bold uppercase tracking-wider">
                  {chapter.title}
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold">
                  {topic.level}
                </span>
                <span className="text-slate-600">&bull;</span>
                <span className="text-slate-400">
                  {topic.estimatedMinutes} min read
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {topic.title}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {topic.summary}
              </p>
            </div>
          </div>

          {/* Quick Actions (Book Mode, Bookmark & Complete) */}
          <div className="flex items-center gap-2 self-start md:self-center shrink-0">
            <button
              onClick={() => setViewMode('book')}
              className="p-2.5 rounded-xl bg-slate-950/60 text-slate-400 hover:text-blue-400 border border-slate-800 hover:bg-slate-900 transition-all flex items-center gap-1.5 text-xs font-bold cursor-pointer"
              title="Switch to Textbook Reading Mode"
            >
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span className="hidden sm:inline">Book Mode</span>
            </button>

            <button
              onClick={handleToggleBookmarked}
              className={`p-2.5 rounded-xl border transition-all ${
                isBookmarked
                  ? 'bg-blue-500/20 text-blue-300 border-blue-400/40 shadow-md shadow-blue-500/20'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-900'
              }`}
              title={isBookmarked ? 'Bookmarked' : 'Bookmark topic'}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-5 h-5 text-blue-400" />
              ) : (
                <Bookmark className="w-5 h-5" />
              )}
            </button>

            <button
              onClick={handleToggleCompleted}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
                isCompleted
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20 active:scale-95'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5-Tab Navigation Bar */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-950/80 border border-slate-800 overflow-x-auto">
        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('story');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'story'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 ring-1 ring-blue-500'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 1. Visual Story &amp; Mental Model
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('scenario');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'scenario'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 ring-1 ring-blue-500'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <FlaskConical className="w-4 h-4" /> 2. Interactive Type Lab
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('mentalModel');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'mentalModel'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 ring-1 ring-blue-500'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Brain className="w-4 h-4" /> 3. Architecture &amp; Compiler Mechanics
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('code');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'code'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 ring-1 ring-blue-500'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Code2 className="w-4 h-4" /> 4. Production Code
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('quiz');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'quiz'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20 ring-1 ring-blue-500'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <HelpCircle className="w-4 h-4" /> 5. Mastery Challenge ({topic.quiz.length} Qs)
        </button>
      </div>

      {/* Tab 1: Visual Story & Explainer */}
      {activeTab === 'story' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <VisualStoryExplainer story={story} topicId={topic.id} />
        </motion.div>
      )}

      {/* Tab 2: Interactive Scenario Lab */}
      {activeTab === 'scenario' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <ScenarioRenderer topicId={topic.id} />
        </motion.div>
      )}

      {/* Tab 3: Mental Model & Architecture */}
      {activeTab === 'mentalModel' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Real World Scenario */}
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2.5 text-blue-400 font-bold text-sm">
              <Lightbulb className="w-4 h-4" />
              <h3>Real-World Engineering Scenario: {topic.realWorldScenarioTitle}</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {topic.realWorldScenarioDescription}
            </p>
          </div>

          {/* Under the Hood Engine Notes */}
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2.5 text-blue-400 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <h3>TypeScript Compiler (tsc) Engine Internals</h3>
            </div>
            <div className="space-y-3">
              {topic.underTheHoodNotes.map((note, index) => (
                <div key={index} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-3">
                  <span className="w-5 h-5 rounded-md bg-blue-500/10 text-blue-400 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {note}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Takeaways Grid */}
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Senior Engineering Takeaways
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.keyTakeaways.map((takeaway, index) => (
                <div key={index} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
                  <span className="text-blue-400 font-bold text-sm leading-none mt-0.5">&bull;</span>
                  <span className="text-xs text-slate-300 leading-relaxed">
                    {takeaway}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 4: Code Deep Dive */}
      {activeTab === 'code' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">
                {topic.codeSample.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {topic.codeSample.description}
              </p>
            </div>
            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCode ? 'Copied' : 'Copy Code'}
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-blue-200 leading-relaxed">
            <pre><code>{topic.codeSample.code}</code></pre>
          </div>
        </motion.div>
      )}

      {/* Tab 5: Mastery Quiz Challenge */}
      {activeTab === 'quiz' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-6 shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Mastery Challenge: {topic.title}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Test your architectural comprehension &amp; earn +50 XP per question
              </p>
            </div>
            <span className="text-xs font-mono text-blue-400 font-bold bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/30">
              {topic.quiz.length} Questions
            </span>
          </div>

          <div className="space-y-6">
            {topic.quiz.map((q, qIndex) => {
              const selectedOpt = selectedAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;
              const isCorrect = selectedOpt === q.correctIndex;

              return (
                <div key={q.id} className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                      Q{qIndex + 1}
                    </span>
                    <h4 className="text-sm font-bold text-slate-200 pt-0.5">
                      {q.question}
                    </h4>
                  </div>

                  <div className="space-y-2 ml-9">
                    {q.options.map((opt, optIndex) => {
                      const isOptionSelected = selectedOpt === optIndex;
                      let optionClasses = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850';

                      if (showQuizResults) {
                        if (optIndex === q.correctIndex) {
                          optionClasses = 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300 font-semibold';
                        } else if (isOptionSelected && !isCorrect) {
                          optionClasses = 'bg-rose-950/40 border-rose-500/60 text-rose-300';
                        }
                      } else if (isOptionSelected) {
                        optionClasses = 'bg-blue-600/20 border-blue-500/60 text-blue-200 font-semibold shadow-md';
                      }

                      return (
                        <button
                          key={optIndex}
                          disabled={showQuizResults}
                          onClick={() => handleSelectOption(q.id, optIndex)}
                          className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between gap-3 cursor-pointer ${optionClasses}`}
                        >
                          <span>{opt}</span>
                          {showQuizResults && optIndex === q.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showQuizResults && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className={`ml-9 p-3 rounded-xl border text-xs leading-relaxed ${
                        isCorrect
                          ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                          : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
                      }`}
                    >
                      <strong className="block mb-1 font-bold">
                        {isCorrect ? '✓ Correct Answer' : '✗ Explanation'}
                      </strong>
                      {q.explanation}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            {!showQuizResults ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
                className={`py-2.5 px-6 rounded-xl font-bold text-xs transition-all ${
                  Object.keys(selectedAnswers).length === topic.quiz.length
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer'
                    : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                Submit Answers ({Object.keys(selectedAnswers).length} / {topic.quiz.length})
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleRestartQuiz}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Try Again
                </button>
                {onNextTopic && (
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      onNextTopic();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-500/20 cursor-pointer"
                  >
                    Next Topic ➔
                  </button>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Prev / Next Bottom Navigation Bar */}
      <div className="flex items-center justify-between pt-6 border-t border-slate-800/80">
        {onPrevTopic ? (
          <button
            onClick={() => {
              sounds.playClick();
              onPrevTopic();
            }}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Previous Topic
          </button>
        ) : <div />}

        {onNextTopic && (
          <button
            onClick={() => {
              sounds.playClick();
              onNextTopic();
            }}
            className="px-5 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/40 text-blue-300 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
          >
            Next Topic <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

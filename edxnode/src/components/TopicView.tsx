import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { VisualStoryExplainer } from './VisualStoryExplainer';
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
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Award,
  Layers,
  Zap,
  BookOpen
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

  // Automatically reset to Story tab when user switches topics and scroll to top
  useEffect(() => {
    setActiveTab('story');
    setSelectedAnswers({});
    setQuizSubmitted(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [topic.id]);

  const story = topic.story || getStoryForTopic(topic.id, topic.title, topic.mentalModelAnalogy);
  const isCompleted = isTopicCompleted(topic.id);
  const isBookmarked = isTopicBookmarked(topic.id);

  const handleCopyCode = () => {
    sounds.playClick();
    navigator.clipboard.writeText(topic.codeSample.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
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
        colors: ['#10b981', '#22c55e', '#38bdf8', '#f59e0b'],
      });
    } else {
      sounds.playSuccess();
    }
  };

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Breadcrumb & Meta Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="px-2.5 py-0.5 rounded-lg bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 font-bold">
            Chapter 0{chapter.number}
          </span>
          <span>/</span>
          <span className="text-slate-300 font-semibold">{chapter.title}</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {onSwitchToBookMode && (
            <button
              onClick={onSwitchToBookMode}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1.5 text-xs cursor-pointer"
              title="Switch to Textbook Reading Mode"
            >
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Book Mode</span>
            </button>
          )}

          <span className="flex items-center gap-1 text-xs font-mono text-slate-400">
            <Clock className="w-3.5 h-3.5 text-emerald-400" />
            {topic.estimatedMinutes} min read
          </span>

          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-white/5">
            {topic.level}
          </span>

          <button
            onClick={() => {
              sounds.playClick();
              toggleBookmark(topic.id);
            }}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1.5 text-xs cursor-pointer"
          >
            {isBookmarked ? (
              <>
                <BookmarkCheck className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                <span className="text-emerald-400 hidden sm:inline">Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span className="hidden sm:inline">Save</span>
              </>
            )}
          </button>

          {isCompleted && (
            <span className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-mono flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
            </span>
          )}
        </div>
      </div>

      {/* Title & Subtitle Banner */}
      <div className="space-y-3">
        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
          {topic.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          {topic.subtitle}
        </p>

        {/* Executive Concept Pill */}
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-emerald-500/20 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong className="text-emerald-400 font-semibold">Executive Concept: </strong>
          {topic.summary}
        </div>
      </div>

      {/* 5 Interactive Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto custom-scrollbar">
        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('story');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'story'
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/30 ring-1 ring-emerald-400 font-extrabold'
              : 'text-emerald-300 hover:text-emerald-200 hover:bg-emerald-950/30 border border-emerald-500/20'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 1. Visual Story &amp; Comic Explainer 🎬
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('scenario');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'scenario'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <FlaskConical className="w-4 h-4" /> 2. Interactive Scenario Lab 🧪
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('mentalModel');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'mentalModel'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Brain className="w-4 h-4" /> 3. Mental Model &amp; Architecture 🧠
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('code');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'code'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Code2 className="w-4 h-4" /> 4. Code Deep Dive 💻
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('quiz');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'quiz'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <HelpCircle className="w-4 h-4" /> 5. Mastery Challenge ({topic.quiz.length} Qs) 🏆
        </button>
      </div>

      {/* Tab 1: Visual Story & Comic Explainer */}
      {activeTab === 'story' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <VisualStoryExplainer story={story} topicId={topic.id} />

          {/* Transition Action to Interactive Lab */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-teal-950/60 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-sm font-bold text-emerald-300">Ready to test this in live execution?</div>
              <p className="text-xs text-slate-400">Launch the Interactive Lab to step through phases, observe memory buffers, and run multi-threading benchmarks.</p>
            </div>
            <button
              onClick={() => {
                sounds.playSuccess();
                setActiveTab('scenario');
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 flex items-center gap-2 whitespace-nowrap active:scale-95 transition-all cursor-pointer"
            >
              <FlaskConical className="w-4 h-4" /> Launch Interactive Lab 🧪 ➔
            </button>
          </div>
        </motion.div>
      )}

      {/* Tab 2: Interactive Scenario Lab */}
      {activeTab === 'scenario' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-1">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-emerald-400" /> {topic.realWorldScenarioTitle}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {topic.realWorldScenarioDescription}
            </p>
          </div>

          <ScenarioRenderer topic={topic} />
        </motion.div>
      )}

      {/* Tab 3: Mental Model & Architecture */}
      {activeTab === 'mentalModel' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Mental Model Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/20 via-slate-900/40 to-cyan-950/20 border border-emerald-500/20 space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
              <Lightbulb className="w-5 h-5 text-emerald-400" />
              <span>Core Mental Model &amp; Analogy</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {topic.mentalModelAnalogy}
            </p>
          </div>

          {/* Under The Hood Engine Notes */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <span>Under The Hood: V8 &amp; Libuv Internals</span>
            </div>
            <ul className="space-y-2.5">
              {topic.underTheHoodNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Architectural Takeaways */}
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Key Architectural Takeaways</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.keyTakeaways.map((takeaway, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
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
          className="space-y-6"
        >
          <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold text-white block">
                  {topic.codeSample.title}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {topic.codeSample.language} • {topic.codeSample.description}
                </span>
              </div>
              <button
                onClick={handleCopyCode}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs font-mono flex items-center gap-1.5 cursor-pointer"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
              </button>
            </div>
            <div className="p-5 overflow-x-auto text-xs sm:text-sm font-mono text-emerald-300 leading-relaxed">
              <pre><code>{topic.codeSample.code}</code></pre>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 5: Mastery Challenge (Quiz) */}
      {activeTab === 'quiz' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Award className="w-5 h-5 text-emerald-400" />
                  Knowledge Mastery Challenge
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Answer all questions to claim <span className="text-emerald-400 font-bold font-mono">+{50} XP</span> and the <span className="text-emerald-300 font-semibold">{topic.badgeReward}</span> badge!
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {topic.quiz.map((q, qIndex) => {
                const selectedOpt = selectedAnswers[q.id];
                const isAnswered = selectedOpt !== undefined;
                const isCorrect = selectedOpt === q.correctIndex;

                return (
                  <div key={q.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                    <p className="text-xs sm:text-sm font-semibold text-slate-200">
                      <span className="text-emerald-400 font-mono mr-2">Q{qIndex + 1}.</span>
                      {q.question}
                    </p>

                    <div className="space-y-2">
                      {q.options.map((opt, optIndex) => {
                        let btnStyle = 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700';

                        if (selectedOpt === optIndex) {
                          btnStyle = 'border-emerald-500 bg-emerald-950/60 text-emerald-200';
                        }

                        if (quizSubmitted) {
                          if (optIndex === q.correctIndex) {
                            btnStyle = 'border-emerald-500 bg-emerald-950 text-emerald-300 font-semibold';
                          } else if (selectedOpt === optIndex) {
                            btnStyle = 'border-rose-500 bg-rose-950/60 text-rose-300';
                          }
                        }

                        return (
                          <button
                            key={optIndex}
                            onClick={() => handleOptionSelect(q.id, optIndex)}
                            disabled={quizSubmitted}
                            className={`w-full text-left p-3 rounded-lg border text-xs sm:text-sm transition-all cursor-pointer ${btnStyle}`}
                          >
                            <span className="font-mono text-slate-500 mr-2">
                              {String.fromCharCode(65 + optIndex)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className={`p-3 rounded-lg text-xs leading-relaxed ${isCorrect ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/20' : 'bg-rose-950/40 text-rose-300 border border-rose-500/20'}`}>
                        <div className="font-bold mb-1">
                          {isCorrect ? '✓ Correct!' : `✗ Incorrect (Correct Answer: ${String.fromCharCode(65 + q.correctIndex)})`}
                        </div>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <span className="text-xs font-mono text-slate-400">
                {Object.keys(selectedAnswers).length} of {topic.quiz.length} Answered
              </span>

              {!quizSubmitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-emerald-600/20 cursor-pointer disabled:cursor-not-allowed"
                >
                  Submit Answers &amp; Grade ➔
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    Score: {topic.quiz.filter((q) => selectedAnswers[q.id] === q.correctIndex).length} / {topic.quiz.length}
                  </span>
                  <button
                    onClick={() => {
                      sounds.playClick();
                      setSelectedAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono cursor-pointer"
                  >
                    Retake Challenge
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Bottom Step-through Footer Navigation */}
      <footer className="pt-8 border-t border-slate-800 flex items-center justify-between">
        <button
          onClick={onPrevTopic}
          disabled={!hasPrev}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
            hasPrev
              ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
              : 'border-transparent text-slate-700 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Lesson</span>
        </button>

        <button
          onClick={onNextTopic}
          disabled={!hasNext}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            hasNext
              ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 active:scale-95'
              : 'bg-slate-800 text-slate-600 cursor-not-allowed'
          }`}
        >
          <span>Next Lesson</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </footer>
    </article>
  );
};

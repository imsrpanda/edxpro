import React, { useState, useEffect } from 'react';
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
    title: `${topic.title} Comic 🎬`,
    emoji: '⚡',
    tagline: topic.subtitle || topic.summary.slice(0, 80),
    storyScenario: topic.realWorldScenarioDescription || 'High-throughput enterprise scenario',
    theProblemWithoutIt: {
      codeSnippet: '// Unoptimized anti-pattern',
      description: 'Without this pattern, performance degrades.'
    },
    theSolution: {
      codeSnippet: '// Modern .NET 9 solution',
      description: 'Leverages CoreCLR internals for speed and safety.'
    },
    visualSteps: [
      { label: 'Parse & JIT', sublabel: 'Tier 0 QuickJIT', accent: 'purple' },
      { label: 'Dynamic PGO', sublabel: 'Tier 1 Optimization', accent: 'indigo' },
      { label: 'Memory Layout', sublabel: 'Zero-alloc Stack Span', accent: 'emerald' },
      { label: 'Output Delivery', sublabel: 'High-throughput execution', accent: 'amber' },
    ],
    realLifeExamples: [
      { icon: '⚡', title: 'High Speed', desc: 'Sub-millisecond execution' }
    ],
    teachingTakeaway: topic.keyTakeaways ? topic.keyTakeaways.join(' ') : 'Master modern .NET 9.'
  };

  const isCompleted = isTopicCompleted(topic.id);
  const isBookmarked = isTopicBookmarked(topic.id);

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    sounds.playClick();
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCompleteLesson = () => {
    if (!isCompleted) {
      markTopicCompleted(topic.id, topic.xpReward || 50);
      sounds.playSuccess();
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleSelectAnswer = (qId: string, optIdx: number) => {
    if (quizSubmitted) return;
    sounds.playClick();
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const handleQuizSubmit = () => {
    sounds.playLevelUp();
    setQuizSubmitted(true);
    const questions = topic.quiz || [];
    let correct = 0;
    questions.forEach((q) => {
      const correctIdx = q.correctAnswer ?? q.correctIndex ?? 0;
      if (selectedAnswers[q.id] === correctIdx) {
        correct++;
      }
    });
    recordQuizScore(topic.id, correct, questions.length);
    if (correct === questions.length) {
      confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 } });
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Lesson Header Card */}
      <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-purple-950/20 border border-purple-500/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xl">{chapter.icon}</span>
            <span className="text-xs font-mono font-bold uppercase text-purple-400">
              Chapter {chapter.order}: {chapter.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sounds.playClick();
                toggleBookmark(topic.id);
              }}
              className="p-2 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-400 text-slate-400 hover:text-white transition-colors cursor-pointer"
              title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Lesson'}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4 text-purple-400" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={handleCompleteLesson}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-950/60 border border-emerald-500/50 text-emerald-300'
                  : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-600/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            {topic.title}
          </h1>
          <p className="text-sm text-slate-300 mt-1 leading-relaxed">
            {topic.summary}
          </p>
        </div>

        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-white/5 flex items-center gap-1">
            <Clock className="w-3 h-3 text-purple-400" />
            {topic.estimatedMinutes} mins
          </span>
          <span className="px-2.5 py-1 rounded-full bg-purple-950/60 text-purple-300 border border-purple-500/30 font-bold flex items-center gap-1">
            <Zap className="w-3 h-3 text-purple-400" />
            +{topic.xpReward || 50} XP
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-indigo-300 border border-white/5">
            Difficulty: {topic.difficulty}
          </span>
        </div>
      </div>

      {/* 5-Tab Navigation Bar */}
      <div className="flex items-center gap-1 p-1 rounded-2xl bg-slate-900/80 border border-white/10 overflow-x-auto">
        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('story');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'story'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>1. Visual Comic 🎬</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('scenario');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'scenario'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <FlaskConical className="w-3.5 h-3.5" />
          <span>2. Scenario Lab 🧪</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('mentalModel');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'mentalModel'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Brain className="w-3.5 h-3.5" />
          <span>3. Mental Model 🧠</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('code');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'code'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>4. Code Deep Dive 💻</span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('quiz');
          }}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'quiz'
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>5. Mastery Challenge 🏆</span>
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="space-y-6">
        {activeTab === 'story' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <TopicHeroArtwork topicId={topic.id} story={story} />
            <VisualStoryExplainer story={story} />
          </div>
        )}

        {activeTab === 'scenario' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <ScenarioRenderer topic={topic} />
          </div>
        )}

        {activeTab === 'mentalModel' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <TopicArchitectureObject topic={topic} />

            {/* Architectural Deep-Dive Box */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-wider">
                <Brain className="w-4 h-4" />
                <span>Under-The-Hood Architecture & Design Tradeoffs</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {topic.underTheHood || topic.summary}
              </p>

              {topic.keyTakeaways && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-mono font-bold text-white uppercase">
                    Engineering Axioms:
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {topic.keyTakeaways.map((takeaway, i) => (
                      <div key={i} className="flex items-start gap-2 p-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0 mt-0.5" />
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {topic.codeDeepDive ? (
              <div className="rounded-2xl bg-slate-950 border border-purple-500/20 overflow-hidden shadow-2xl">
                {/* Code Header Bar */}
                <div className="flex items-center justify-between p-3.5 bg-slate-900/80 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-purple-400" />
                    <span className="text-xs font-mono font-bold text-white">
                      {topic.codeDeepDive.filename || 'Program.cs'}
                    </span>
                  </div>
                  <button
                    onClick={() => topic.codeDeepDive && handleCopyCode(topic.codeDeepDive.code)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-300 hover:text-white transition-colors cursor-pointer"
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

                {/* Code Body */}
                <div className="p-4 overflow-x-auto">
                  <pre className="text-xs font-mono text-purple-200/90 leading-relaxed">
                    <code>{topic.codeDeepDive.code}</code>
                  </pre>
                </div>

                {/* Explanation */}
                {topic.codeDeepDive.explanation && (
                  <div className="p-4 bg-slate-900/40 border-t border-white/10 space-y-2">
                    <span className="text-[10px] font-mono text-purple-400 font-bold uppercase">
                      Code Analysis & Architecture Breakdown
                    </span>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {topic.codeDeepDive.explanation}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-8 text-center text-slate-400 text-xs font-mono">
                Code sample loading...
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-purple-500/20 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                    Senior Architect Challenge Quiz
                  </h3>
                </div>
                <span className="text-xs font-mono text-purple-300">
                  {topic.quiz?.length || 0} Questions
                </span>
              </div>

              {/* Quiz Questions Loop */}
              <div className="space-y-5">
                {(topic.quiz || []).map((q, qIdx) => {
                  const selected = selectedAnswers[q.id];
                  const correctIdx = q.correctAnswer ?? q.correctIndex ?? 0;
                  const isAnswered = selected !== undefined;
                  const isCorrect = isAnswered && selected === correctIdx;

                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-slate-950/60 border border-white/10 space-y-3"
                    >
                      <h4 className="text-xs font-bold text-white leading-relaxed">
                        <span className="text-purple-400 font-mono mr-2">Q{qIdx + 1}.</span>
                        {q.question}
                      </h4>

                      <div className="space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const isOptionSelected = selected === optIdx;
                          let btnStyle = 'bg-slate-900/60 border-white/5 text-slate-300 hover:bg-white/5';

                          if (quizSubmitted) {
                            if (optIdx === correctIdx) {
                              btnStyle = 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200';
                            } else if (isOptionSelected && optIdx !== correctIdx) {
                              btnStyle = 'bg-red-950/60 border-red-500/50 text-red-200';
                            }
                          } else if (isOptionSelected) {
                            btnStyle = 'bg-purple-600/30 border-purple-500/60 text-purple-200';
                          }

                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectAnswer(q.id, optIdx)}
                              className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                            >
                              <span>{opt}</span>
                              {quizSubmitted && optIdx === correctIdx && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 ml-2" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {quizSubmitted && q.explanation && (
                        <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-[11px] text-slate-300 space-y-1">
                          <span className="font-bold text-purple-300 font-mono">Explanation: </span>
                          <span>{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit Quiz Button */}
              {!quizSubmitted && (topic.quiz?.length || 0) > 0 && (
                <button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(selectedAnswers).length < (topic.quiz?.length || 0)}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white text-xs font-bold transition-all cursor-pointer shadow-lg shadow-purple-600/20"
                >
                  Submit Mastery Quiz
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Lesson Navigation Footer */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-white/10">
        <button
          onClick={onPrevTopic}
          disabled={!hasPrev}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 disabled:opacity-40 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Lesson</span>
        </button>

        <span className="text-[11px] font-mono text-purple-400">
          Lesson Navigation
        </span>

        <button
          onClick={onNextTopic}
          disabled={!hasNext}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-xs font-bold text-white transition-all cursor-pointer shadow-lg shadow-purple-600/20"
        >
          <span>Next Lesson</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

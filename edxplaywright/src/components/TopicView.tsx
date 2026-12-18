import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Bookmark,
  BookmarkCheck,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Code2,
  HelpCircle,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Award,
  AlertCircle,
  RefreshCw,
  FlaskConical,
  Cpu,
} from 'lucide-react';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/sound';
import { ScenarioRenderer } from './ScenarioRenderer';
import { VisualStoryExplainer } from './VisualStoryExplainer';
import { TopicHeroArtwork } from './TopicHeroArtwork';
import { TopicArchitectureObject } from './TopicArchitectureObject';
import { getStoryForTopic } from '../data/visualStoriesData';

interface TopicViewProps {
  topic: Topic;
  chapter: Chapter;
  onNextTopic?: () => void;
  onPrevTopic?: () => void;
  hasNext?: boolean;
  hasPrev?: boolean;
}

type TabMode = 'story' | 'scenario' | 'mentalModel' | 'code' | 'quiz';

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  chapter,
  onNextTopic,
  onPrevTopic,
  hasNext,
  hasPrev,
}) => {
  const {
    markTopicCompleted,
    toggleBookmark,
    recordQuizScore,
    isTopicCompleted,
    isTopicBookmarked,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<TabMode>('story');
  const [copied, setCopied] = useState(false);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    setActiveTab('story');
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [topic.id]);

  const completed = isTopicCompleted(topic.id);
  const bookmarked = isTopicBookmarked(topic.id);
  const storyData =
    topic.story || getStoryForTopic(topic.id, topic.title, topic.mentalModelAnalogy);

  const handleCopyCode = () => {
    sounds.playClick();
    navigator.clipboard.writeText(topic.codeSample.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleMarkCompleted = () => {
    if (!completed) {
      sounds.playLevelUp();
      markTopicCompleted(topic.id, 100);
    } else {
      sounds.playClick();
    }
  };

  const handleToggleBookmark = () => {
    sounds.playClick();
    toggleBookmark(topic.id);
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (quizSubmitted) return;
    sounds.playClick();
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    if (Object.keys(quizAnswers).length < topic.quiz.length) return;
    let score = 0;
    topic.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) score++;
    });
    setQuizSubmitted(true);
    recordQuizScore(topic.id, score, topic.quiz.length);
    if (score === topic.quiz.length) {
      sounds.playLevelUp();
      if (!completed) markTopicCompleted(topic.id, 100);
    } else if (score > 0) {
      sounds.playSuccess();
    } else {
      sounds.playError();
    }
  };

  const handleResetQuiz = () => {
    sounds.playClick();
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  const quizScore = topic.quiz.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const tabs: { id: TabMode; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'story', label: 'Story & Analogy', icon: <Sparkles size={15} />, badge: 'FUN' },
    { id: 'scenario', label: 'Interactive Lab', icon: <FlaskConical size={15} />, badge: 'LIVE' },
    { id: 'mentalModel', label: 'Mental Model', icon: <Cpu size={15} /> },
    { id: 'code', label: 'TypeScript Spec', icon: <Code2 size={15} /> },
    {
      id: 'quiz',
      label: 'Quiz',
      icon: <HelpCircle size={15} />,
      badge: `${topic.quiz.length}Q`,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 space-y-6">
      {/* Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="font-mono text-rose-400 font-semibold">CH {chapter.number}</span>
          <ChevronRight size={13} className="text-slate-600" />
          <span className="truncate max-w-[200px] sm:max-w-xs">{chapter.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleBookmark}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              bookmarked
                ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
            }`}
          >
            {bookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            <span className="hidden sm:inline">{bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </button>

          <button
            onClick={handleMarkCompleted}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
              completed
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-rose-600 hover:bg-rose-500 text-white border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.25)]'
            }`}
          >
            <CheckCircle2 size={14} />
            <span>{completed ? 'Completed (+100 XP)' : 'Complete Lesson'}</span>
          </button>
        </div>
      </div>

      {/* Hero Artwork Card */}
      <TopicHeroArtwork topic={topic} />

      {/* 5-Tab Studio Bar */}
      <div className="flex flex-wrap gap-1.5 bg-[#120b10] p-1.5 rounded-xl border border-white/10">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playSwitch();
                setActiveTab(tab.id);
              }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-rose-500/20 text-white border border-rose-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <span className={isActive ? 'text-rose-400' : 'text-slate-500'}>{tab.icon}</span>
              <span>{tab.label}</span>
              {tab.badge && (
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-rose-500 text-white' : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="min-h-[360px]">
        {activeTab === 'story' && (
          <VisualStoryExplainer story={storyData} accentColor={chapter.color} />
        )}

        {activeTab === 'scenario' && (
          <div className="space-y-4">
            <ScenarioRenderer topic={topic} />
            <TopicArchitectureObject topic={topic} accentColor={chapter.color} />
          </div>
        )}

        {activeTab === 'mentalModel' && (
          <div className="space-y-5">
            <div className="bg-[#120b10] border border-white/10 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                <BookOpen size={15} />
                Engineering Deep Dive
              </div>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {topic.summary}
              </p>
              <div className="bg-rose-500/10 border border-rose-500/25 rounded-lg p-4">
                <div className="text-[10px] font-mono uppercase tracking-widest text-rose-300 mb-1">
                  Mental Model Analogy
                </div>
                <p className="text-sm text-rose-100">{topic.mentalModelAnalogy}</p>
              </div>
            </div>

            <div className="bg-[#120b10] border border-white/10 rounded-xl p-6 space-y-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Under The Hood
              </h3>
              <ul className="space-y-2.5">
                {topic.underTheHoodNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-rose-500/20 text-rose-300 font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-5 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-amber-300">
                Key Takeaways
              </div>
              <ul className="space-y-1.5 text-sm text-amber-100 list-disc list-inside">
                {topic.keyTakeaways.map((tk, idx) => (
                  <li key={idx}>{tk}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="bg-[#120b10] border border-white/10 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <Code2 size={15} className="text-rose-400" />
                <span>{topic.codeSample.title}</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-xs text-slate-300 border border-white/10"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="px-4 py-2 bg-white/[0.02] border-b border-white/5 text-xs text-slate-400">
              {topic.codeSample.description}
            </div>
            <pre className="p-5 text-xs sm:text-sm font-mono text-slate-200 overflow-x-auto leading-relaxed">
              <code>{topic.codeSample.code}</code>
            </pre>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-4">
            {topic.quiz.map((q, qIdx) => {
              const chosen = quizAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="bg-[#120b10] border border-white/10 rounded-xl p-5 space-y-3"
                >
                  <div className="text-sm font-bold text-white">
                    Q{qIdx + 1}. {q.question}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isCorrect = q.correctIndex === oIdx;
                      let style =
                        'bg-black/35 border-white/10 text-slate-300 hover:border-white/25';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          style = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                        } else if (isSelected) {
                          style = 'bg-red-500/15 border-red-500 text-red-200';
                        }
                      } else if (isSelected) {
                        style = 'bg-rose-500/20 border-rose-400 text-white';
                      }

                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleSelectOption(q.id, oIdx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-all ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="text-xs text-slate-300 bg-black/30 border border-white/10 rounded-lg p-3 flex items-start gap-2">
                      {chosen === q.correctIndex ? (
                        <CheckCircle2 size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5" />
                      )}
                      <span>{q.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {!quizSubmitted ? (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(quizAnswers).length < topic.quiz.length}
                  className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-xs font-bold"
                >
                  Check Answers
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-amber-300">
                    <Award size={16} />
                    Score: {quizScore} / {topic.quiz.length}
                  </div>
                  <button
                    onClick={handleResetQuiz}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 border border-white/10"
                  >
                    <RefreshCw size={12} />
                    Retry Quiz
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Lesson Navigation */}
      <div className="flex items-center justify-between pt-6 border-t border-white/10">
        <button
          onClick={() => {
            sounds.playClick();
            onPrevTopic?.();
          }}
          disabled={!hasPrev}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 text-xs font-semibold text-slate-200 border border-white/10"
        >
          <ArrowLeft size={14} />
          Previous Lesson
        </button>
        <button
          onClick={() => {
            sounds.playClick();
            onNextTopic?.();
          }}
          disabled={!hasNext}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-30 text-xs font-semibold text-white"
        >
          Next Lesson
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

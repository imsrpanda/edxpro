import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Award,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Sparkles,
  FlaskConical,
  Brain,
  Code2,
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Topic } from '../types';
import { chapters, getAllTopics } from '../data/chaptersData';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/sound';
import { TopicHeroArtwork } from './TopicHeroArtwork';
import { VisualStoryExplainer } from './VisualStoryExplainer';
import { ScenarioRenderer } from './ScenarioRenderer';

interface TopicViewProps {
  topic: Topic;
  onSelectTopic: (topicId: string) => void;
}

export const TopicView: React.FC<TopicViewProps> = ({ topic, onSelectTopic }) => {
  const {
    isTopicCompleted,
    isTopicBookmarked,
    markTopicCompleted,
    toggleBookmark,
    recordQuizScore
  } = useProgress();

  const [activeTab, setActiveTab] = useState<'story' | 'scenario' | 'mentalModel' | 'code' | 'quiz'>('story');
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState(false);

  useEffect(() => {
    setActiveTab('story');
    setSelectedAnswers({});
    setSubmittedQuiz(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic.id]);

  const allTopics = getAllTopics();
  const currentIndex = allTopics.findIndex((t) => t.id === topic.id);
  const prevTopic = currentIndex > 0 ? allTopics[currentIndex - 1] : null;
  const nextTopic = currentIndex < allTopics.length - 1 ? allTopics[currentIndex + 1] : null;
  const chapter = chapters.find((c) => c.id === topic.chapterId);

  const completed = isTopicCompleted(topic.id);
  const bookmarked = isTopicBookmarked(topic.id);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(topic.codeSample.code);
      sounds.playSuccess();
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1600);
    } catch {
      sounds.playError();
    }
  };

  const handleComplete = () => {
    if (!completed) {
      sounds.playLevelUp();
      confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
      markTopicCompleted(topic.id, 25);
    }
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    topic.quiz.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctIndex) correct++;
    });
    setSubmittedQuiz(true);
    recordQuizScore(topic.id, correct, topic.quiz.length);
    if (correct === topic.quiz.length) {
      sounds.playLevelUp();
      if (!completed) {
        confetti({ particleCount: 60, spread: 55, origin: { y: 0.7 } });
        markTopicCompleted(topic.id, 25);
      }
    } else {
      sounds.playClick();
    }
  };

  const quizCorrectCount = topic.quiz.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full font-mono font-semibold bg-green-500/15 text-green-300 border border-green-500/30">
              Chapter 0{chapter?.number} · {topic.level}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" /> {topic.estimatedMinutes} min
            </span>
            <span className="flex items-center gap-1 text-teal-400">
              <Award className="w-3.5 h-3.5" /> {topic.badgeReward}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sounds.playClick();
                toggleBookmark(topic.id);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                bookmarked
                  ? 'bg-green-500/15 border-green-500/40 text-green-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-green-400' : ''}`} />
              <span className="hidden sm:inline">{bookmarked ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleComplete}
              disabled={completed}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                completed
                  ? 'bg-green-500/15 border border-green-500/40 text-green-300 cursor-default'
                  : 'bg-green-500 text-slate-950 hover:bg-green-400'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{completed ? 'Completed (+25 XP)' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {topic.title}
          </h1>
          <p className="text-sm sm:text-base text-green-300/90 mt-1">{topic.subtitle}</p>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">{topic.summary}</p>
      </div>

      <TopicHeroArtwork topic={topic} />

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-slate-800">
        {[
          { id: 'story', label: 'Visual Story', icon: <Sparkles className="w-3.5 h-3.5" /> },
          { id: 'scenario', label: 'Interactive Lab', icon: <FlaskConical className="w-3.5 h-3.5" /> },
          { id: 'mentalModel', label: 'Deep Dive', icon: <Brain className="w-3.5 h-3.5" /> },
          { id: 'code', label: 'Code Pattern', icon: <Code2 className="w-3.5 h-3.5" /> },
          { id: 'quiz', label: `Quiz (${topic.quiz.length})`, icon: <HelpCircle className="w-3.5 h-3.5" /> },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playSwitch();
                setActiveTab(tab.id as typeof activeTab);
              }}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-t-xl border-b-2 transition ${
                active
                  ? 'text-green-300 border-green-400 bg-green-500/10'
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-900/60'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={`${topic.id}-${activeTab}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {activeTab === 'story' && <VisualStoryExplainer topic={topic} />}

        {activeTab === 'scenario' && <ScenarioRenderer topic={topic} />}

        {activeTab === 'mentalModel' && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-400">
                <Lightbulb className="w-4 h-4" /> Mental Model
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{topic.mentalModelAnalogy}</p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-400">
                <Cpu className="w-4 h-4" /> Under the Hood
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {topic.underTheHoodNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                    <span className="leading-relaxed">{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-5 sm:p-6 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                Production Checklist &amp; Takeaways
              </div>
              <ul className="space-y-2 text-sm text-slate-200">
                {topic.keyTakeaways.map((tk, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    <span>{tk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="rounded-2xl border border-slate-800 bg-[#040907] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-3 bg-slate-900/60">
              <div>
                <h3 className="text-sm font-bold text-white">{topic.codeSample.title}</h3>
                <p className="text-xs text-slate-400">{topic.codeSample.description}</p>
              </div>
              <button
                onClick={copyCode}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 hover:border-green-500/50 transition"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
            <pre className="p-5 text-xs sm:text-[13px] font-mono text-green-300 overflow-x-auto leading-relaxed">
              <code>{topic.codeSample.code}</code>
            </pre>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="space-y-5">
            {topic.quiz.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-3"
                >
                  <div className="text-xs font-mono text-green-400">
                    QUESTION 0{qIdx + 1}
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold text-white">{q.question}</h4>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrect = optIdx === q.correctIndex;
                      let classes =
                        'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-green-500/40';
                      if (submittedQuiz) {
                        if (isCorrect) {
                          classes = 'border-green-500/60 bg-green-500/15 text-green-200';
                        } else if (isSelected && !isCorrect) {
                          classes = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                        }
                      } else if (isSelected) {
                        classes = 'border-teal-500/70 bg-teal-500/15 text-teal-200';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={submittedQuiz}
                          onClick={() => {
                            sounds.playClick();
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                          className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs sm:text-sm transition ${classes}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submittedQuiz && (
                    <div className="text-xs text-slate-300 bg-slate-950/80 border border-slate-800 rounded-xl p-3">
                      <span className="font-semibold text-green-400">Explanation: </span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3">
              {!submittedQuiz ? (
                <button
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
                  className="px-5 py-2.5 rounded-xl bg-green-500 text-slate-950 font-bold text-xs hover:bg-green-400 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Check Answers &amp; Earn XP
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-white">
                    Score: <span className="text-green-400">{quizCorrectCount}</span> / {topic.quiz.length}
                  </span>
                  <button
                    onClick={() => {
                      setSelectedAnswers({});
                      setSubmittedQuiz(false);
                    }}
                    className="px-3.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200 hover:bg-slate-700 transition"
                  >
                    Retry Quiz
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>

      <div className="pt-6 border-t border-slate-800 flex items-center justify-between gap-4">
        {prevTopic ? (
          <button
            onClick={() => {
              sounds.playClick();
              onSelectTopic(prevTopic.id);
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/60 text-left hover:border-green-500/40 transition max-w-[48%]"
          >
            <ChevronLeft className="w-4 h-4 text-green-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] font-mono text-slate-500">PREVIOUS</div>
              <div className="text-xs font-semibold text-slate-200 truncate">{prevTopic.title}</div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic ? (
          <button
            onClick={() => {
              sounds.playClick();
              onSelectTopic(nextTopic.id);
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/60 text-right hover:border-green-500/40 transition max-w-[48%]"
          >
            <div className="min-w-0">
              <div className="text-[10px] font-mono text-slate-500">NEXT LESSON</div>
              <div className="text-xs font-semibold text-slate-200 truncate">{nextTopic.title}</div>
            </div>
            <ChevronRight className="w-4 h-4 text-green-400 shrink-0" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};

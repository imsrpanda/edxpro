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

  const copyCode = () => {
    navigator.clipboard.writeText(topic.codeSample.code);
    sounds.playSuccess();
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1600);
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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full font-mono font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              Chapter 0{chapter?.number} · {topic.level}
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3.5 h-3.5" /> {topic.estimatedMinutes} min
            </span>
            <span className="flex items-center gap-1 text-cyan-400">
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
                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-indigo-400' : ''}`} />
              <span>{bookmarked ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={handleComplete}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                completed
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-indigo-500 text-white hover:bg-indigo-400'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{completed ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
          {topic.title}
        </h1>
        <p className="text-sm sm:text-base text-indigo-300/90 font-medium">{topic.subtitle}</p>
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-indigo-500/20 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <strong className="text-indigo-400 font-semibold">Executive Concept: </strong>
          {topic.summary}
        </div>
      </div>

      {/* Hero Artwork */}
      <TopicHeroArtwork topic={topic} />

      {/* 5-Tab Interactive Studio Bar */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('story');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'story'
              ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400 font-extrabold'
              : 'text-indigo-300 hover:text-indigo-200 hover:bg-indigo-950/30 border border-indigo-500/20'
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
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <FlaskConical className="w-4 h-4" /> 2. Interactive CI/CD Lab 🧪
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('mentalModel');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'mentalModel'
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Brain className="w-4 h-4" /> 3. Mental Model &amp; Pipeline Internals 🧠
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('code');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'code'
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Code2 className="w-4 h-4" /> 4. YAML / GitOps Deep Dive 💻
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('quiz');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'quiz'
              ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 ring-1 ring-indigo-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <HelpCircle className="w-4 h-4" /> 5. Mastery Challenge ({topic.quiz.length} Qs) 🏆
        </button>
      </div>

      {/* TAB 1: STORY */}
      {activeTab === 'story' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <VisualStoryExplainer topic={topic} />

          <div className="p-5 rounded-2xl bg-gradient-to-r from-indigo-950/50 via-slate-900 to-cyan-950/50 border border-indigo-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-sm font-bold text-indigo-300">Ready to test CI/CD &amp; GitOps live?</div>
              <p className="text-xs text-slate-400">
                Launch the Interactive CI/CD Lab to simulate triggers, BuildKit caching, OIDC trust policies, SemVer releases, and ArgoCD drift healing.
              </p>
            </div>
            <button
              onClick={() => {
                sounds.playSuccess();
                setActiveTab('scenario');
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center gap-2 whitespace-nowrap active:scale-95 transition-all cursor-pointer"
            >
              <FlaskConical className="w-4 h-4" /> Launch Interactive Lab 🧪 ➔
            </button>
          </div>
        </motion.div>
      )}

      {/* TAB 2: INTERACTIVE LAB */}
      {activeTab === 'scenario' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-1">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-indigo-400" /> {topic.realWorldScenarioTitle}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {topic.realWorldScenarioDescription}
            </p>
          </div>
          <ScenarioRenderer topic={topic} />
        </motion.div>
      )}

      {/* TAB 3: MENTAL MODEL & KERNEL INTERNALS */}
      {activeTab === 'mentalModel' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-950/20 via-slate-900/40 to-cyan-950/20 border border-indigo-500/20 space-y-4">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm tracking-wide uppercase">
              <Lightbulb className="w-5 h-5 text-indigo-400" />
              <span>Core Mental Model &amp; Analogy</span>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {topic.mentalModelAnalogy}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <span>Under The Hood: Pipeline &amp; GitOps Internals</span>
            </div>
            <ul className="space-y-2.5">
              {topic.underTheHoodNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 shrink-0" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm tracking-wide uppercase">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <span>Key Production Takeaways</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.keyTakeaways.map((takeaway, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-300 flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* TAB 4: CODE DEEP DIVE */}
      {activeTab === 'code' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <section className="rounded-2xl border border-slate-800 bg-[#05060b] overflow-hidden shadow-2xl">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
              <div>
                <h3 className="text-xs font-bold text-white">{topic.codeSample.title}</h3>
                <p className="text-[11px] text-slate-400 font-mono">
                  {topic.codeSample.language} · {topic.codeSample.description}
                </p>
              </div>
              <button
                onClick={copyCode}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:bg-slate-700 transition"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
              <code>{topic.codeSample.code}</code>
            </pre>
          </section>
        </motion.div>
      )}

      {/* TAB 5: MASTERY QUIZ */}
      {activeTab === 'quiz' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
              <HelpCircle className="w-4 h-4" /> Knowledge Check (Pass to Earn &ldquo;{topic.badgeReward}&rdquo;)
            </div>

            <div className="space-y-5">
              {topic.quiz.map((q, qi) => (
                <div key={q.id} className="space-y-2.5">
                  <p className="text-sm font-semibold text-white">
                    {qi + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt, oi) => {
                      const isSelected = selectedAnswers[q.id] === oi;
                      const isCorrect = q.correctIndex === oi;
                      let style = 'border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700';

                      if (submittedQuiz) {
                        if (isCorrect) {
                          style = 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200';
                        } else if (isSelected) {
                          style = 'border-rose-500/60 bg-rose-500/15 text-rose-200';
                        }
                      } else if (isSelected) {
                        style = 'border-indigo-500 bg-indigo-500/15 text-indigo-200';
                      }

                      return (
                        <button
                          key={oi}
                          onClick={() => {
                            if (submittedQuiz) return;
                            sounds.playClick();
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: oi }));
                          }}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submittedQuiz && (
                    <p className="text-xs text-slate-400 bg-slate-950/60 border border-slate-800 rounded-lg p-2.5">
                      <strong className="text-emerald-400">Explanation:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={handleSubmitQuiz}
              disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
              className="px-4 py-2 rounded-xl bg-indigo-500 text-white font-semibold text-xs hover:bg-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              {submittedQuiz ? 'Answers Checked' : 'Check Answers'}
            </button>
          </section>
        </motion.div>
      )}

      {/* Prev / Next Navigation */}
      <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
        {prevTopic ? (
          <button
            onClick={() => {
              sounds.playClick();
              onSelectTopic(prevTopic.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900/70 text-xs text-slate-300 hover:border-indigo-500/40 hover:text-white transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <div className="text-left">
              <div className="text-[10px] text-slate-500">Previous</div>
              <div className="font-semibold line-clamp-1">{prevTopic.title}</div>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic && (
          <button
            onClick={() => {
              sounds.playClick();
              onSelectTopic(nextTopic.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-indigo-500/40 bg-indigo-500/15 text-xs text-indigo-200 hover:bg-indigo-500/25 transition"
          >
            <div className="text-right">
              <div className="text-[10px] text-indigo-400">Next Lesson</div>
              <div className="font-semibold line-clamp-1">{nextTopic.title}</div>
            </div>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

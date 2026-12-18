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
  const story = topic.story || getStoryForTopic(topic.id, topic.title, topic.mentalModelAnalogy);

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
  };

  const handleRestartQuiz = () => {
    sounds.playClick();
    setSelectedAnswers({});
    setShowQuizResults(false);
  };

  return (
    <div className="space-y-6">
      {/* Topic Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900 to-slate-950 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-4">
            {(topic.imageUrl || chapter.imageUrl) ? (
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-lg shadow-emerald-500/20 shrink-0 hidden sm:block group">
                <img
                  src={topic.imageUrl || chapter.imageUrl}
                  alt={topic.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-950 via-slate-900 to-teal-950 border-2 border-emerald-500/40 p-2 shadow-lg shadow-emerald-500/20 shrink-0 hidden sm:flex flex-col items-center justify-center text-center">
                <svg viewBox="0 0 100 100" className="w-7 h-7">
                  <polygon points="50,15 20,40 32,45 50,28 68,45 80,40" fill="#34d399" />
                  <rect x="25" y="35" width="50" height="45" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="4" />
                  <rect x="35" y="45" width="30" height="15" rx="6" fill="#022c22" />
                  <path d="M 40 52 Q 45 48 50 52" stroke="#34d399" strokeWidth="3" fill="none" />
                  <path d="M 50 52 Q 55 48 60 52" stroke="#34d399" strokeWidth="3" fill="none" />
                </svg>
                <span className="text-[7px] font-mono font-bold text-emerald-300 uppercase tracking-tighter">VUELIE</span>
              </div>
            )}
            <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-500/40 font-bold">
                Chapter 0{chapter.number}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">{chapter.title}</span>
              <span className="text-slate-500">•</span>
              <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold">
                {topic.level}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
              {topic.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              {topic.subtitle}
            </p>
          </div>
        </div>

          {/* Action Buttons: Mode Switch, Bookmark & Complete */}
          <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
            <button
              onClick={() => setViewMode('book')}
              className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
              title="Switch to Textbook Reading Mode"
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">Book Mode</span>
            </button>

            <button
              onClick={() => toggleBookmark(topic.id)}
              className={`p-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
                isBookmarked 
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' 
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-amber-400" /> : <Bookmark className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                sounds.playSuccess();
                markTopicComplete(topic.id);
              }}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
                isCompleted 
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300' 
                  : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-md shadow-emerald-600/20'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Topic Mastered ✓' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5-Tab Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-800 no-scrollbar">
        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('story');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'story'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 1. Visual Story &amp; Comic
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('scenario');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'scenario'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <FlaskConical className="w-4 h-4" /> 2. Interactive Scenario Lab
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('mentalModel');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'mentalModel'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Brain className="w-4 h-4" /> 3. Mental Model &amp; Architecture
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('code');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'code'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Code2 className="w-4 h-4" /> 4. Code Deep Dive
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('quiz');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'quiz'
              ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <HelpCircle className="w-4 h-4" /> 5. Mastery Challenge ({topic.quiz.length} Qs)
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

          {/* Transition Action to Tab 2 */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-teal-950/60 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-bold text-emerald-300">Ready to test this in live code?</div>
              <p className="text-[11px] text-slate-400">Launch the Interactive Lab to experiment with Vue 3 reactive proxies and lifecycle state.</p>
            </div>
            <button
              onClick={() => {
                sounds.playSuccess();
                setActiveTab('scenario');
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 flex items-center gap-2 whitespace-nowrap active:scale-95 transition-all"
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

          <ScenarioRenderer topicId={topic.id} />

          {/* Bottom helper button to advance to Tab 3 */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('mentalModel');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-emerald-400 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              Explore Mental Model &amp; Under The Hood 🧠 ➔
            </button>
          </div>
        </motion.div>
      )}

      {/* Tab 3: Mental Model & Architecture */}
      {activeTab === 'mentalModel' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Analogy Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-950/30 via-slate-900 to-slate-950 border border-teal-500/30 space-y-3">
            <div className="flex items-center gap-2 text-teal-400 font-bold text-sm uppercase tracking-wide">
              <Lightbulb className="w-4 h-4" /> Intuitive Mental Model
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {topic.mentalModelAnalogy}
            </p>
          </div>

          {/* Under The Hood Breakdown */}
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wide">
              <Brain className="w-4 h-4" /> Under The Hood Mechanics
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {topic.underTheHoodNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Takeaways */}
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wide">
              <ShieldCheck className="w-4 h-4" /> Key Takeaways for Senior Engineers
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.keyTakeaways.map((takeaway, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Advance button to Tab 4 */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('code');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-emerald-400 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              View Code Deep Dive &amp; Implementation 💻 ➔
            </button>
          </div>
        </motion.div>
      )}

      {/* Tab 4: Code Deep Dive */}
      {activeTab === 'code' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-200">{topic.codeSample.title}</h3>
              <p className="text-xs text-slate-400">{topic.codeSample.description}</p>
            </div>
            <button
              onClick={handleCopyCode}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs flex items-center gap-1.5 transition-colors"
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

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-emerald-300 leading-relaxed shadow-xl">
            <pre><code>{topic.codeSample.code}</code></pre>
          </div>

          {/* Advance button to Tab 5 */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('quiz');
              }}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-emerald-500/20"
            >
              Take Topic Mastery Challenge 🏆 ➔
            </button>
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
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-400" /> Mastery Knowledge Challenge
              </h3>
              <p className="text-xs text-slate-400">
                Answer correctly to earn XP and unlock the <code className="text-emerald-400">{topic.badgeReward}</code> badge!
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded-lg border border-emerald-500/30">
              +{topic.quiz.length * 50} XP
            </div>
          </div>

          <div className="space-y-6">
            {topic.quiz.map((q, qIndex) => {
              const selectedOption = selectedAnswers[q.id];
              const isCorrect = selectedOption === q.correctIndex;

              return (
                <div key={q.id} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-950 border border-slate-800 text-xs font-mono flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                      {qIndex + 1}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-100 leading-relaxed">
                      {q.question}
                    </h4>
                  </div>

                  <div className="space-y-2 pl-9">
                    {q.options.map((opt, optIndex) => {
                      const isOptionSelected = selectedOption === optIndex;
                      let optionClasses = 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700';

                      if (showQuizResults) {
                        if (optIndex === q.correctIndex) {
                          optionClasses = 'bg-emerald-950/60 border-emerald-500 text-emerald-200 font-bold';
                        } else if (isOptionSelected) {
                          optionClasses = 'bg-rose-950/60 border-rose-500 text-rose-200';
                        } else {
                          optionClasses = 'bg-slate-950/40 border-slate-900 text-slate-600 opacity-60';
                        }
                      } else if (isOptionSelected) {
                        optionClasses = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 font-semibold';
                      }

                      return (
                        <button
                          key={optIndex}
                          disabled={showQuizResults}
                          onClick={() => handleSelectOption(q.id, optIndex)}
                          className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between gap-3 ${optionClasses}`}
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
                        {isCorrect ? '✓ Correct Answer!' : '✗ Explanation:'}
                      </strong>
                      {q.explanation}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quiz Action Buttons */}
          <div className="flex items-center justify-between pt-2">
            {!showQuizResults ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
                className={`py-3 px-6 rounded-xl font-bold text-xs transition-all ${
                  Object.keys(selectedAnswers).length === topic.quiz.length
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 active:scale-95'
                    : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                Submit Answers ({Object.keys(selectedAnswers).length} / {topic.quiz.length})
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleRestartQuiz}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-bold flex items-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Try Again
                </button>
                {onNextTopic && (
                  <button
                    onClick={() => {
                      sounds.playSuccess();
                      onNextTopic();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-500/20"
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
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-2 transition-colors"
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
            className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 transition-colors"
          >
            Next Topic <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  FlaskConical, 
  Brain, 
  Code2, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  Copy, 
  Check, 
  Bookmark, 
  BookmarkCheck, 
  Clock, 
  Award, 
  Lightbulb, 
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { ScenarioRenderer } from './scenarios/ScenarioRenderer';
import { VisualStoryExplainer } from './VisualStoryExplainer';
import { BookReaderView } from './BookReaderView';
import { getStoryForTopic } from '../data/visualStoriesData';
import { sounds } from '../utils/sound';

interface TopicViewProps {
  topic: Topic;
  chapter: Chapter;
  previousTopic?: Topic;
  nextTopic?: Topic;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  chapter,
  previousTopic,
  nextTopic,
}) => {
  const { progress, markTopicComplete, recordQuizScore, toggleBookmark, setActiveTopicId, viewMode, setViewMode } = useProgress();
  const [activeTab, setActiveTab] = useState<'story' | 'scenario' | 'mentalModel' | 'code' | 'quiz'>('story');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Automatically reset to Story tab when user switches topics and scroll to top
  React.useEffect(() => {
    setActiveTab('story');
    setSelectedAnswers({});
    setShowQuizResults(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [topic.id]);

  const story = topic.story || getStoryForTopic(topic.id, topic.title, topic.mentalModelAnalogy);

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);

  const isCompleted = progress.completedTopicIds.includes(topic.id);
  const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);

  if (viewMode === 'book') {
    return (
      <BookReaderView
        topic={topic}
        chapter={chapter}
        previousTopic={previousTopic}
        nextTopic={nextTopic}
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
    setSelectedAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    topic.quiz.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        score += 1;
      }
    });

    setShowQuizResults(true);
    recordQuizScore(topic.id, score, topic.quiz.length);
  };

  const handleResetQuiz = () => {
    sounds.playClick();
    setSelectedAnswers({});
    setShowQuizResults(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Topic Header Banner */}
      <div className="space-y-3 pb-6 border-b border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
            <span>Chapter {chapter.number}: {chapter.title}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3 h-3" /> {topic.estimatedMinutes} min read
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('book')}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-xs cursor-pointer"
              title="Switch to Textbook Reading Mode"
            >
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Book Mode</span>
            </button>

            <button
              onClick={() => toggleBookmark(topic.id)}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-xs"
            >
              {isBookmarked ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                  <span className="text-cyan-400">Saved</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>Save</span>
                </>
              )}
            </button>

            {isCompleted && (
              <span className="px-2.5 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
              </span>
            )}
          </div>
        </div>

        <div className="flex items-start gap-4">
          {(topic.imageUrl || chapter.imageUrl) ? (
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-cyan-500/40 shadow-lg shadow-cyan-500/20 shrink-0 hidden sm:block group">
              <img
                src={topic.imageUrl || chapter.imageUrl}
                alt={topic.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-950 via-slate-900 to-blue-950 border-2 border-cyan-500/40 p-2 shadow-lg shadow-cyan-500/20 shrink-0 hidden sm:flex flex-col items-center justify-center text-center">
              <div className="w-6 h-6 flex items-center justify-center relative">
                <div className="w-5 h-5 rounded-full border border-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-300 absolute" />
              </div>
              <span className="text-[7px] font-mono font-bold text-cyan-300 uppercase tracking-tighter mt-0.5">REA 19</span>
            </div>
          )}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {topic.title}
            </h1>
            <p className="text-base text-slate-400">
              {topic.subtitle}
            </p>
          </div>
        </div>

        {/* Quick Summary Pill */}
        <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
          <strong className="text-cyan-400 font-semibold">Executive Concept: </strong>
          {topic.summary}
        </div>
      </div>

      {/* 5 Interactive Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('story');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'story'
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-500/25 ring-1 ring-amber-400 font-extrabold'
              : 'text-amber-300 hover:text-amber-200 hover:bg-amber-950/30 border border-amber-500/20'
          }`}
        >
          <Sparkles className="w-4 h-4" /> 1. Visual Story & Comic Explainer 🎬
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('scenario');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'scenario'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400'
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
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
          }`}
        >
          <Brain className="w-4 h-4" /> 3. Mental Model & Architecture
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setActiveTab('code');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeTab === 'code'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400'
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
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400'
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

          {/* Quick Transition Action to Lab */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-950/60 via-slate-900 to-indigo-950/60 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-bold text-cyan-300">Ready to test this in code?</div>
              <p className="text-[11px] text-slate-400">Launch the Interactive Lab to manipulate live state and observe the React Fiber engine.</p>
            </div>
            <button
              onClick={() => {
                sounds.playSuccess();
                setActiveTab('scenario');
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 whitespace-nowrap active:scale-95 transition-all"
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
          {/* Scenario Context Card */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/30 to-indigo-950/30 border border-cyan-800/40 space-y-1.5">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold">
              <Sparkles className="w-4 h-4" /> Real-World Scenario: {topic.realWorldScenarioTitle}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {topic.realWorldScenarioDescription}
            </p>
          </div>

          {/* Real-time Dynamic Scenario Component */}
          <ScenarioRenderer topicId={topic.id} />

          {/* Bottom helper button to advance to Mental Model */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('mentalModel');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-cyan-400 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              Explore Mental Model & Under The Hood 🧠 ➔
            </button>
          </div>
        </motion.div>
      )}

      {/* Tab 2: Mental Model & Architecture */}
      {activeTab === 'mentalModel' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Analogy Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900/80 to-slate-900 border border-indigo-500/30 space-y-2 shadow-lg shadow-indigo-950/20">
            <span className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" /> Intuitive Real-Life Analogy
            </span>
            <p className="text-sm text-slate-200 leading-relaxed font-sans">
              "{topic.mentalModelAnalogy}"
            </p>
          </div>

          {/* Under The Hood Breakdown */}
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
              Under The Hood: How React Engine Works
            </span>
            <div className="space-y-3">
              {topic.underTheHoodNotes.map((note, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shrink-0 text-[10px] font-mono font-bold mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="leading-relaxed">{note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-3">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Production Best Practices & Takeaways
            </span>
            <div className="space-y-2">
              {topic.keyTakeaways.map((takeaway, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Advance button */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('code');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-cyan-400 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              View Code Deep Dive & Implementation 💻 ➔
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
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 flex items-center gap-1.5 transition-colors"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCode ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto shadow-inner leading-relaxed">
            <pre>
              <code>{topic.codeSample.code}</code>
            </pre>
          </div>

          {/* Advance button to Quiz */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('quiz');
              }}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-cyan-500/20"
            >
              Take Topic Mastery Challenge 🏆 ➔
            </button>
          </div>
        </motion.div>
      )}

      {/* Tab 4: Mastery Challenge Quiz */}
      {activeTab === 'quiz' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" /> Topic Mastery Evaluation
              </h4>
              <p className="text-xs text-slate-400">
                Score 100% to unlock the <strong className="text-cyan-400">{topic.badgeReward}</strong> badge and earn bonus XP!
              </p>
            </div>
            {showQuizResults && (
              <button
                onClick={handleResetQuiz}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
              >
                Retake Quiz
              </button>
            )}
          </div>

          <div className="space-y-6">
            {topic.quiz.map((q, qIndex) => {
              const selectedOpt = selectedAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;

              return (
                <div
                  key={q.id}
                  className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400 flex items-center justify-center text-xs font-mono font-bold shrink-0">
                      Q{qIndex + 1}
                    </span>
                    <h5 className="text-sm font-semibold text-slate-200 leading-snug">
                      {q.question}
                    </h5>
                  </div>

                  <div className="space-y-2 pl-9">
                    {q.options.map((option, optIdx) => {
                      const isChosen = selectedOpt === optIdx;
                      const isCorrect = q.correctIndex === optIdx;

                      let optClasses = 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700';
                      if (showQuizResults) {
                        if (isCorrect) {
                          optClasses = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
                        } else if (isChosen && !isCorrect) {
                          optClasses = 'bg-rose-950/60 border-rose-500 text-rose-200';
                        }
                      } else if (isChosen) {
                        optClasses = 'bg-cyan-950/60 border-cyan-500 text-cyan-200 font-medium';
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={showQuizResults}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${optClasses}`}
                        >
                          <span>{option}</span>
                          {showQuizResults && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showQuizResults && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="pl-9 text-xs text-slate-400 p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono"
                    >
                      <strong className="text-cyan-400">Explanation: </strong>
                      {q.explanation}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {!showQuizResults ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
              className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/20"
            >
              Verify Answers & Claim XP
            </button>
          ) : (
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-center space-y-2">
              <span className="text-xs font-mono text-emerald-400 font-bold block">
                Challenge Complete! +50 XP recorded per correct answer.
              </span>
              <button
                onClick={() => markTopicComplete(topic.id)}
                className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold shadow-md shadow-emerald-500/20"
              >
                Mark Topic as Mastered
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* Bottom Sticky Navigation Bar */}
      <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        {previousTopic ? (
          <button
            onClick={() => setActiveTopicId(previousTopic.id)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <div className="text-left">
              <div className="text-[10px] text-slate-500">Previous Topic</div>
              <div className="truncate max-w-[140px]">{previousTopic.title}</div>
            </div>
          </button>
        ) : <div />}

        {/* Master Topic Button */}
        <button
          onClick={() => markTopicComplete(topic.id)}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
            isCompleted
              ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-300'
              : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? 'Topic Mastered (100 XP Earned)' : 'Mark as Mastered (+100 XP)'}
        </button>

        {nextTopic ? (
          <button
            onClick={() => setActiveTopicId(nextTopic.id)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-medium text-slate-300 flex items-center gap-2 transition-colors"
          >
            <div className="text-right">
              <div className="text-[10px] text-slate-500">Next Topic</div>
              <div className="truncate max-w-[140px]">{nextTopic.title}</div>
            </div>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </button>
        ) : <div />}
      </div>
    </div>
  );
};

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
          <div className="flex items-center gap-2 text-xs font-mono text-rose-400">
            <span>Chapter {chapter.number}: {chapter.title}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3 h-3" /> {topic.estimatedMinutes} min read
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('book')}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1.5 text-xs cursor-pointer"
              title="Switch to Textbook Reading Mode"
            >
              <BookOpen className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden sm:inline">Book Mode</span>
            </button>

            <button
              onClick={() => toggleBookmark(topic.id)}
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-rose-400 transition-colors flex items-center gap-1.5 text-xs"
            >
              {isBookmarked ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-rose-400 fill-rose-400/20" />
                  <span className="text-rose-400">Saved</span>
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
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-rose-500/40 shadow-lg shadow-rose-500/20 shrink-0 hidden sm:block group">
              <img
                src={topic.imageUrl || chapter.imageUrl}
                alt={topic.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-rose-950 via-slate-900 to-red-950 border-2 border-rose-500/40 p-2 shadow-lg shadow-rose-500/20 shrink-0 hidden sm:flex flex-col items-center justify-center text-center">
              <svg viewBox="0 0 100 100" className="w-6 h-6">
                <polygon points="50,12 85,26 78,72 50,92 22,72 15,26" fill="#0f172a" stroke="#e11d48" strokeWidth="4" />
                <polygon points="50,22 75,34 70,66 50,80 30,66 25,34" fill="#881337" opacity="0.9" />
                <line x1="38" y1="50" x2="62" y2="50" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span className="text-[7px] font-mono font-bold text-rose-300 uppercase tracking-tighter mt-0.5">ANGULUS</span>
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
          <strong className="text-rose-400 font-semibold">Executive Concept: </strong>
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
              ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/25 ring-1 ring-rose-400 font-extrabold'
              : 'text-rose-300 hover:text-rose-200 hover:bg-rose-950/30 border border-rose-500/20'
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
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20 ring-1 ring-rose-400'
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
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20 ring-1 ring-rose-400'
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
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20 ring-1 ring-rose-400'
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
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20 ring-1 ring-rose-400'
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
          <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/60 via-slate-900 to-purple-950/60 border border-rose-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-bold text-rose-300">Ready to test this in code?</div>
              <p className="text-[11px] text-slate-400">Launch the Interactive Lab to manipulate live state and observe the Angular Signals engine.</p>
            </div>
            <button
              onClick={() => {
                sounds.playSuccess();
                setActiveTab('scenario');
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 flex items-center gap-2 whitespace-nowrap active:scale-95 transition-all"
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
              <FlaskConical className="w-4 h-4 text-rose-400" /> {topic.realWorldScenarioTitle}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {topic.realWorldScenarioDescription}
            </p>
          </div>

          <ScenarioRenderer topicId={topic.id} />

          {/* Bottom helper button to advance to Mental Model */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('mentalModel');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-rose-400 text-xs font-bold flex items-center gap-2 transition-colors"
            >
              Explore Mental Model & Under The Hood 🧠 ➔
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
          <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/30 via-slate-900 to-slate-950 border border-purple-500/30 space-y-3">
            <div className="flex items-center gap-2 text-purple-400 font-bold text-sm uppercase tracking-wide">
              <Lightbulb className="w-4 h-4" /> Intuitive Mental Model
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {topic.mentalModelAnalogy}
            </p>
          </div>

          {/* Under The Hood Breakdown */}
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wide">
              <Brain className="w-4 h-4" /> Under The Hood Mechanics
            </div>
            <ul className="space-y-2.5 text-xs text-slate-300">
              {topic.underTheHoodNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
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

          {/* Advance button to Code Deep Dive */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('code');
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-rose-400 text-xs font-bold flex items-center gap-2 transition-colors"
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

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-200 leading-relaxed shadow-xl">
            <pre><code>{topic.codeSample.code}</code></pre>
          </div>

          {/* Advance button to Mastery Challenge */}
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('quiz');
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-rose-600/20"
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
                <HelpCircle className="w-4 h-4 text-rose-400" /> Mastery Knowledge Challenge
              </h3>
              <p className="text-xs text-slate-400">
                Answer correctly to earn XP and unlock the <code className="text-rose-400">{topic.badgeReward}</code> badge!
              </p>
            </div>
            <div className="text-xs font-mono text-rose-400 bg-rose-950 px-2.5 py-1 rounded-lg border border-rose-500/30">
              +{topic.quiz.length * 50} XP
            </div>
          </div>

          <div className="space-y-6">
            {topic.quiz.map((q, qIndex) => {
              const selectedOption = selectedAnswers[q.id];
              const hasAnswered = selectedOption !== undefined;
              const isCorrect = selectedOption === q.correctIndex;

              return (
                <div key={q.id} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-950 border border-slate-800 text-xs font-mono flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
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
                        optionClasses = 'bg-rose-950/40 border-rose-500 text-rose-200 font-semibold';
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
                    ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 active:scale-95'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                Submit Answers & Check Results
              </button>
            ) : (
              <button
                onClick={handleResetQuiz}
                className="py-2.5 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold"
              >
                Retake Challenge
              </button>
            )}

            {!isCompleted && showQuizResults && (
              <button
                onClick={() => markTopicComplete(topic.id)}
                className="py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" /> Claim Mastery (+100 XP)
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Sequential Footer Navigation (Previous / Next Topic) */}
      <div className="pt-8 border-t border-slate-800 flex items-center justify-between gap-4">
        {previousTopic ? (
          <button
            onClick={() => setActiveTopicId(previousTopic.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <div className="text-left hidden sm:block">
              <span className="text-[10px] text-slate-500 uppercase block font-mono">Previous</span>
              <span className="truncate max-w-[180px] block">{previousTopic.title}</span>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic ? (
          <button
            onClick={() => setActiveTopicId(nextTopic.id)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-lg shadow-rose-600/20 transition-all group"
          >
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-rose-200 uppercase block font-mono">Next Lesson</span>
              <span className="truncate max-w-[200px] block">{nextTopic.title}</span>
            </div>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <div className="text-xs font-mono text-emerald-400 flex items-center gap-2">
            <Award className="w-4 h-4" /> You've reached the final masterclass lesson!
          </div>
        )}
      </div>
    </div>
  );
};

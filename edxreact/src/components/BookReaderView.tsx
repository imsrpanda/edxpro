import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Sparkles, 
  Copy, 
  Check, 
  Bookmark, 
  BookmarkCheck, 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight,
  Shield, 
  Cpu, 
  FileCode, 
  CheckSquare, 
  RotateCcw,
  Layers
} from 'lucide-react';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface BookReaderViewProps {
  topic: Topic;
  chapter: Chapter;
  previousTopic?: Topic;
  nextTopic?: Topic;
}

// Helper to sanitize playful mascot/cartoon names into formal React engineering terms
function cleanTextbookText(text: string): string {
  if (!text) return '';
  return text
    .replace(/Meet "React Atom"/gi, 'Foundations of Declarative UI & React Architecture')
    .replace(/React Atom/gi, 'React Virtual DOM Reconciler')
    .replace(/Atom the mascot/gi, 'The React Component Engine')
    .replace(/Cap'n Component/gi, 'Higher-Order Component Pattern')
    .replace(/Fiber Bot/gi, 'Fiber Work-in-Progress Reconciler')
    .replace(/Hooky/gi, 'Stateful Hook Dispatcher')
    .replace(/Javy/gi, 'ECMAScript Engine');
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({
  topic,
  chapter,
  previousTopic,
  nextTopic,
}) => {
  const { 
    progress, 
    markTopicComplete, 
    recordQuizScore, 
    toggleBookmark, 
    setActiveTopicId, 
    setViewMode 
  } = useProgress();

  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showQuizResults, setShowQuizResults] = useState<boolean>(false);

  // Automatically scroll to top and reset state when topic changes
  React.useEffect(() => {
    setSelectedAnswers({});
    setShowQuizResults(false);
    setCopiedCode(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [topic.id]);

  const isCompleted = progress.completedTopicIds.includes(topic.id);
  const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);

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
      confetti({ particleCount: 50, spread: 60 });
    } else {
      sounds.playError();
    }

    recordQuizScore(topic.id, correctCount, topic.quiz.length);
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

  const sanitizedTitle = cleanTextbookText(topic.title);
  const sanitizedSummary = cleanTextbookText(topic.summary);
  const sanitizedCode = cleanTextbookText(topic.codeSample.code);

  return (
    <article className="max-w-4xl mx-auto space-y-10 py-2">
      {/* Textbook Chapter Header */}
      <header className="p-8 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-6 relative z-10">
          {/* Breadcrumb & Mode Banner */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-cyan-400 font-bold uppercase tracking-wider">
                Chapter 0{chapter.number}
              </span>
              <span>/</span>
              <span className="truncate max-w-xs">{chapter.title}</span>
            </div>

            {/* Mode Switcher pill */}
            <div className="flex items-center gap-2 self-start sm:self-center">
              <span className="px-2.5 py-1 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-[11px] font-mono font-bold text-cyan-300 flex items-center gap-1.5 shadow-sm">
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                <span>Textbook Reader Active</span>
              </span>
              <button
                onClick={() => setViewMode('visual')}
                className="px-3 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-[11px] font-bold text-slate-300 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                title="Switch back to Visual Story Mode"
              >
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span className="hidden sm:inline">Visual Story Mode</span>
              </button>
            </div>
          </div>

          {/* Standards Metadata Badges */}
          <div className="flex items-center gap-2 flex-wrap text-xs font-mono">
            <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-bold">
              React 19 Architecture
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800/60 font-bold">
              Concurrent Fiber Pipeline
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold">
              Level: {topic.level}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400 font-mono">
              Estimated Study Time: {topic.estimatedMinutes} minutes
            </span>
          </div>

          {/* Chapter Main Title */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {sanitizedTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-2 font-medium leading-relaxed max-w-3xl">
              {topic.subtitle}
            </p>
          </div>

          {/* Summary Callout Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/70 border-l-4 border-l-cyan-500 border border-slate-800 text-slate-200 text-sm leading-relaxed">
            <strong className="block text-cyan-400 font-bold text-xs font-mono uppercase tracking-wider mb-1">
              Architecture &amp; Specification Overview
            </strong>
            {sanitizedSummary}
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-3">
              <button
                onClick={handleToggleCompleted}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer ${
                  isCompleted
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold shadow-cyan-500/20 active:scale-95'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isCompleted ? 'Marked as Mastered' : 'Mark as Mastered'}</span>
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  toggleBookmark(topic.id);
                }}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isBookmarked
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                }`}
                title={isBookmarked ? 'Bookmarked in Study List' : 'Bookmark this chapter'}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="w-4 h-4 text-cyan-400" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="text-xs font-mono text-slate-500 hidden sm:block">
              React 19 &bull; Meta Open Source Standard
            </div>
          </div>
        </div>
      </header>

      {/* SECTION 1: Technical Exposition & Architectural Purpose */}
      <section className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 shadow-lg">
        <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-sm font-mono uppercase tracking-wider border-b border-slate-800 pb-3">
          <Layers className="w-4 h-4" />
          <h2>1. Specification Overview &amp; Architectural Purpose</h2>
        </div>

        <div className="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed space-y-4">
          <p>
            React transforms UI engineering into a mathematical function of state: <code className="text-cyan-300 font-mono">UI = f(state)</code>. Under the hood, modern React 19 couples concurrent scheduling with the Fiber reconciliation algorithm, treating component trees as resumable work units rather than static DOM templates.
          </p>

          <p>
            {cleanTextbookText(topic.realWorldScenarioDescription)}
          </p>
        </div>
      </section>

      {/* SECTION 2: Production Code Implementation */}
      <section className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-sm font-mono uppercase tracking-wider">
            <FileCode className="w-4 h-4" />
            <h2>2. Production Implementation Code</h2>
          </div>

          <button
            onClick={handleCopyCode}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedCode ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-200">
            {topic.codeSample.title}
          </div>
          <p className="text-xs text-slate-400">
            {topic.codeSample.description}
          </p>
        </div>

        {/* Code Snippet Box */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-cyan-200 leading-relaxed shadow-xl">
          <pre><code>{sanitizedCode}</code></pre>
        </div>
      </section>

      {/* SECTION 3: Fiber Engine Mechanics & Lifecycle */}
      <section className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 shadow-lg">
        <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-sm font-mono uppercase tracking-wider border-b border-slate-800 pb-3">
          <Cpu className="w-4 h-4" />
          <h2>3. Fiber Reconciler &amp; Runtime Mechanics</h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          How the React Fiber architecture executes this pattern across the render and commit phases:
        </p>

        <div className="space-y-3">
          {topic.underTheHoodNotes.map((note, index) => (
            <div 
              key={index} 
              className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-start gap-3.5"
            >
              <div className="w-6 h-6 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                0{index + 1}
              </div>
              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {cleanTextbookText(note)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: React 19 Best Practices & Principles */}
      <section className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 shadow-lg">
        <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-sm font-mono uppercase tracking-wider border-b border-slate-800 pb-3">
          <Shield className="w-4 h-4" />
          <h2>4. Engineering Principles &amp; Takeaways</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {topic.keyTakeaways.map((takeaway, index) => (
            <div 
              key={index} 
              className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {cleanTextbookText(takeaway)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Chapter Comprehension Check */}
      <section className="p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6 shadow-lg">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2.5 text-cyan-400 font-bold text-sm font-mono uppercase tracking-wider">
            <CheckSquare className="w-4 h-4" />
            <h2>5. Chapter Comprehension Check</h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {topic.quiz.length} Review Questions
          </span>
        </div>

        <div className="space-y-4">
          {topic.quiz.map((q, qIndex) => {
            const selectedOpt = selectedAnswers[q.id];
            const isAnswered = selectedOpt !== undefined;
            const isCorrect = selectedOpt === q.correctIndex;

            return (
              <div 
                key={q.id} 
                className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/90 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    Q{qIndex + 1}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-200 pt-0.5">
                    {cleanTextbookText(q.question)}
                  </h4>
                </div>

                <div className="space-y-2 ml-9">
                  {q.options.map((opt, optIndex) => {
                    const isOptionSelected = selectedOpt === optIndex;
                    let optionClasses = 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800';

                    if (showQuizResults) {
                      if (optIndex === q.correctIndex) {
                        optionClasses = 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300 font-semibold';
                      } else if (isOptionSelected && !isCorrect) {
                        optionClasses = 'bg-rose-950/40 border-rose-500/60 text-rose-300';
                      }
                    } else if (isOptionSelected) {
                      optionClasses = 'bg-cyan-500/20 border-cyan-500/60 text-cyan-200 font-semibold shadow-md';
                    }

                    return (
                      <button
                        key={optIndex}
                        disabled={showQuizResults}
                        onClick={() => handleSelectOption(q.id, optIndex)}
                        className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between gap-3 cursor-pointer ${optionClasses}`}
                      >
                        <span>{cleanTextbookText(opt)}</span>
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
                    {cleanTextbookText(q.explanation)}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quiz Submission / Reset */}
        <div className="flex items-center justify-between pt-2">
          {!showQuizResults ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
              className={`py-2.5 px-6 rounded-xl font-bold text-xs transition-all ${
                Object.keys(selectedAnswers).length === topic.quiz.length
                  ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 active:scale-95 cursor-pointer'
                  : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
              }`}
            >
              Verify Answers ({Object.keys(selectedAnswers).length} / {topic.quiz.length})
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <button
                onClick={handleRestartQuiz}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-bold flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Re-attempt Review
              </button>
              {nextTopic && (
                <button
                  onClick={() => {
                    sounds.playSuccess();
                    setActiveTopicId(nextTopic.id);
                  }}
                  className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-md shadow-cyan-500/20 cursor-pointer"
                >
                  Proceed to Next Chapter ➔
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Sequential Chapter Navigation Footer */}
      <footer className="flex items-center justify-between pt-6 border-t border-slate-800">
        {previousTopic ? (
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTopicId(previousTopic.id);
            }}
            className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-400" />
            <span>Previous: {previousTopic.title}</span>
          </button>
        ) : <div />}

        {nextTopic && (
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTopicId(nextTopic.id);
            }}
            className="px-5 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>Next: {nextTopic.title}</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </button>
        )}
      </footer>
    </article>
  );
};

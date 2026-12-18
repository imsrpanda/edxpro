import React, { useState } from 'react';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { LiveCssPlayground } from './scenarios/LiveCssPlayground';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Bookmark,
  Clock,
  Sparkles,
  Copy,
  Check,
  Cpu,
  Lightbulb,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Award,
} from 'lucide-react';

interface TopicViewProps {
  topic: Topic;
  chapter: Chapter;
  onNextTopic: () => void;
  onPrevTopic: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  chapter,
  onNextTopic,
  onPrevTopic,
  hasNext,
  hasPrev,
}) => {
  const { isTopicCompleted, markTopicCompleted, isTopicBookmarked, toggleBookmark, recordQuizScore } =
    useProgress();
  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const isCompleted = isTopicCompleted(topic.id);
  const isBookmarked = isTopicBookmarked(topic.id);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(topic.codeSample.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleOptionSelect = (qId: string, optIdx: number) => {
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
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#2563eb', '#38bdf8', '#10b981', '#f59e0b'],
      });
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Breadcrumb & Meta Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <span className="px-2 py-0.5 rounded bg-blue-950/60 text-blue-300 border border-blue-800/40 font-bold">
            Chapter 0{chapter.number}
          </span>
          <span>/</span>
          <span className="text-slate-300 font-semibold">{chapter.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-xs font-mono text-slate-400">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            {topic.estimatedMinutes} min read
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-white/5">
            {topic.level}
          </span>
          <button
            onClick={() => toggleBookmark(topic.id)}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
            }`}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Lesson'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Title & Subtitle */}
      <div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
          {topic.title}
        </h1>
        <p className="text-sm sm:text-base font-medium text-cyan-300 mt-2">
          {topic.subtitle}
        </p>
        <p className="text-sm text-slate-300 leading-relaxed mt-3">
          {topic.summary}
        </p>
      </div>

      {/* Real-World Production Scenario */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/30 via-slate-900/60 to-slate-950 border border-rose-500/30 shadow-xl">
        <div className="flex items-center gap-2 mb-2 text-rose-300 text-xs font-bold uppercase tracking-wider">
          <AlertTriangle className="w-4 h-4 text-rose-400" />
          <span>Real-World Scenario: {topic.realWorldScenarioTitle}</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          {topic.realWorldScenarioDescription}
        </p>
      </div>

      {/* Mental Model Analogy */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 via-cyan-950/20 to-slate-950 border border-cyan-500/30 shadow-xl">
        <div className="flex items-center gap-2 mb-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
          <Lightbulb className="w-4 h-4 text-cyan-400" />
          <span>Mental Model & Analogy</span>
        </div>
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
          "{topic.mentalModelAnalogy}"
        </p>
      </div>

      {/* Live Interactive CSS Playground */}
      {topic.playgroundType && (
        <div>
          <LiveCssPlayground type={topic.playgroundType} />
        </div>
      )}

      {/* Code Sample */}
      <div className="rounded-2xl border border-white/10 bg-slate-950 overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-white/10">
          <div>
            <h4 className="text-xs font-bold text-white tracking-wide">
              {topic.codeSample.title}
            </h4>
            <span className="text-[11px] text-slate-400">
              {topic.codeSample.description}
            </span>
          </div>
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 hover:text-white transition-all cursor-pointer border border-white/5"
          >
            {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedCode ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
        <pre className="p-4 overflow-x-auto text-xs font-mono text-cyan-300 bg-slate-950 leading-relaxed custom-scrollbar">
          <code>{topic.codeSample.code}</code>
        </pre>
      </div>

      {/* Under The Hood Engine Notes */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
          <Cpu className="w-4 h-4 text-purple-400" />
          <span>Under The Hood: Browser Engine Internals</span>
        </div>
        <ul className="space-y-2 text-xs text-slate-300">
          {topic.underTheHoodNotes.map((note, i) => (
            <li key={i} className="flex items-start gap-2 leading-relaxed">
              <span className="text-purple-400 font-bold">•</span>
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Key Takeaways */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-white/10 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Key Takeaways</span>
        </div>
        <ul className="space-y-2 text-xs text-slate-300">
          {topic.keyTakeaways.map((item, i) => (
            <li key={i} className="flex items-start gap-2 leading-relaxed">
              <span className="text-emerald-400 font-bold">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Interactive Quiz */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-cyan-500/30 space-y-6 shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Knowledge Check & Certification</h3>
          </div>
          <span className="text-xs font-mono text-amber-400 flex items-center gap-1 font-semibold">
            <Award className="w-4 h-4" />
            {topic.badgeReward}
          </span>
        </div>

        <div className="space-y-6">
          {topic.quiz.map((q, qIndex) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;

            return (
              <div key={q.id} className="space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-slate-200">
                  {qIndex + 1}. {q.question}
                </p>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    let optionStyle = 'border-white/10 bg-slate-900/60 hover:bg-slate-800/80 text-slate-300';

                    if (quizSubmitted) {
                      if (optIdx === q.correctIndex) {
                        optionStyle = 'border-emerald-500/80 bg-emerald-950/40 text-emerald-200';
                      } else if (isSelected) {
                        optionStyle = 'border-rose-500/80 bg-rose-950/40 text-rose-200';
                      }
                    } else if (isSelected) {
                      optionStyle = 'border-cyan-400 bg-cyan-950/40 text-white shadow-sm';
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleOptionSelect(q.id, optIdx)}
                        disabled={quizSubmitted}
                        className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {quizSubmitted && optIdx === q.correctIndex && (
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div
                    className={`p-3 rounded-xl text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-950/30 text-emerald-300 border border-emerald-500/30'
                        : 'bg-rose-950/30 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    <span className="font-bold">{isCorrect ? 'Correct! ' : 'Incorrect. '}</span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!quizSubmitted ? (
          <button
            onClick={handleSubmitQuiz}
            disabled={Object.keys(selectedAnswers).length < topic.quiz.length}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer"
          >
            Submit Answers (+50 XP)
          </button>
        ) : (
          <div className="flex items-center justify-between pt-2 text-xs font-mono text-emerald-400">
            <span>✓ Answers verified & progress saved!</span>
            <span>+50 XP Earned</span>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-6 border-t border-white/10">
        <button
          onClick={onPrevTopic}
          disabled={!hasPrev}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-white/10 hover:border-white/30 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Lesson</span>
        </button>

        {!isCompleted && (
          <button
            onClick={() => markTopicCompleted(topic.id, 25)}
            className="px-4 py-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/40 text-xs font-semibold transition-all cursor-pointer shadow-sm"
          >
            Mark as Completed
          </button>
        )}

        <button
          onClick={onNextTopic}
          disabled={!hasNext}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-semibold text-white shadow-lg transition-all cursor-pointer"
        >
          <span>Next Lesson</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};

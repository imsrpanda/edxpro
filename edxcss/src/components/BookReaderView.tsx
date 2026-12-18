import React from 'react';
import { chapters } from '../data/chaptersData';
import { Topic, Chapter } from '../types';
import { useProgress } from '../context/ProgressContext';
import { CheckCircle2, Bookmark, Clock, Lightbulb, AlertTriangle, BookOpen } from 'lucide-react';

interface BookReaderViewProps {
  onSelectTopic: (topicId: string) => void;
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({ onSelectTopic }) => {
  const { isTopicCompleted } = useProgress();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-16">
      {/* Book Reader Header */}
      <div className="text-center pb-8 border-b border-white/10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/60 border border-blue-500/30 text-blue-300 text-xs font-mono mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Continuous Textbook Study Mode</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          Modern CSS & Layout Architecture
        </h1>
        <p className="text-sm text-slate-400 mt-2 max-w-xl mx-auto">
          From the foundational Cascade algorithms and Box Model mechanics to CSS Grid, Subgrid, Container Queries, and 60fps compositor pipelines.
        </p>
      </div>

      {/* Chapters & Topics Stream */}
      {chapters.map((chapter) => (
        <section key={chapter.id} className="space-y-10">
          <div className="pb-4 border-b border-white/10">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
              Chapter {chapter.number} • {chapter.level}
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">{chapter.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{chapter.description}</p>
          </div>

          <div className="space-y-12">
            {chapter.topics.map((topic, i) => {
              const isDone = isTopicCompleted(topic.id);

              return (
                <div
                  key={topic.id}
                  id={topic.id}
                  className="p-6 rounded-2xl bg-slate-950/60 border border-white/10 space-y-4 hover:border-cyan-500/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-cyan-400 font-semibold">
                      Lesson {chapter.number}.{i + 1}
                    </span>
                    <button
                      onClick={() => onSelectTopic(topic.id)}
                      className="text-xs font-medium text-slate-400 hover:text-white underline decoration-slate-600 cursor-pointer"
                    >
                      Open in Interactive Studio →
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-white">{topic.title}</h3>
                  <p className="text-xs font-medium text-cyan-300">{topic.subtitle}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{topic.summary}</p>

                  {/* Analogy Quote */}
                  <div className="p-4 rounded-xl bg-slate-900/80 border border-white/5 text-xs text-slate-300 italic">
                    "{topic.mentalModelAnalogy}"
                  </div>

                  {/* Code Snippet */}
                  <pre className="p-4 rounded-xl bg-slate-900 text-xs font-mono text-cyan-300 overflow-x-auto custom-scrollbar">
                    <code>{topic.codeSample.code}</code>
                  </pre>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

import React from 'react';
import { chapters } from '../data/chaptersData';
import { getStoryForTopic } from '../data/visualStoriesData';
import { BookOpen, Sparkles, Code2, CheckCircle2, Zap, ArrowRight } from 'lucide-react';

interface BookReaderViewProps {
  onSelectTopic: (topicId: string) => void;
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({ onSelectTopic }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
      {/* Book Cover Header */}
      <div className="text-center space-y-3 pb-8 border-b border-white/10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold">
          <BookOpen className="w-3.5 h-3.5 text-purple-400" />
          <span>Continuous Textbook & Field Guide</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Modern .NET 10 (LTS) & C# 14 / 15 Architecture Manual
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          The complete, authoritative guide to CoreCLR internals, single-file C# apps, zero-allocation memory management, high-concurrency threading, Minimal APIs, EF Core 10, .NET Aspire, and enterprise resilience.
        </p>
      </div>

      {/* Chapters Render Loop */}
      {chapters.map((chapter) => (
        <section key={chapter.id} className="space-y-6">
          {/* Chapter Title Badge */}
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-purple-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{chapter.icon}</span>
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-purple-400 font-bold block">
                  Chapter {chapter.order}
                </span>
                <h2 className="text-base font-bold text-white">{chapter.title}</h2>
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {chapter.topics.length} Lessons
            </span>
          </div>

          {/* Topics in Chapter */}
          <div className="space-y-6 pl-2 sm:pl-4">
            {chapter.topics.map((topic, idx) => {
              return (
                <article
                  key={topic.id}
                  className="p-5 rounded-2xl bg-slate-950/60 border border-white/10 space-y-4 hover:border-purple-500/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-purple-400 font-bold">
                        Section {chapter.order}.{idx + 1}
                      </span>
                      <h3 className="text-sm font-bold text-white mt-0.5">{topic.title}</h3>
                    </div>
                    <button
                      onClick={() => onSelectTopic(topic.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 text-xs font-semibold self-start sm:self-auto cursor-pointer"
                    >
                      <span>Open in Studio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {topic.summary}
                  </p>

                  {/* Code Sample */}
                  {topic.codeDeepDive?.code && (
                    <div className="rounded-xl bg-black/60 border border-white/5 p-3.5 overflow-x-auto">
                      <div className="text-[10px] font-mono text-slate-400 mb-1.5">
                        {topic.codeDeepDive.filename || 'Program.cs'}
                      </div>
                      <pre className="text-[11px] font-mono text-purple-200/90 leading-relaxed">
                        <code>{topic.codeDeepDive.code}</code>
                      </pre>
                    </div>
                  )}

                  {/* Key Takeaways */}
                  {topic.keyTakeaways && topic.keyTakeaways.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                        Key Takeaways:
                      </span>
                      <ul className="space-y-1">
                        {topic.keyTakeaways.map((takeaway, k) => (
                          <li key={k} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                            <span>{takeaway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

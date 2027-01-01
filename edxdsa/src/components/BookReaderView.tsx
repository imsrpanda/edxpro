import React from 'react';
import { BookOpen, ArrowRight, Clock, Award } from 'lucide-react';
import { chapters } from '../data/chaptersData';
import { sounds } from '../utils/sound';

interface BookReaderViewProps {
  onSelectTopic: (topicId: string) => void;
  onExitBookMode: () => void;
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({
  onSelectTopic,
  onExitBookMode
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-slate-900/80 to-sky-500/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400 mb-2">
            <BookOpen className="w-4 h-4" /> Complete DSA Handbook
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Data Structures, Algorithms &amp; Patterns — Field Manual
          </h1>
          <p className="text-sm text-slate-300 mt-2">
            All 5 chapters and 28 interactive lessons from Big-O, Arrays &amp; Hashing to Sorting, KMP/Rabin-Karp, Binary Search, Trees, Heaps, Graphs, LRU/LFU Caches, Union-Find, Backtracking, Dynamic Programming, and Segment/Fenwick Trees.
          </p>
        </div>
        <button
          onClick={() => {
            sounds.playSwitch();
            onExitBookMode();
          }}
          className="shrink-0 px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-semibold text-xs hover:bg-cyan-400 transition"
        >
          Back to Interactive Studio
        </button>
      </div>

      {chapters.map((chapter) => (
        <section key={chapter.id} className="space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Chapter 0{chapter.number} · {chapter.level}
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">{chapter.title}</h2>
            <p className="text-sm text-slate-400 mt-1">{chapter.description}</p>
          </div>

          <div className="space-y-8">
            {chapter.topics.map((topic, idx) => (
              <article
                key={topic.id}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-sky-400 font-semibold">
                    Lesson {chapter.number}.{idx + 1} · {topic.level}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {topic.estimatedMinutes}m
                    </span>
                    <span className="flex items-center gap-1 text-cyan-300">
                      <Award className="w-3.5 h-3.5" /> {topic.badgeReward}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{topic.title}</h3>
                  <p className="text-sm text-cyan-300/90 mt-0.5">{topic.subtitle}</p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{topic.summary}</p>

                <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
                  <p className="text-xs font-semibold text-cyan-400 mb-1">
                    Mental Model: {topic.realWorldScenarioTitle}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {topic.mentalModelAnalogy}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-5">
                  {topic.keyTakeaways.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                <pre className="rounded-xl bg-[#04070b] border border-slate-800 p-4 text-xs font-mono text-cyan-300 overflow-x-auto">
                  <code>{topic.codeSample.code}</code>
                </pre>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      sounds.playClick();
                      onSelectTopic(topic.id);
                      onExitBookMode();
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
                  >
                    Open in Interactive Lab &amp; Quiz <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

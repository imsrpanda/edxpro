import React from 'react';
import { chapters } from '../data/chaptersData';
import { BookOpen, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

interface BookReaderViewProps {
  onSelectTopic: (topicId: string) => void;
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({ onSelectTopic }) => {
  const { isTopicCompleted } = useProgress();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:px-8 space-y-12">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 text-xs font-mono font-bold">
          <BookOpen className="w-3.5 h-3.5" />
          Continuous Textbook Reader Mode
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          Modern Python 3.12-3.13: The Complete Architectural Handbook
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto">
          Read sequentially through all 7 chapters and 32 topics. Click any topic header to open the interactive studio.
        </p>
      </div>

      <div className="space-y-12">
        {chapters.map((chapter) => (
          <div key={chapter.id} className="space-y-6">
            <div className="border-b border-white/10 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold uppercase text-yellow-400">
                  Chapter {chapter.number}
                </span>
                <h2 className="text-xl font-bold text-white mt-1">
                  {chapter.title}
                </h2>
                <p className="text-xs text-slate-400 mt-1">{chapter.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              {chapter.topics.map((topic, idx) => (
                <div
                  key={topic.id}
                  className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 space-y-4 hover:border-yellow-500/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono text-yellow-400 font-bold">
                        {chapter.number}.{idx + 1}
                      </span>
                      <h3
                        onClick={() => onSelectTopic(topic.id)}
                        className="text-lg font-bold text-white hover:text-yellow-400 transition-colors cursor-pointer mt-0.5"
                      >
                        {topic.title}
                      </h3>
                    </div>
                    <button
                      onClick={() => onSelectTopic(topic.id)}
                      className="px-3 py-1.5 rounded-lg bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 text-xs font-semibold cursor-pointer shrink-0"
                    >
                      Open Studio ➔
                    </button>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {topic.summary}
                  </p>

                  {topic.codeSample && (
                    <pre className="p-4 rounded-xl bg-slate-950 text-xs font-mono text-slate-200 overflow-x-auto border border-white/5">
                      <code>{topic.codeSample.code}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

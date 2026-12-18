import React from 'react';
import { VisualStory } from '../types';
import { AlertCircle, CheckCircle2, Sparkles, Layers } from 'lucide-react';

interface VisualStoryExplainerProps {
  story: VisualStory;
}

export const VisualStoryExplainer: React.FC<VisualStoryExplainerProps> = ({ story }) => {
  return (
    <div className="space-y-6">
      {/* Code Comparison (Anti-Pattern vs Idiomatic) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Anti-Pattern */}
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/10 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
              <AlertCircle className="w-4 h-4" />
              <span>Anti-Pattern / Pain Point</span>
            </div>
            <pre className="text-xs font-mono text-slate-300 bg-slate-950/80 p-3 rounded-lg overflow-x-auto border border-rose-500/20 custom-scrollbar">
              <code>{story.theProblemWithoutIt.codeSnippet}</code>
            </pre>
          </div>
          <p className="text-xs text-slate-300 mt-3 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
        </div>

        {/* Idiomatic Solution */}
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/10 p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Idiomatic Modern Solution</span>
            </div>
            <pre className="text-xs font-mono text-slate-200 bg-slate-950/80 p-3 rounded-lg overflow-x-auto border border-emerald-500/20 custom-scrollbar">
              <code>{story.theSolution.codeSnippet}</code>
            </pre>
          </div>
          <p className="text-xs text-slate-300 mt-3 leading-relaxed">
            {story.theSolution.description}
          </p>
        </div>
      </div>

      {/* Real-World Production Impacts */}
      <div>
        <h4 className="text-xs font-mono uppercase text-slate-400 font-bold tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          <span>Real-World Production Impact</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {story.realLifeExamples.map((ex, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-white/5 bg-slate-900/30 flex flex-col gap-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{ex.icon}</span>
                <span className="text-xs font-bold text-white">{ex.title}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {ex.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

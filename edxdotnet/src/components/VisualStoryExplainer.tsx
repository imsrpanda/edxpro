import React from 'react';
import { VisualStory } from '../types';
import { ComicStoryAnimator } from './ComicStoryAnimator';
import { AlertCircle, CheckCircle2, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

interface VisualStoryExplainerProps {
  story: VisualStory;
}

export const VisualStoryExplainer: React.FC<VisualStoryExplainerProps> = ({ story }) => {
  return (
    <div className="space-y-6">
      {/* 4-Panel Comic Animator */}
      <ComicStoryAnimator story={story} />

      {/* Side-by-side Problem vs Idiomatic Solution Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Anti-Pattern Box */}
        <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/30 space-y-3">
          <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
            <AlertCircle className="w-4 h-4" />
            <span>Anti-Pattern / Naive Bottleneck</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
          <div className="rounded-xl bg-black/60 border border-red-500/20 p-3 overflow-x-auto">
            <pre className="text-[11px] font-mono text-red-200/90 leading-relaxed">
              <code>{story.theProblemWithoutIt.codeSnippet}</code>
            </pre>
          </div>
        </div>

        {/* Idiomatic .NET 9 Pattern Box */}
        <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Idiomatic .NET 10 (LTS) & C# 14 / 15 Architecture</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theSolution.description}
          </p>
          <div className="rounded-xl bg-black/60 border border-emerald-500/20 p-3 overflow-x-auto">
            <pre className="text-[11px] font-mono text-emerald-200/90 leading-relaxed">
              <code>{story.theSolution.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Real-World Production Impacts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {story.realLifeExamples.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-900/50 border border-white/5 space-y-1.5"
          >
            <div className="text-xl">{item.icon}</div>
            <h5 className="text-xs font-bold text-white">{item.title}</h5>
            <p className="text-[11px] text-slate-400 leading-tight">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Core Engineering Takeaway */}
      <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 flex items-start gap-3">
        <Zap className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-purple-200 leading-relaxed">
          <span className="font-bold text-purple-300">Architect's Takeaway: </span>
          {story.teachingTakeaway}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { AlertTriangle, CheckCircle2, Lightbulb, Sparkles } from 'lucide-react';
import { VisualStory } from '../types';
import { ComicStoryAnimator } from './ComicStoryAnimator';

interface Props {
  story: VisualStory;
  accentColor: string;
}

export const VisualStoryExplainer: React.FC<Props> = ({ story, accentColor }) => {
  return (
    <div className="space-y-6">
      {/* Story Banner */}
      <div className="bg-gradient-to-br from-rose-500/10 via-[#150d12] to-amber-500/10 border border-rose-500/25 rounded-xl p-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-2xl shrink-0">
            {story.emoji}
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Sparkles size={13} className="text-rose-400" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-rose-300">
                Real-World Analogy
              </span>
            </div>
            <h3 className="text-lg font-bold text-white">{story.title}</h3>
            <p className="text-xs font-mono text-amber-300">{story.tagline}</p>
            <p className="text-sm text-slate-300 leading-relaxed pt-1">{story.storyScenario}</p>
          </div>
        </div>
      </div>

      {/* Animated Storyboard */}
      <ComicStoryAnimator story={story} accentColor={accentColor} />

      {/* Without vs With Playwright */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[#160b0f] border border-red-500/25 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
            <AlertTriangle size={14} />
            Flaky Trap (Without It)
          </div>
          <pre className="bg-black/40 border border-white/10 rounded-lg p-3 text-xs font-mono text-red-200 overflow-x-auto whitespace-pre-wrap">
            {story.theProblemWithoutIt.codeSnippet}
          </pre>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
        </div>

        <div className="bg-[#0d1714] border border-emerald-500/25 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <CheckCircle2 size={14} />
            Playwright Solution
          </div>
          <pre className="bg-black/40 border border-white/10 rounded-lg p-3 text-xs font-mono text-emerald-200 overflow-x-auto whitespace-pre-wrap">
            {story.theSolution.codeSnippet}
          </pre>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theSolution.description}
          </p>
        </div>
      </div>

      {/* Real-Life Examples */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {story.realLifeExamples.map((ex, i) => (
          <div
            key={i}
            className="bg-[#120b10] border border-white/10 rounded-xl p-4 flex items-start gap-3"
          >
            <span className="text-xl shrink-0">{ex.icon}</span>
            <div>
              <h4 className="text-xs font-bold text-white mb-1">{ex.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{ex.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Golden Rule */}
      <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-4 flex items-start gap-3">
        <Lightbulb size={18} className="text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 block mb-0.5">
            Golden Takeaway
          </span>
          <p className="text-sm text-amber-100 font-medium">{story.teachingTakeaway}</p>
        </div>
      </div>
    </div>
  );
};

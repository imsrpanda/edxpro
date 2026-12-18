import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, XCircle, CheckCircle2 } from 'lucide-react';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
}

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const steps = story.visualSteps || [];
  const step = steps[stepIdx];

  const prev = () => {
    sounds.playClick();
    setStepIdx((i) => (i > 0 ? i - 1 : Math.max(steps.length - 1, 0)));
  };

  const next = () => {
    sounds.playClick();
    setStepIdx((i) => (steps.length > 0 ? (i + 1) % steps.length : 0));
  };

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-slate-900/90 via-[#07110f] to-slate-950 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{story.emoji}</span>
          <div>
            <h4 className="text-sm font-bold text-white">{story.title}</h4>
            <p className="text-xs text-emerald-300/90">{story.tagline}</p>
          </div>
        </div>
        {steps.length > 0 && (
          <span className="text-xs font-mono text-slate-400">
            Step {stepIdx + 1} / {steps.length}
          </span>
        )}
      </div>

      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/70 border border-slate-800/80 rounded-xl p-3.5">
        {story.storyScenario}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400">
            <XCircle className="w-4 h-4" /> Without It (Disaster)
          </div>
          <pre className="rounded-lg bg-[#030706] border border-slate-800 p-2.5 text-[11px] font-mono text-rose-200 overflow-x-auto">
            <code>{story.theProblemWithoutIt.codeSnippet}</code>
          </pre>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
            <CheckCircle2 className="w-4 h-4" /> The Production RAG Way
          </div>
          <pre className="rounded-lg bg-[#030706] border border-slate-800 p-2.5 text-[11px] font-mono text-emerald-300 overflow-x-auto">
            <code>{story.theSolution.codeSnippet}</code>
          </pre>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theSolution.description}
          </p>
        </div>
      </div>

      {step && (
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${story.title}-${stepIdx}`}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 flex items-center justify-between gap-3"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <Sparkles className="w-3.5 h-3.5" /> {step.label}
                </div>
                <p className="text-xs text-slate-300 mt-0.5">{step.sublabel}</p>
              </div>
              <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
                {step.accent}
              </span>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between">
            <button
              onClick={prev}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:border-emerald-500/40 hover:text-white transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>

            <div className="flex items-center gap-1.5">
              {steps.map((_, i: number) => (
                <button
                  key={i}
                  onClick={() => {
                    sounds.playClick();
                    setStepIdx(i);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    i === stepIdx ? 'w-6 bg-emerald-400' : 'w-2 bg-slate-700 hover:bg-slate-600'
                  }`}
                  aria-label={`Step ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/30 transition"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, RotateCcw } from 'lucide-react';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
}

const accentStyles: Record<string, string> = {
  rose: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
  red: 'border-red-500/40 bg-red-500/10 text-red-300',
  purple: 'border-purple-500/40 bg-purple-500/10 text-purple-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
};

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setActiveStep(0);
    setPlaying(false);
  }, [story.title]);

  useEffect(() => {
    if (!playing) return;
    if (activeStep >= story.visualSteps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => {
      setActiveStep((s) => s + 1);
    }, 1100);
    return () => clearTimeout(timer);
  }, [playing, activeStep, story.visualSteps.length]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#05090f] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{story.emoji}</span>
            <h3 className="text-lg font-bold text-white leading-tight">{story.title}</h3>
          </div>
          <p className="text-xs sm:text-sm text-emerald-300/90 font-medium">{story.tagline}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveStep(0);
              setPlaying(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition"
          >
            <Play className="w-3 h-3" /> Animate
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveStep(0);
              setPlaying(false);
            }}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition"
            title="Reset animation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/60 border border-slate-800/80 rounded-xl p-4">
        {story.storyScenario}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-rose-400 font-semibold">
            Before / Without Pattern
          </div>
          <pre className="rounded-lg bg-[#030508] border border-slate-800/80 p-3 text-[11px] font-mono text-rose-200 overflow-x-auto whitespace-pre-wrap">
            {story.theProblemWithoutIt.codeSnippet}
          </pre>
          <p className="text-xs text-slate-400 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
            After / Production Pattern
          </div>
          <pre className="rounded-lg bg-[#030508] border border-slate-800/80 p-3 text-[11px] font-mono text-emerald-200 overflow-x-auto whitespace-pre-wrap">
            {story.theSolution.codeSnippet}
          </pre>
          <p className="text-xs text-slate-400 leading-relaxed">
            {story.theSolution.description}
          </p>
        </div>
      </div>

      <div className="pt-1">
        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-2.5">
          Step-by-step flow (click any stage)
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          {story.visualSteps.map((step, i) => {
            const isActive = i === activeStep;
            const style = accentStyles[step.accent] || accentStyles.emerald;
            return (
              <React.Fragment key={i}>
                <motion.button
                  onClick={() => {
                    sounds.playClick();
                    setActiveStep(i);
                    setPlaying(false);
                  }}
                  animate={{ scale: isActive ? 1.02 : 1, opacity: i <= activeStep ? 1 : 0.6 }}
                  className={`flex-1 rounded-xl border p-3 text-left transition ${style} ${
                    isActive ? 'ring-1 ring-emerald-400/60 shadow-lg' : ''
                  }`}
                >
                  <div className="text-[10px] font-mono opacity-80">STEP 0{i + 1}</div>
                  <div className="text-xs font-bold text-white mt-0.5">{step.label}</div>
                  <div className="text-[11px] text-slate-300 mt-0.5">{step.sublabel}</div>
                </motion.button>
                {i < story.visualSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-slate-600 hidden sm:block shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

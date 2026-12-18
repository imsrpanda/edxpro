import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronRight, Sparkles } from 'lucide-react';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';

interface Props {
  story: VisualStory;
  accentColor: string;
}

export const ComicStoryAnimator: React.FC<Props> = ({ story, accentColor }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    setActiveStep(0);
  }, [story.title]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % story.visualSteps.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPlaying, story.visualSteps.length]);

  const current = story.visualSteps[activeStep] || story.visualSteps[0];

  return (
    <div className="bg-[#120b10] border border-white/10 rounded-xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={15} className="text-rose-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-rose-300 font-semibold">
            Animated Step-by-Step Storyboard
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              sounds.playClick();
              setIsPlaying((p) => !p);
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-white/10 text-xs text-slate-200 border border-white/10"
          >
            {isPlaying ? <Pause size={12} /> : <Play size={12} />}
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveStep(0);
            }}
            className="p-1.5 rounded-md bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
            title="Restart"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      {/* Step Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {story.visualSteps.map((step, idx) => {
          const isActive = idx === activeStep;
          return (
            <button
              key={idx}
              onClick={() => {
                sounds.playClick();
                setIsPlaying(false);
                setActiveStep(idx);
              }}
              className={`text-left p-3.5 rounded-xl border transition-all relative ${
                isActive
                  ? 'bg-rose-500/15 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.2)] scale-[1.02]'
                  : 'bg-[#0b060a] border-white/10 opacity-70 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className="text-[10px] font-mono px-1.5 py-0.5 rounded font-bold"
                  style={{
                    backgroundColor: isActive ? `${accentColor}30` : 'rgba(255,255,255,0.06)',
                    color: isActive ? accentColor : '#94a3b8',
                  }}
                >
                  STEP 0{idx + 1}
                </span>
                {idx < story.visualSteps.length - 1 && (
                  <ChevronRight size={13} className="text-slate-600 hidden md:block" />
                )}
              </div>
              <div className="text-xs font-bold text-white mb-1">{step.label}</div>
              <div className="text-[11px] font-mono text-slate-400">{step.sublabel}</div>
            </button>
          );
        })}
      </div>

      {/* Active Spotlight */}
      {current && (
        <div className="bg-black/35 border border-rose-500/20 rounded-lg px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-xl">{story.emoji}</span>
            <div>
              <div className="text-xs font-bold text-white">{current.label}</div>
              <div className="text-[11px] text-rose-300 font-mono">{current.sublabel}</div>
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-500">
            Frame {activeStep + 1} / {story.visualSteps.length}
          </span>
        </div>
      )}
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { VisualStory } from '../types';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
}

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [simulatedFailure, setSimulatedFailure] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStep((prev) => {
          if (prev >= story.visualSteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          sounds.playSwitch();
          return prev + 1;
        });
      }, 2200);
    }
    return () => clearInterval(timer);
  }, [isPlaying, story.visualSteps.length]);

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStep(0);
    setSimulatedFailure(false);
    sounds.playClick();
  };

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    sounds.playClick();
  };

  const togglePlay = () => {
    if (activeStep >= story.visualSteps.length - 1) {
      setActiveStep(0);
    }
    setIsPlaying(!isPlaying);
    sounds.playClick();
  };

  return (
    <div className="rounded-2xl border border-yellow-500/20 bg-slate-950/80 backdrop-blur-xl p-5 space-y-5">
      {/* Comic Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">{story.emoji}</span>
            <h3 className="text-base font-bold text-white">{story.title}</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{story.tagline}</p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => {
              setSimulatedFailure(!simulatedFailure);
              sounds.playClick();
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              simulatedFailure
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'bg-slate-900 border border-white/10 text-slate-300 hover:text-white'
            }`}
            title="Simulate unhandled error / memory leak"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{simulatedFailure ? 'Fix Anti-Pattern' : 'Break Pipeline'}</span>
          </button>

          <button
            onClick={togglePlay}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Comic'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-900 border border-white/10 hover:border-white/20 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Comic Panels Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {story.visualSteps.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;

          return (
            <div
              key={idx}
              onClick={() => handleStepClick(idx)}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[140px] ${
                isActive
                  ? simulatedFailure && idx === 2
                    ? 'bg-rose-950/40 border-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                    : 'bg-yellow-500/10 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.25)]'
                  : isPassed
                  ? 'bg-slate-900/60 border-emerald-500/40'
                  : 'bg-slate-900/20 border-white/5 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase font-bold text-slate-400">
                  Panel {idx + 1}
                </span>
                {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping" />
                )}
              </div>

              <div className="my-2">
                <h4 className="text-xs font-bold text-white leading-snug">
                  {step.label}
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  {simulatedFailure && idx === 2
                    ? '💥 GIL Bottleneck / Memory Leak: Blocked!'
                    : step.sublabel}
                </p>
              </div>

              <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    simulatedFailure && idx === 2
                      ? 'bg-rose-500 w-full'
                      : isActive
                      ? 'bg-yellow-400 w-full'
                      : isPassed
                      ? 'bg-emerald-400 w-full'
                      : 'w-0'
                  }`}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Comic Storyboard Narrator */}
      <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 leading-relaxed">
          <span className="font-bold text-white">Narrator: </span>
          {story.storyScenario}
        </div>
      </div>
    </div>
  );
};

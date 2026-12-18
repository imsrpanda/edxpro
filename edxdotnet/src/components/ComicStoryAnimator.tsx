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
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 backdrop-blur-xl p-5 space-y-5">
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
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              simulatedFailure
                ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                : 'bg-slate-900 text-slate-400 border border-white/10 hover:text-white'
            }`}
            title="Simulate Anti-Pattern Crash / Gen 2 GC Pause"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{simulatedFailure ? 'Simulating Fault' : 'Simulate Fault'}</span>
          </button>

          <button
            onClick={togglePlay}
            className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-purple-600/20"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Comic'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Restart Comic"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Simulated Fault Alert Banner */}
      {simulatedFailure && (
        <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
          <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <span className="font-bold text-red-300">RUNTIME BOTTLENECK DETECTED:</span>
            <p className="text-red-200/80 font-mono text-[11px]">
              {story.theProblemWithoutIt.description}
            </p>
          </div>
        </div>
      )}

      {/* Comic Storyboard Panels (4-Step Pipeline) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {story.visualSteps.map((step, idx) => {
          const isActive = activeStep === idx;
          const isPassed = activeStep > idx;

          return (
            <div
              key={idx}
              onClick={() => handleStepClick(idx)}
              className={`relative p-4 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? 'bg-purple-950/40 border-purple-500/80 shadow-lg shadow-purple-950/50 scale-[1.02]'
                  : isPassed
                  ? 'bg-slate-900/40 border-purple-500/20 opacity-80 hover:opacity-100'
                  : 'bg-slate-950/40 border-white/5 opacity-50 hover:opacity-75'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase font-bold text-purple-400">
                  Panel {idx + 1}
                </span>
                {isPassed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-purple-500/40" />
                )}
              </div>
              <h4 className="text-xs font-bold text-white mb-1">{step.label}</h4>
              <p className="text-[11px] text-slate-400 leading-snug">{step.sublabel}</p>
            </div>
          );
        })}
      </div>

      {/* Active Panel Detailed Focus */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-bold text-white">
            Current Stage: {story.visualSteps[activeStep]?.label}
          </span>
        </div>
        <p className="text-xs text-slate-300">
          {story.visualSteps[activeStep]?.sublabel}
        </p>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Zap, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Layers, 
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Terminal,
  Cpu,
  Shield
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
  topicId: string;
}

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story, topicId }) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveSceneIndex(prev => {
          const next = (prev + 1) % 4;
          if (next === 3) {
            sounds.playLevelUp();
            confetti({ particleCount: 35, spread: 60 });
          } else {
            sounds.playSwitch();
          }
          return next;
        });
      }, 4500);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const scenes = [
    {
      number: '01',
      title: 'The Real-World Dilemma',
      subtitle: 'Where Untyped Code Crashes',
      tag: 'INCITING INCIDENT',
      content: story.storyScenario,
      badgeColor: 'border-blue-500/40 text-blue-300 bg-blue-950/40'
    },
    {
      number: '02',
      title: 'The Under-the-Hood Trap',
      subtitle: 'Type Coercions & Silent Bugs',
      tag: 'COMPILER DIAGNOSTIC',
      content: story.theProblemWithoutIt.description,
      badgeColor: 'border-rose-500/40 text-rose-300 bg-rose-950/40'
    },
    {
      number: '03',
      title: 'Typer\'s Breakthrough',
      subtitle: 'TypeScript Architecture In Action',
      tag: 'THE ARCHITECTURAL WIN',
      content: story.theSolution.description,
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/40'
    },
    {
      number: '04',
      title: 'The Production Victory',
      subtitle: 'Zero Type Errors & Deterministic Safety',
      tag: 'MASTERED STANDARD',
      content: story.teachingTakeaway,
      badgeColor: 'border-indigo-500/40 text-indigo-300 bg-indigo-950/40'
    }
  ];

  const currentScene = scenes[activeSceneIndex];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-blue-500/30 shadow-2xl space-y-6">
      {/* Comic Header Controls */}
      <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300">
            <Sparkles className="w-4 h-4 text-blue-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Typer's 4-Panel Comic Strip Story</h3>
            <p className="text-[11px] text-blue-200/80">Visual Walkthrough &bull; {story.title}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sounds.playClick();
              setIsPlaying(!isPlaying);
            }}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Auto Play Story'}</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              setActiveSceneIndex(0);
            }}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-colors cursor-pointer"
            title="Restart Comic"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Comic Scene Thumbnails Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {scenes.map((scene, idx) => (
          <button
            key={idx}
            onClick={() => {
              sounds.playSwitch();
              setActiveSceneIndex(idx);
            }}
            className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
              activeSceneIndex === idx
                ? 'bg-blue-950/60 border-blue-400 ring-2 ring-blue-400/20 shadow-lg'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 opacity-70 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono font-black text-blue-400">PANEL {scene.number}</span>
              {activeSceneIndex === idx && <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />}
            </div>
            <div className="text-xs font-bold text-white truncate">{scene.title}</div>
            <div className="text-[10px] text-slate-400 truncate">{scene.subtitle}</div>
          </button>
        ))}
      </div>

      {/* Main Active Comic Panel Stage */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-slate-950 border border-slate-800 overflow-hidden min-h-[160px] flex flex-col justify-between">
        <div className="space-y-3 relative z-10">
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border font-bold uppercase tracking-wider ${currentScene.badgeColor}`}>
              {currentScene.tag}
            </span>
            <span className="text-xs font-mono text-slate-500">
              {activeSceneIndex + 1} of 4
            </span>
          </div>

          <h4 className="text-base sm:text-lg font-black text-white">
            {currentScene.title} <span className="text-blue-400 font-normal text-sm">— {currentScene.subtitle}</span>
          </h4>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-3xl">
            {currentScene.content}
          </p>
        </div>

        {/* Panel Stepper Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-900 mt-4 relative z-10">
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveSceneIndex(prev => (prev > 0 ? prev - 1 : 3));
            }}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-mono cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" /> Previous Panel
          </button>

          <div className="flex items-center gap-1.5">
            {scenes.map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeSceneIndex === i ? 'w-6 bg-blue-400' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveSceneIndex(prev => (prev < 3 ? prev + 1 : 0));
            }}
            className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-mono font-bold cursor-pointer"
          >
            Next Panel <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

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
  Cpu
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
      subtitle: 'Where Naive Code Breaks',
      tag: 'INCITING INCIDENT',
      content: story.storyScenario,
      badgeColor: 'border-amber-500/40 text-amber-300 bg-amber-950/40'
    },
    {
      number: '02',
      title: 'The Under-the-Hood Trap',
      subtitle: 'Engine Stalls & Leaks',
      tag: 'V8 BREAKDOWN',
      content: story.theProblemWithoutIt.description,
      badgeColor: 'border-rose-500/40 text-rose-300 bg-rose-950/40'
    },
    {
      number: '03',
      title: 'Javy\'s Breakthrough',
      subtitle: 'Modern ECMAScript In Action',
      tag: 'THE ARCHITECTURAL WIN',
      content: story.theSolution.description,
      badgeColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/40'
    },
    {
      number: '04',
      title: 'The Production Victory',
      subtitle: 'Zero Memory Leaks & 60 FPS',
      tag: 'MASTERED STANDARD',
      content: story.teachingTakeaway,
      badgeColor: 'border-yellow-500/40 text-yellow-300 bg-yellow-950/40'
    }
  ];

  const currentScene = scenes[activeSceneIndex];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl space-y-6">
      {/* Comic Header Controls */}
      <div className="flex items-center justify-between flex-wrap gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <span>Interactive Story Comic Strip</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                SCENE {activeSceneIndex + 1} OF 4
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">Walk through the narrative breakdown</p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sounds.playClick();
              setIsPlaying(!isPlaying);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Auto Play'}</span>
          </button>

          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveSceneIndex(0);
              setIsPlaying(false);
            }}
            className="p-1.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
            title="Reset to scene 1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4 Comic Panel Navigation Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {scenes.map((scene, idx) => (
          <button
            key={idx}
            onClick={() => {
              sounds.playSwitch();
              setActiveSceneIndex(idx);
            }}
            className={`p-2.5 rounded-xl text-left border transition-all ${
              activeSceneIndex === idx
                ? 'bg-amber-950/50 border-amber-400 shadow-md shadow-amber-500/20 ring-1 ring-amber-400/40'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 opacity-60 hover:opacity-100'
            }`}
          >
            <div className="text-[10px] font-mono text-amber-400 font-bold mb-0.5">
              PANEL {scene.number}
            </div>
            <div className="text-xs font-bold text-white truncate">{scene.title}</div>
          </button>
        ))}
      </div>

      {/* Active Scene Billboard */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSceneIndex}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/30 border border-amber-500/25 space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${currentScene.badgeColor}`}>
              {currentScene.tag}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {currentScene.subtitle}
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans">
            "{currentScene.content}"
          </p>

          {/* Quick Scene Step Indicator */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
            <button
              onClick={() => {
                if (activeSceneIndex > 0) {
                  sounds.playSwitch();
                  setActiveSceneIndex(activeSceneIndex - 1);
                }
              }}
              disabled={activeSceneIndex === 0}
              className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Previous Panel
            </button>

            <button
              onClick={() => {
                if (activeSceneIndex < 3) {
                  sounds.playSwitch();
                  setActiveSceneIndex(activeSceneIndex + 1);
                  if (activeSceneIndex === 2) {
                    sounds.playLevelUp();
                    confetti({ particleCount: 35, spread: 60 });
                  }
                }
              }}
              disabled={activeSceneIndex === 3}
              className="text-xs font-mono text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 disabled:opacity-30 disabled:pointer-events-none"
            >
              Next Panel <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

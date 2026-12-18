import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  Flame,
  ChevronRight,
  ChevronLeft,
  Database,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { VisualStory } from '../types';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
  topicId: string;
}

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story }) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [panicActive, setPanicActive] = useState<boolean>(false);
  const [queryMs, setQueryMs] = useState<number>(2.1);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveSceneIndex((prev) => {
          const next = (prev + 1) % 4;
          if (next === 3) {
            sounds.playLevelUp();
            confetti({ particleCount: 30, spread: 50 });
          } else {
            sounds.playSwitch();
          }
          return next;
        });
      }, 4500);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleSceneSelect = (idx: number) => {
    sounds.playClick();
    setActiveSceneIndex(idx);
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    sounds.playSwitch();
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    sounds.playClick();
    setActiveSceneIndex(0);
    setIsPlaying(false);
    setPanicActive(false);
    setQueryMs(2.1);
  };

  const triggerPanicSimulation = () => {
    sounds.playError();
    setPanicActive(true);
    setQueryMs(14800);
    setTimeout(() => {
      setPanicActive(false);
      setQueryMs(2.1);
    }, 2000);
  };

  const scenes = [
    {
      number: '01',
      title: 'Scene 1: The Innocent Migration',
      subtitle: 'It Ran Fast on 100 Seed Rows in Localhost!',
      badge: '⚠️ THE TRAP',
      badgeColor: 'border-amber-500/40 bg-amber-500/20 text-amber-300',
      description: story.theProblemWithoutIt.description,
      illustration: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30 font-mono text-xs text-amber-200/90 overflow-x-auto">
          <pre><code>{story.theProblemWithoutIt.codeSnippet}</code></pre>
        </div>
      ),
    },
    {
      number: '02',
      title: 'Scene 2: The 50-Million-Row Wake-Up Call',
      subtitle: 'Seq Scans, Lock Queues & Dead Tuple Bloat',
      badge: '🚨 PRODUCTION CHAOS',
      badgeColor: 'border-rose-500/40 bg-rose-500/20 text-rose-300',
      description: 'At 50 million rows, missing indexes, non-sargable filters, or unguarded DDL locks spike DB CPU to 100% and queue every API connection until healthchecks fail.',
      illustration: (
        <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-950 border border-rose-500/40 text-center space-y-3">
          <div className="flex items-center justify-center gap-3">
            <Flame className="w-8 h-8 text-rose-400 animate-pulse" />
            <div className="text-left font-mono">
              <div className="text-sm font-bold text-rose-300">POSTGRES CPU AT 100%!</div>
              <div className="text-xs text-slate-400">Query Time: {queryMs}ms • Active Locks Climbing</div>
            </div>
          </div>
          <button
            onClick={triggerPanicSimulation}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono font-bold shadow-lg shadow-rose-600/30 transition-all cursor-pointer"
          >
            {panicActive ? '🔥 Seq Scan Thrashing Disk...' : '💥 Simulate 50M-Row Spike'}
          </button>
        </div>
      ),
    },
    {
      number: '03',
      title: 'Scene 3: The PostgreSQL Engine Fix',
      subtitle: 'B-Tree / GIN / MVCC & EXPLAIN Verification',
      badge: '💡 THE BREAKTHROUGH',
      badgeColor: 'border-blue-500/40 bg-blue-500/20 text-blue-300',
      description: story.theSolution.description,
      illustration: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-blue-500/30 font-mono text-xs text-sky-300 overflow-x-auto">
          <pre><code>{story.theSolution.codeSnippet}</code></pre>
        </div>
      ),
    },
    {
      number: '04',
      title: 'Scene 4: Sub-Millisecond Calm & Happy DBAs',
      subtitle: 'Clean Pages, Hot Indexes & Zero-Downtime Scale',
      badge: '🏆 ARCHITECTURE VICTORY',
      badgeColor: 'border-emerald-500/40 bg-emerald-500/20 text-emerald-300',
      description: story.teachingTakeaway,
      illustration: (
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/30 via-slate-900 to-slate-950 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center shrink-0">
              <Database className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">PostgreSQL Purring Silently</div>
              <div className="text-xs text-emerald-400 font-mono">shared hit=99.8% • Zero Lock Contention</div>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold border border-emerald-500/30">
            1.4ms p99
          </span>
        </div>
      ),
    },
  ];

  const currentScene = scenes[activeSceneIndex];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-blue-500/30 shadow-2xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <Zap className="w-5 h-5 text-blue-400 fill-blue-400" />
          <div>
            <h3 className="text-base font-extrabold text-white tracking-wide">
              Interactive Comic Strip: Inside the Elephant Engine
            </h3>
            <p className="text-xs text-slate-400">
              Step through all 4 scenes or press Play for narrated story mode
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleTogglePlay}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-blue-600/25 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Story'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Reset Comic"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {scenes.map((sc, idx) => (
          <button
            key={sc.number}
            onClick={() => handleSceneSelect(idx)}
            className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
              activeSceneIndex === idx
                ? 'bg-blue-500/20 border-blue-400 shadow-md shadow-blue-500/10'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 opacity-60 hover:opacity-100'
            }`}
          >
            <div className="text-[10px] font-mono text-blue-400 font-bold">SCENE {sc.number}</div>
            <div className="text-xs font-bold text-white truncate">{sc.title.split(':')[1] || sc.title}</div>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSceneIndex}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.25 }}
          className="p-5 rounded-2xl bg-slate-950/70 border border-white/10 space-y-4"
        >
          <div>
            <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${currentScene.badgeColor}`}>
              {currentScene.badge}
            </span>
            <h4 className="text-lg font-black text-white mt-2">{currentScene.title}</h4>
            <p className="text-xs text-slate-400">{currentScene.subtitle}</p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {currentScene.description}
          </p>

          {currentScene.illustration}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between pt-2">
        <button
          onClick={() => handleSceneSelect(Math.max(0, activeSceneIndex - 1))}
          disabled={activeSceneIndex === 0}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-xs font-semibold text-white cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" /> Prev Scene
        </button>

        <span className="text-xs font-mono text-slate-400">
          Scene {activeSceneIndex + 1} of 4
        </span>

        <button
          onClick={() => handleSceneSelect(Math.min(3, activeSceneIndex + 1))}
          disabled={activeSceneIndex === 3}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-xs font-semibold text-white cursor-pointer disabled:cursor-not-allowed"
        >
          Next Scene <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

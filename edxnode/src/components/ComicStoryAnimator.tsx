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
  Shield,
  RefreshCw,
  Eye,
  Radio,
  Cpu,
  Flame,
  Lock,
  Unlock,
  Terminal,
  Activity,
  ChevronRight,
  ChevronLeft,
  Server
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

  // Dedicated interactive simulation states for custom scenes
  const [blockedTraffic, setBlockedTraffic] = useState<boolean>(false);
  const [activeRequests, setActiveRequests] = useState<number>(1000);
  const [p99Latency, setP99Latency] = useState<number>(1.2);

  // Auto-play timer
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveSceneIndex(prev => {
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
    setBlockedTraffic(false);
    setActiveRequests(1000);
    setP99Latency(1.2);
  };

  const triggerBlockSimulation = () => {
    sounds.playError();
    setBlockedTraffic(true);
    setP99Latency(8420);
    setTimeout(() => {
      setBlockedTraffic(false);
      setP99Latency(1.2);
    }, 2000);
  };

  const scenes = [
    {
      number: '01',
      title: 'Scene 1: The Architectural Trap',
      subtitle: 'The Innocuous Rookie Script',
      badge: '⚠️ THE TRAP',
      badgeColor: 'border-amber-500/40 bg-amber-500/20 text-amber-300',
      description: story.theProblemWithoutIt.description,
      illustration: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30 font-mono text-xs text-amber-200/90 overflow-x-auto">
          <pre><code>{story.theProblemWithoutIt.codeSnippet}</code></pre>
        </div>
      )
    },
    {
      number: '02',
      title: 'Scene 2: The Production Panic',
      subtitle: 'Event Loop Starvation & Out of Memory',
      badge: '🚨 PRODUCTION CHAOS',
      badgeColor: 'border-rose-500/40 bg-rose-500/20 text-rose-300',
      description: 'At 10,000 concurrent requests, synchronous blocking code or unbounded buffer allocations lock the single V8 execution thread. Kubernetes healthchecks fail and the container crashes!',
      illustration: (
        <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-950 border border-rose-500/40 text-center space-y-3">
          <div className="flex items-center justify-center gap-3">
            <Flame className="w-8 h-8 text-rose-400 animate-pulse" />
            <div className="text-left font-mono">
              <div className="text-xs text-rose-300 font-bold">Event Loop Lag: {blockedTraffic ? '8,420 ms' : '2.1 ms'}</div>
              <div className="text-[10px] text-slate-400">P99 Latency: {p99Latency} ms</div>
            </div>
          </div>
          <button
            onClick={triggerBlockSimulation}
            className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-rose-600/30 cursor-pointer"
          >
            {blockedTraffic ? 'Simulating 100% CPU Lock...' : 'Simulate Main Thread Freeze 🛑'}
          </button>
        </div>
      )
    },
    {
      number: '03',
      title: 'Scene 3: Enter The Architecture',
      subtitle: 'Libuv, Streams & Non-Blocking Primitives',
      badge: '🪄 THE BREAKTHROUGH',
      badgeColor: 'border-cyan-500/40 bg-cyan-500/20 text-cyan-300',
      description: story.theSolution.description,
      illustration: (
        <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/30 font-mono text-xs text-emerald-300 overflow-x-auto">
          <pre><code>{story.theSolution.codeSnippet}</code></pre>
        </div>
      )
    },
    {
      number: '04',
      title: 'Scene 4: Enterprise Victory',
      subtitle: '100,000 req/sec & Sub-Millisecond P99',
      badge: '🏆 HIGH-THROUGHPUT SCALE',
      badgeColor: 'border-emerald-500/40 bg-emerald-500/20 text-emerald-300',
      description: story.teachingTakeaway,
      illustration: (
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/50 via-slate-900 to-slate-950 border border-emerald-500/40 space-y-3 text-center">
          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="p-2 rounded-xl bg-slate-950 border border-emerald-500/30">
              <div className="text-xs font-bold text-white">100K+</div>
              <div className="text-[9px] text-emerald-400">Req / Sec</div>
            </div>
            <div className="p-2 rounded-xl bg-slate-950 border border-emerald-500/30">
              <div className="text-xs font-bold text-white">0.4ms</div>
              <div className="text-[9px] text-emerald-400">P99 Latency</div>
            </div>
            <div className="p-2 rounded-xl bg-slate-950 border border-emerald-500/30">
              <div className="text-xs font-bold text-white">24MB</div>
              <div className="text-[9px] text-emerald-400">Steady RAM</div>
            </div>
          </div>
          <p className="text-xs text-emerald-300 font-bold flex items-center justify-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Production Architecture Verified
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/30 shadow-2xl space-y-6">
      {/* Header with Player Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
          <h3 className="text-base font-extrabold text-white tracking-tight">
            Animated Architectural Comic Strip 🎬
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleTogglePlay}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              isPlaying
                ? 'bg-amber-600 text-white'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Auto Play'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
            title="Reset Comic"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 4 Scene Selector Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {scenes.map((sc, idx) => (
          <button
            key={idx}
            onClick={() => handleSceneSelect(idx)}
            className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
              activeSceneIndex === idx
                ? 'bg-emerald-950/80 border-emerald-400 text-white shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400/50'
                : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
            }`}
          >
            <div className="text-[10px] font-mono font-bold text-emerald-400 mb-0.5">
              SCENE {sc.number}
            </div>
            <div className="text-xs font-bold truncate">
              {sc.title.split(': ')[1] || sc.title}
            </div>
          </button>
        ))}
      </div>

      {/* Main Scene Presentation Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSceneIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 shadow-inner"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border uppercase ${scenes[activeSceneIndex].badgeColor}`}>
                {scenes[activeSceneIndex].badge}
              </span>
              <h4 className="text-lg font-black text-white mt-1.5">
                {scenes[activeSceneIndex].title}
              </h4>
              <p className="text-xs text-slate-400 font-mono">
                {scenes[activeSceneIndex].subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeSceneIndex === 0}
                onClick={() => { sounds.playClick(); setActiveSceneIndex(prev => prev - 1); }}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500">
                {activeSceneIndex + 1} / 4
              </span>
              <button
                disabled={activeSceneIndex === 3}
                onClick={() => { sounds.playClick(); setActiveSceneIndex(prev => prev + 1); }}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {scenes[activeSceneIndex].description}
          </p>

          <div className="pt-2">
            {scenes[activeSceneIndex].illustration}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

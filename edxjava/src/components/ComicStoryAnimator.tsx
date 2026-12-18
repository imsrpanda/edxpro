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

  const scenes = [
    {
      id: 0,
      title: "1. The Trap: The Fragile Anti-Pattern ⚠️",
      subtitle: "How developers accidentally write brittle, resource-heavy code",
      code: story.theProblemWithoutIt.codeSnippet,
      badge: "Warning: High Risk",
      badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/40",
      description: story.theProblemWithoutIt.description,
      telemetry: "CPU: 98% | Pauses: 12,000ms | Concurrency: Stalled",
      icon: AlertTriangle,
      color: "from-rose-950/40 via-slate-900/90 to-slate-950"
    },
    {
      id: 1,
      title: "2. The Panic: Production Crisis at 2 AM 🚨",
      subtitle: "Under peak production traffic, the anti-pattern catastrophically collapses",
      code: `// 🚨 OUTAGE INCIDENT REPORT
Status: Critical Severity 1 Outage
Impact: Threads Exhausted | Metaspace Saturated | P99 > 30,000ms
Root Cause: Unmanaged thread pools and missing memory boundaries`,
      badge: "Production Meltdown",
      badgeColor: "bg-red-500/25 text-red-300 border-red-500/50 animate-pulse",
      description: "When traffic spikes, thread pools deplete, garbage collection stop-the-world freezes lock up workers, and database connections saturate.",
      telemetry: "Error Rate: 48.2% | P99: 34,200ms | Pods: OOMKilled 137",
      icon: Flame,
      color: "from-red-950/50 via-slate-900/90 to-slate-950"
    },
    {
      id: 2,
      title: "3. The Breakthrough: Modern Java Architecture 🪄",
      subtitle: "Refactoring to certified Java 21-25 patterns and JVM runtime engines",
      code: story.theSolution.codeSnippet,
      badge: "Architectural Shift",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
      description: story.theSolution.description,
      telemetry: "Compilation: C2 HotSpot Inlined | Threads: 100,000 Virtual | Pause: <0.5ms",
      icon: Zap,
      color: "from-amber-950/40 via-slate-900/90 to-slate-950"
    },
    {
      id: 3,
      title: "4. Enterprise Victory: 100% Uptime & Sub-Millisecond P99 🏆",
      subtitle: "Bare-metal performance, predictable garbage collection, and massive concurrency",
      code: `// 🏆 SYSTEM TELEMETRY AUDIT:
Throughput: 150,000 req/sec | P99: 0.8ms
GC Pause: 0.2ms (ZGC Generational) | Native Memory: Stable
Status: 100% Healthy | Kubernetes Pods: Zero Restarts`,
      badge: "Mission Accomplished",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
      description: story.teachingTakeaway,
      telemetry: "Throughput: 150K RPS | P99: 0.8ms | SLA: 99.999% Achieved",
      icon: CheckCircle2,
      color: "from-emerald-950/40 via-slate-900/90 to-slate-950"
    }
  ];

  const currentScene = scenes[activeSceneIndex];

  return (
    <div className="rounded-3xl border border-amber-500/30 bg-slate-950/95 overflow-hidden shadow-2xl p-5 sm:p-6 space-y-5">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>Animated Story Comic</span>
              <span className="text-xs font-mono font-normal text-slate-400">
                (Scene {activeSceneIndex + 1} of 4)
              </span>
            </h3>
          </div>
          <p className="text-xs text-slate-300">
            Follow the 4-act journey from the initial code trap to enterprise production victory.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              sounds.playClick();
              setIsPlaying(!isPlaying);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-1.5 cursor-pointer shadow-md ${
              isPlaying
                ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white border border-white/10'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Auto Play</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveSceneIndex(0);
              setIsPlaying(false);
            }}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
            title="Reset Story to Scene 1"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Step Navigator Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {scenes.map((s, idx) => {
          const isActive = idx === activeSceneIndex;
          const isPassed = idx < activeSceneIndex;
          return (
            <button
              key={s.id}
              onClick={() => {
                sounds.playClick();
                setActiveSceneIndex(idx);
                setIsPlaying(false);
                if (idx === 3) {
                  sounds.playSuccess();
                  confetti({ particleCount: 20, spread: 40 });
                }
              }}
              className={`p-2.5 rounded-xl text-left transition-all border cursor-pointer relative overflow-hidden ${
                isActive
                  ? 'bg-amber-500/20 border-amber-400/80 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                  : isPassed
                  ? 'bg-slate-900/60 border-emerald-500/30 text-slate-300 hover:bg-slate-900'
                  : 'bg-slate-900/40 border-white/5 text-slate-400 hover:bg-slate-900/70'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                  Act {idx + 1}
                </span>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                )}
                {isPassed && (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                )}
              </div>
              <div className={`text-xs font-bold truncate ${isActive ? 'text-amber-200' : 'text-slate-300'}`}>
                {s.title.split(':')[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Comic Panel Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSceneIndex}
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: -10 }}
          transition={{ duration: 0.25 }}
          className={`rounded-2xl p-5 border border-white/10 bg-gradient-to-br ${currentScene.color} shadow-inner space-y-4 relative overflow-hidden`}
        >
          {/* Header of Scene */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${currentScene.badgeColor}`}>
                {currentScene.badge}
              </span>
              <span className="text-xs font-bold text-white tracking-wide">
                {currentScene.title}
              </span>
            </div>
            <span className="text-[11px] font-mono text-amber-300/80 bg-slate-950/70 px-2.5 py-1 rounded-lg border border-white/5">
              {currentScene.telemetry}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {currentScene.description}
          </p>

          {/* Code Window Box */}
          <div className="rounded-xl bg-slate-950/90 border border-white/10 p-3.5 font-mono text-xs overflow-x-auto custom-scrollbar">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5 text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-amber-400" /> Java Production Stage
              </span>
              <span>Java 21-25 LTS</span>
            </div>
            <pre className="text-amber-300/90 leading-relaxed font-mono whitespace-pre">
              {currentScene.code}
            </pre>
          </div>

          {/* Interactive Simulation Controls for Scene 1 & 2 */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-mono text-[11px]">Live Simulator:</span>
              <button
                onClick={() => {
                  sounds.playClick();
                  setBlockedTraffic(!blockedTraffic);
                  if (!blockedTraffic) {
                    setP99Latency(38.4);
                    setActiveRequests(15000);
                  } else {
                    setP99Latency(0.9);
                    setActiveRequests(2000);
                  }
                }}
                className={`px-3 py-1 rounded-lg font-mono font-bold transition-colors cursor-pointer text-xs ${
                  blockedTraffic
                    ? 'bg-rose-500/25 text-rose-300 border border-rose-500/40'
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}
              >
                {blockedTraffic ? '⚠️ Simulate Outage (Active)' : '⚡ Simulate Normal Load'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeSceneIndex === 0}
                onClick={() => {
                  sounds.playClick();
                  setActiveSceneIndex(prev => Math.max(0, prev - 1));
                  setIsPlaying(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed text-white text-xs flex items-center gap-1 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Previous Act
              </button>
              <button
                disabled={activeSceneIndex === 3}
                onClick={() => {
                  sounds.playClick();
                  const next = Math.min(3, activeSceneIndex + 1);
                  setActiveSceneIndex(next);
                  setIsPlaying(false);
                  if (next === 3) {
                    sounds.playSuccess();
                    confetti({ particleCount: 30, spread: 50 });
                  }
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-30 disabled:cursor-not-allowed text-slate-950 font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer shadow-sm"
              >
                Next Act <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

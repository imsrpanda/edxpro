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
  ChevronLeft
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

  // Dedicated interactive simulation states for React scenes
  // 1. Virtual DOM Reconciliation state
  const [vdomCount, setVdomCount] = useState<number>(1);
  const [isDiffing, setIsDiffing] = useState<boolean>(false);

  // 2. useState Batching & Closure Trap state
  const [batchMode, setBatchMode] = useState<'stale' | 'functional'>('functional');
  const [stateStock, setStateStock] = useState<number>(10);
  const [stateLog, setStateLog] = useState<string[]>(['Initial state: stock = 10']);

  // 3. useEffect Dependency Radar state
  const [depUserId, setDepUserId] = useState<number>(101);
  const [unrelatedCounter, setUnrelatedCounter] = useState<number>(0);
  const [effectRunCount, setEffectRunCount] = useState<number>(1);
  const [cleanupFired, setCleanupFired] = useState<boolean>(false);

  // 4. Context Tunnel state
  const [tunnelMode, setTunnelMode] = useState<'tunnel' | 'drilling'>('tunnel');
  const [themeValue, setThemeValue] = useState<'cyan' | 'purple' | 'emerald'>('cyan');

  // 5. Optimistic UI state
  const [optimisticLikes, setOptimisticLikes] = useState<number>(42);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncFailed, setSyncFailed] = useState<boolean>(false);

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
    setVdomCount(1);
    setStateStock(10);
    setStateLog(['Initial state: stock = 10']);
    setEffectRunCount(1);
    setOptimisticLikes(42);
    setIsSyncing(false);
    setSyncFailed(false);
  };

  // Interactive triggers
  const triggerVdomDiff = () => {
    sounds.playSuccess();
    setIsDiffing(true);
    setVdomCount(v => v + 1);
    setTimeout(() => setIsDiffing(false), 800);
  };

  const triggerTripleBatch = () => {
    sounds.playClick();
    if (batchMode === 'stale') {
      // Simulating: setCount(count + 1); setCount(count + 1); setCount(count + 1);
      // In stale closure capture, all 3 read the same captured value -> only increments once!
      const next = stateStock + 1;
      setStateStock(next);
      setStateLog(prev => [
        `❌ Stale Closure: 3x setCount(stock + 1) -> incremented only 1x! (now ${next})`,
        ...prev.slice(0, 3)
      ]);
      sounds.playError();
    } else {
      // Functional updater: setCount(p => p + 1); setCount(p => p + 1); setCount(p => p + 1);
      const next = stateStock + 3;
      setStateStock(next);
      setStateLog(prev => [
        `✅ Functional: 3x setCount(p => p + 1) queued correctly -> +3! (now ${next})`,
        ...prev.slice(0, 3)
      ]);
      sounds.playSuccess();
      confetti({ particleCount: 20, spread: 45 });
    }
  };

  const triggerDepChange = () => {
    sounds.playSuccess();
    setCleanupFired(true);
    setTimeout(() => setCleanupFired(false), 700);
    setDepUserId(id => id + 1);
    setEffectRunCount(c => c + 1);
  };

  const triggerUnrelatedState = () => {
    sounds.playClick();
    setUnrelatedCounter(c => c + 1);
    // Dependency did not change -> Effect does NOT run!
  };

  const triggerOptimisticLike = (simulateError: boolean = false) => {
    if (isSyncing) return;
    sounds.playSuccess();
    const prevLikes = optimisticLikes;
    setOptimisticLikes(prev => prev + 1);
    setIsSyncing(true);
    setSyncFailed(false);

    setTimeout(() => {
      if (simulateError) {
        sounds.playError();
        setOptimisticLikes(prevLikes); // Rollback
        setSyncFailed(true);
      } else {
        sounds.playSuccess();
      }
      setIsSyncing(false);
    }, 1200);
  };

  // Scene metadata
  const scenes = [
    {
      title: 'Scene 1: The JavaScript Anti-Pattern Trap',
      subtitle: 'The painful desynchronization or race condition before this React pattern',
      badge: '⚠️ Chaos & Desync',
      color: 'from-rose-500/20 to-red-500/10',
      border: 'border-rose-500/40',
      tag: 'The Problem'
    },
    {
      title: 'Scene 2: The React Mathematical Paradigm',
      subtitle: 'How UI = f(state) and declarative primitives eliminate imperative bugs',
      badge: '💡 The Primitive',
      color: 'from-cyan-500/20 to-blue-500/10',
      border: 'border-cyan-500/40',
      tag: 'The Solution'
    },
    {
      title: 'Scene 3: Under The Hood Engine',
      subtitle: 'Virtual DOM diffing, Fiber work loop, closure capture, or dependency radars',
      badge: '⚙️ Fiber & VDOM',
      color: 'from-indigo-500/20 to-purple-500/10',
      border: 'border-indigo-500/40',
      tag: 'Engine Mechanics'
    },
    {
      title: 'Scene 4: Production-Ready Result',
      subtitle: 'Deterministic 60fps rendering, zero memory leaks, and crystal-clear architecture',
      badge: '🏆 Production Ship',
      color: 'from-emerald-500/20 to-teal-500/10',
      border: 'border-emerald-500/40',
      tag: 'Ship to Prod'
    }
  ];

  const currentScene = scenes[activeSceneIndex];

  return (
    <div className="rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl overflow-hidden relative">
      {/* Top Theater Header & Controls */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-b border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/30">
            <Radio className="w-5 h-5 animate-pulse text-slate-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-cyan-400">
                Interactive Animated Comic Theater
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">
                React Engine Live
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              {story.title}
            </h3>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleTogglePlay}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md ${
              isPlaying 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-slate-950" /> Auto-Play Story
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            title="Reset Animation"
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scene Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 bg-slate-900/60 border-b border-slate-800 text-xs">
        {scenes.map((scene, idx) => {
          const isActive = activeSceneIndex === idx;
          return (
            <button
              key={idx}
              onClick={() => handleSceneSelect(idx)}
              className={`p-3 text-left transition-all border-b-2 sm:border-b-0 sm:border-r border-slate-800/80 relative flex flex-col gap-0.5 ${
                isActive 
                  ? 'bg-slate-900/90 text-white border-cyan-400 sm:border-cyan-400' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  Part 0{idx + 1}
                </span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                )}
              </div>
              <span className="font-bold text-xs truncate">
                {scene.tag}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Animated Stage Area */}
      <div className="p-5 sm:p-8 space-y-6">
        {/* Scene Banner Summary */}
        <div className={`p-4 rounded-2xl bg-gradient-to-r ${currentScene.color} border ${currentScene.border} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg`}>
          <div>
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-950/60 text-slate-300 border border-slate-800 inline-block mb-1">
              {currentScene.badge}
            </span>
            <h4 className="text-base sm:text-lg font-black text-white">
              {currentScene.title}
            </h4>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed mt-0.5">
              {currentScene.subtitle}
            </p>
          </div>
          
          <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
            <button
              disabled={activeSceneIndex === 0}
              onClick={() => handleSceneSelect(Math.max(0, activeSceneIndex - 1))}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-400 px-1">
              {activeSceneIndex + 1} / 4
            </span>
            <button
              disabled={activeSceneIndex === 3}
              onClick={() => handleSceneSelect(Math.min(3, activeSceneIndex + 1))}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* DYNAMIC ANIMATED SCENE RENDERER */}
        <div className="min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${topicId}-scene-${activeSceneIndex}`}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {/* Specialized Interactive Scene for Virtual DOM & Declarative Paradigm */}
              {(topicId.includes('declarative') || topicId.includes('reconciliation') || topicId.includes('jsx')) ? (
                <ReactVdomReconciliationScene 
                  sceneIndex={activeSceneIndex}
                  count={vdomCount}
                  isDiffing={isDiffing}
                  onTriggerDiff={triggerVdomDiff}
                />
              ) : (topicId.includes('usestate') || topicId.includes('batching') || topicId.includes('lifting-state')) ? (
                <UseStateBatchingClosureScene 
                  sceneIndex={activeSceneIndex}
                  batchMode={batchMode}
                  stock={stateStock}
                  log={stateLog}
                  onToggleMode={(m) => {
                    sounds.playClick();
                    setBatchMode(m);
                  }}
                  onTriggerTripleBatch={triggerTripleBatch}
                />
              ) : (topicId.includes('useeffect') || topicId.includes('cleanup') || topicId.includes('lifecycle')) ? (
                <UseEffectDependencyRadarScene 
                  sceneIndex={activeSceneIndex}
                  userId={depUserId}
                  unrelated={unrelatedCounter}
                  runCount={effectRunCount}
                  cleanupFired={cleanupFired}
                  onTriggerDepChange={triggerDepChange}
                  onTriggerUnrelated={triggerUnrelatedState}
                />
              ) : (topicId.includes('context') || topicId.includes('composition')) ? (
                <ContextTunnelScene 
                  sceneIndex={activeSceneIndex}
                  mode={tunnelMode}
                  theme={themeValue}
                  onToggleMode={(m) => {
                    sounds.playClick();
                    setTunnelMode(m);
                  }}
                  onSelectTheme={(t) => {
                    sounds.playSuccess();
                    setThemeValue(t);
                  }}
                />
              ) : (topicId.includes('action') || topicId.includes('transition') || topicId.includes('optimistic')) ? (
                <OptimisticActionScene 
                  sceneIndex={activeSceneIndex}
                  likes={optimisticLikes}
                  isSyncing={isSyncing}
                  syncFailed={syncFailed}
                  onLike={() => triggerOptimisticLike(false)}
                  onLikeWithError={() => triggerOptimisticLike(true)}
                />
              ) : (
                /* Universal High-Tech Visual Storyboard for All React Topics */
                <UniversalReactComicStoryScene 
                  story={story}
                  sceneIndex={activeSceneIndex}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 1: REACT VIRTUAL DOM & FIBER RECONCILIATION STAGE
   ========================================================================= */
interface VdomSceneProps {
  sceneIndex: number;
  count: number;
  isDiffing: boolean;
  onTriggerDiff: () => void;
}

const ReactVdomReconciliationScene: React.FC<VdomSceneProps> = ({
  sceneIndex,
  count,
  isDiffing,
  onTriggerDiff
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5 justify-center sm:justify-start">
            <Cpu className="w-3.5 h-3.5" />
            React Fiber Reconciliation Engine (UI = f(State))
          </div>
          <p className="text-xs text-slate-300">
            {sceneIndex === 0 && '❌ Imperative DOM: Manual getElementById queries that desync when multiple events fire.'}
            {sceneIndex === 1 && '💡 Declarative JSX: You declare the destination UI; React guarantees the browser DOM matches.'}
            {sceneIndex === 2 && '⚙️ Fiber WorkLoop: Diffs previous VDOM tree against next VDOM tree in memory.'}
            {sceneIndex === 3 && '🏆 Surgical Commit: Only the dirty text node is patched into the browser DOM in <1ms.'}
          </p>
        </div>

        <button
          onClick={onTriggerDiff}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 active:scale-95 transition-all shrink-0"
        >
          <Zap className="w-3.5 h-3.5 fill-slate-950" /> Mutate State: setCount({count + 1})
        </button>
      </div>

      {/* Side-by-Side VDOM vs Real DOM Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Previous VDOM vs Next VDOM */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-cyan-400 font-bold">1. Virtual DOM Memory Diffing</span>
            <span className="text-slate-500">Pure JS Tree</span>
          </div>

          <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 font-mono text-xs space-y-1.5">
            <div className="text-slate-500">&lt;FlightGate&gt;</div>
            <div className="pl-4 text-slate-400">&lt;Header title="Airport" /&gt; (Unchanged)</div>
            <motion.div 
              animate={{ 
                backgroundColor: isDiffing ? 'rgba(6,182,212,0.2)' : 'transparent',
                borderColor: isDiffing ? '#06b6d4' : 'transparent'
              }}
              className="pl-4 py-1 rounded border text-cyan-300 font-bold transition-colors"
            >
              &lt;Counter value=&#123;{count}&#125; /&gt; {isDiffing && '← DIRTY NODE DETECTED!'}
            </motion.div>
            <div className="pl-4 text-slate-400">&lt;Footer /&gt; (Unchanged)</div>
            <div className="text-slate-500">&lt;/FlightGate&gt;</div>
          </div>
          <p className="text-[10px] text-slate-400">
            React keeps two lightweight JS element trees in memory and calculates minimal mutations with heuristic O(n) diffing.
          </p>
        </div>

        {/* Real Browser DOM Commit */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono mb-2">
              <span className="text-emerald-400 font-bold">2. Real Browser DOM Commit</span>
              <span className="text-slate-500">Minimal Repaint</span>
            </div>

            <motion.div 
              animate={{ 
                scale: isDiffing ? [1, 1.03, 1] : 1,
                borderColor: isDiffing ? '#10b981' : '#334155'
              }}
              className="p-5 rounded-xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-950 border-2 border-slate-700 text-center space-y-2 shadow-lg"
            >
              <div className="text-xs uppercase font-mono font-bold text-emerald-400">
                Live DOM Text Node
              </div>
              <div className="text-2xl font-black text-white font-mono">
                Passengers Boarded: {count}
              </div>
              <p className="text-[10px] text-slate-400">
                Only this exact text node was modified in the browser DOM. The other 40 elements were untouched!
              </p>
            </motion.div>
          </div>

          <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 pt-2 border-t border-slate-900">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Zero DOM layout reflow outside this node ✓
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 2: USESTATE BATCHING & CLOSURE TRAP
   ========================================================================= */
interface UseStateSceneProps {
  sceneIndex: number;
  batchMode: 'stale' | 'functional';
  stock: number;
  log: string[];
  onToggleMode: (m: 'stale' | 'functional') => void;
  onTriggerTripleBatch: () => void;
}

const UseStateBatchingClosureScene: React.FC<UseStateSceneProps> = ({
  sceneIndex,
  batchMode,
  stock,
  log,
  onToggleMode,
  onTriggerTripleBatch
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Mode Selector */}
        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-950 border border-slate-800">
          <button
            onClick={() => onToggleMode('stale')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              batchMode === 'stale'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ❌ Direct Value (Closure Trap)
          </button>
          <button
            onClick={() => onToggleMode('functional')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              batchMode === 'functional'
                ? 'bg-cyan-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ✅ Functional Updater (prev =&gt; prev + 1)
          </button>
        </div>

        <button
          onClick={onTriggerTripleBatch}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-2 active:scale-95 transition-all"
        >
          <Zap className="w-3.5 h-3.5 fill-slate-950" /> Call setCount() 3 Times Rapidly ⚡
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Code Comparison */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[11px] font-mono text-cyan-400 font-bold">
            {batchMode === 'stale' ? '❌ Stale Closure Code:' : '✅ Functional Updater Code:'}
          </div>
          <div className="p-3 rounded-lg bg-slate-900 font-mono text-xs leading-relaxed text-slate-300">
            {batchMode === 'stale' ? (
              <>
                setStock(stock + 1);<br/>
                setStock(stock + 1);<br/>
                setStock(stock + 1);<br/>
                <span className="text-rose-400 text-[10px] block mt-1">
                  // All 3 lines capture the same snapshot stock = {stock}! Only increments +1!
                </span>
              </>
            ) : (
              <>
                setStock(prev =&gt; prev + 1);<br/>
                setStock(prev =&gt; prev + 1);<br/>
                setStock(prev =&gt; prev + 1);<br/>
                <span className="text-emerald-400 text-[10px] block mt-1">
                  // React executes updater queue sequentially. Correctly increments +3!
                </span>
              </>
            )}
          </div>
        </div>

        {/* Live Biryani Shop LED Display */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 flex flex-col justify-between">
          <div>
            <div className="text-[11px] font-mono text-slate-400">LED Digital Sign Board</div>
            <div className="text-3xl font-black text-amber-400 font-mono my-1">
              🍛 Stock: {stock} Plates
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Batch Log</span>
            <div className="p-2 rounded bg-slate-900 text-[11px] font-mono text-slate-300 truncate">
              {log[0]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 3: USEEFFECT DEPENDENCY RADAR
   ========================================================================= */
interface UseEffectSceneProps {
  sceneIndex: number;
  userId: number;
  unrelated: number;
  runCount: number;
  cleanupFired: boolean;
  onTriggerDepChange: () => void;
  onTriggerUnrelated: () => void;
}

const UseEffectDependencyRadarScene: React.FC<UseEffectSceneProps> = ({
  sceneIndex,
  userId,
  unrelated,
  runCount,
  cleanupFired,
  onTriggerDepChange,
  onTriggerUnrelated
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
            Object.is() Dependency Radar
          </span>
          <p className="text-xs text-slate-300">
            React compares every value in the dependency array with <code className="text-cyan-400">Object.is()</code>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onTriggerDepChange}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20"
          >
            Change Dependency: setUserId({userId + 1})
          </button>
          <button
            onClick={onTriggerUnrelated}
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-mono"
          >
            Change Unrelated State ({unrelated})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        {/* Dependency Array Slot */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[10px] font-mono text-slate-500">DEPENDENCY ARRAY</div>
          <div className="font-mono text-sm font-bold text-cyan-300 bg-slate-900 py-1 rounded">
            useEffect(..., [userId: {userId}])
          </div>
          <p className="text-[10px] text-slate-400">
            Object.is(prevUserId, nextUserId) checks for reference equality.
          </p>
        </div>

        {/* Cleanup Broom */}
        <div className={`p-4 rounded-xl border space-y-2 transition-all ${
          cleanupFired 
            ? 'bg-amber-950/40 border-amber-500 text-amber-200 animate-pulse' 
            : 'bg-slate-950 border-slate-800 text-slate-500'
        }`}>
          <div className="text-[10px] font-mono font-bold uppercase">CLEANUP FUNCTION</div>
          <div className="font-bold text-xs">
            {cleanupFired ? '🧹 return () => unsub() FIRED!' : 'Idle (Waiting for change)'}
          </div>
          <p className="text-[10px]">
            {cleanupFired ? 'Old subscription cancelled before new effect runs!' : 'Prevents memory leaks on re-renders.'}
          </p>
        </div>

        {/* Effect Execution */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[10px] font-mono text-slate-500">EFFECT EXECUTIONS</div>
          <div className="font-mono text-xl font-bold text-emerald-400">
            {runCount} Runs
          </div>
          <p className="text-[10px] text-slate-400">
            Unrelated state clicks skipped execution with 0 wasted network calls!
          </p>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 4: CONTEXT API VS PROP DRILLING TUNNEL
   ========================================================================= */
interface ContextSceneProps {
  sceneIndex: number;
  mode: 'tunnel' | 'drilling';
  theme: 'cyan' | 'purple' | 'emerald';
  onToggleMode: (m: 'tunnel' | 'drilling') => void;
  onSelectTheme: (t: 'cyan' | 'purple' | 'emerald') => void;
}

const ContextTunnelScene: React.FC<ContextSceneProps> = ({
  sceneIndex,
  mode,
  theme,
  onToggleMode,
  onSelectTheme
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
            Context API Quantum Tunnel
          </span>
          <p className="text-xs text-slate-300">
            Skip prop-drilling through 10 intermediate components using <code className="text-cyan-400">useContext()</code>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleMode(mode === 'tunnel' ? 'drilling' : 'tunnel')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              mode === 'tunnel' 
                ? 'bg-cyan-500 text-slate-950 shadow-md' 
                : 'bg-rose-600 text-white'
            }`}
          >
            {mode === 'tunnel' ? '✅ Context Tunnel Active' : '❌ Prop Drilling Nightmare'}
          </button>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-center text-xs font-mono items-center">
          <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/40 text-cyan-300">
            &lt;AppProvider theme="{theme}"&gt;
          </div>

          <div className={`p-3 rounded-lg border transition-all ${
            mode === 'drilling' 
              ? 'bg-rose-950/40 border-rose-500 text-rose-300 animate-pulse' 
              : 'bg-slate-900/40 border-slate-800 text-slate-600 line-through'
          }`}>
            &lt;Layout theme={mode === 'drilling' ? '...' : 'none'}&gt;
          </div>

          <div className={`p-3 rounded-lg border transition-all ${
            mode === 'drilling' 
              ? 'bg-rose-950/40 border-rose-500 text-rose-300 animate-pulse' 
              : 'bg-slate-900/40 border-slate-800 text-slate-600 line-through'
          }`}>
            &lt;Sidebar theme={mode === 'drilling' ? '...' : 'none'}&gt;
          </div>

          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 font-bold">
            &lt;AvatarBadge /&gt; (useContext)
          </div>
        </div>

        <p className="text-[11px] text-slate-400 text-center font-mono">
          {mode === 'tunnel' 
            ? '⚡ Context bypasses intermediate components completely. Only AvatarBadge re-renders when theme updates!' 
            : '🤦‍♂️ Without Context, you had to pass theme as props through Layout and Sidebar even though they never use it.'}
        </p>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 5: REACT 19 OPTIMISTIC ACTIONS
   ========================================================================= */
interface OptimisticSceneProps {
  sceneIndex: number;
  likes: number;
  isSyncing: boolean;
  syncFailed: boolean;
  onLike: () => void;
  onLikeWithError: () => void;
}

const OptimisticActionScene: React.FC<OptimisticSceneProps> = ({
  sceneIndex,
  likes,
  isSyncing,
  syncFailed,
  onLike,
  onLikeWithError
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
            React 19 useOptimistic &amp; Server Actions
          </span>
          <p className="text-xs text-slate-300">
            UI updates immediately in 0ms, rolling back automatically if the server request fails.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onLike}
            disabled={isSyncing}
            className="px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/20 disabled:opacity-50"
          >
            Like Post (Optimistic 0ms) ❤️
          </button>
          <button
            onClick={onLikeWithError}
            disabled={isSyncing}
            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono disabled:opacity-50"
          >
            Simulate Server 500 Rollback 💥
          </button>
        </div>
      </div>

      <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-4">
        <div className="text-4xl font-mono font-black text-white">
          {likes} Likes
        </div>

        {isSyncing && (
          <div className="text-xs font-mono text-cyan-400 animate-pulse flex items-center justify-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Background Syncing with Server... (UI is already updated!)
          </div>
        )}

        {syncFailed && (
          <div className="text-xs font-mono text-rose-400 flex items-center justify-center gap-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            Server Error 500! React useOptimistic automatically rolled back to {likes}!
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 6: UNIVERSAL COMIC STORYBOARD FOR ALL OTHER REACT TOPICS
   ========================================================================= */
interface UniversalReactSceneProps {
  story: VisualStory;
  sceneIndex: number;
}

const UniversalReactComicStoryScene: React.FC<UniversalReactSceneProps> = ({
  story,
  sceneIndex
}) => {
  const steps = story.visualSteps;
  const currentStep = steps[sceneIndex] || steps[0];

  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      {/* Visual Pipeline Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {steps.map((step, idx) => {
          const isCurrent = sceneIndex === idx;
          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border transition-all text-center ${
                isCurrent 
                  ? 'bg-cyan-950/50 border-cyan-400 text-white ring-2 ring-cyan-500/30' 
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
              }`}
            >
              <div className="text-[10px] font-mono font-bold mb-1">
                STEP 0{idx + 1}
              </div>
              <div className="font-bold text-xs truncate">
                {step.label}
              </div>
              <div className="text-[10px] text-slate-400 truncate font-mono mt-0.5">
                {step.sublabel}
              </div>
            </div>
          );
        })}
      </div>

      {/* Comic Dialogue / Architecture Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        {/* Left: Animated Architecture Diagram */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 relative overflow-hidden space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-cyan-400 font-bold">React Runtime Phase {sceneIndex + 1}</span>
            <span className="text-slate-500">Virtual DOM &amp; Fiber</span>
          </div>

          <div className="py-6 flex flex-col items-center justify-center text-center space-y-3">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-6xl select-none filter drop-shadow-[0_8px_16px_rgba(6,182,212,0.3)]"
            >
              {sceneIndex === 0 ? '⚠️' : sceneIndex === 1 ? '💡' : sceneIndex === 2 ? '⚙️' : '🚀'}
            </motion.div>

            <h5 className="text-sm font-bold text-white">
              {currentStep.label}
            </h5>
            <div className="text-xs font-mono text-cyan-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
              {currentStep.sublabel}
            </div>
          </div>
        </div>

        {/* Right: Comic Dialogue Narrative */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Senior Architect's Narrative
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {sceneIndex === 0 && story.theProblemWithoutIt.description}
            {sceneIndex === 1 && story.theSolution.description}
            {sceneIndex === 2 && `Under the hood, React Fiber schedules and reconciles "${currentStep.label}" ensuring deterministic state and 60fps responsiveness.`}
            {sceneIndex === 3 && story.teachingTakeaway}
          </p>

          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>Deterministic Sync</span>
            <span className="text-emerald-400 font-bold">UI = f(State) ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
};

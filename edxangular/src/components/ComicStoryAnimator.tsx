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

  // Dedicated interactive simulation states for custom scenes
  // 1. Signals state
  const [signalValue, setSignalValue] = useState<number>(5);
  const [isZoneChecked, setIsZoneChecked] = useState<boolean>(false);
  const [signalPulse, setSignalPulse] = useState<boolean>(false);

  // 2. RxJS Flattening state
  const [flatteningOp, setFlatteningOp] = useState<'switchMap' | 'exhaustMap' | 'concatMap'>('exhaustMap');
  const [requestsInFlight, setRequestsInFlight] = useState<{ id: number; status: 'pending' | 'success' | 'cancelled'; text: string }[]>([]);
  const [exhaustShieldActive, setExhaustShieldActive] = useState<boolean>(false);

  // 3. Standalone vs NgModule state
  const [standaloneLoaded, setStandaloneLoaded] = useState<boolean>(false);
  const [treeShakeActive, setTreeShakeActive] = useState<boolean>(false);

  // 4. Token Refresh state
  const [tokenStatus, setTokenStatus] = useState<'valid' | 'expired' | 'refreshing'>('expired');
  const [tokenQueue, setTokenQueue] = useState<string[]>(['GET /api/user', 'GET /api/orders']);

  // 5. Content Projection state
  const [projectedSlot, setProjectedSlot] = useState<'header' | 'body' | 'footer'>('body');

  // 6. Control Flow state
  const [controlFlowState, setControlFlowState] = useState<'success' | 'loading' | 'empty'>('success');
  const [deferHydrated, setDeferHydrated] = useState<boolean>(false);
  const [conveyorItems, setConveyorItems] = useState<{ id: string; name: string }[]>([
    { id: 'item-101', name: 'Angular 19 Signals' },
    { id: 'item-102', name: 'Zoneless Change Detection' },
    { id: 'item-103', name: 'Modern Control Flow' }
  ]);

  // 7. Hierarchical DI state
  const [diLookupTarget, setDiLookupTarget] = useState<'root' | 'component'>('component');
  const [diResolvedLayer, setDiResolvedLayer] = useState<string | null>(null);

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
    setSignalValue(5);
    setRequestsInFlight([]);
    setStandaloneLoaded(false);
    setTokenStatus('expired');
  };

  // Interactive trigger for Signals
  const triggerSignalPulse = () => {
    sounds.playSuccess();
    setSignalPulse(true);
    setSignalValue(v => v + 1);
    setTimeout(() => setSignalPulse(false), 900);
  };

  // Interactive trigger for RxJS
  const triggerRxRequest = () => {
    sounds.playClick();
    const newId = Date.now();

    if (flatteningOp === 'exhaustMap') {
      if (requestsInFlight.some(r => r.status === 'pending')) {
        sounds.playError();
        setExhaustShieldActive(true);
        setTimeout(() => setExhaustShieldActive(false), 800);
        return;
      }
      setRequestsInFlight(prev => [...prev.slice(-3), { id: newId, status: 'pending', text: 'Credit Charge $500' }]);
      setTimeout(() => {
        sounds.playSuccess();
        setRequestsInFlight(prev => prev.map(r => r.id === newId ? { ...r, status: 'success' } : r));
      }, 1500);
    } else if (flatteningOp === 'switchMap') {
      // Cancel previous pending requests
      setRequestsInFlight(prev => [
        ...prev.map(r => r.status === 'pending' ? { ...r, status: 'cancelled' as const } : r).slice(-2),
        { id: newId, status: 'pending', text: `Query "Ang-${newId % 100}"` }
      ]);
      setTimeout(() => {
        setRequestsInFlight(prev => prev.map(r => r.id === newId ? { ...r, status: 'success' } : r));
        sounds.playSuccess();
      }, 1200);
    } else {
      // concatMap queue
      setRequestsInFlight(prev => [...prev.slice(-3), { id: newId, status: 'pending', text: `Upload #${prev.length + 1}` }]);
      setTimeout(() => {
        sounds.playSuccess();
        setRequestsInFlight(prev => {
          const firstPending = prev.find(r => r.status === 'pending');
          if (firstPending) {
            return prev.map(r => r.id === firstPending.id ? { ...r, status: 'success' } : r);
          }
          return prev;
        });
      }, 1600);
    }
  };

  // Scene metadata
  const scenes = [
    {
      title: 'Scene 1: The Architectural Trap',
      subtitle: 'The painful bug or performance cost before this pattern existed',
      badge: '⚠️ Chaos & Friction',
      color: 'from-rose-500/20 to-red-500/10',
      border: 'border-rose-500/40',
      tag: 'The Problem'
    },
    {
      title: 'Scene 2: The Modern Breakthrough',
      subtitle: 'How Angular introduces clean, declarative primitives to solve this',
      badge: '💡 The Solution',
      color: 'from-purple-500/20 to-indigo-500/10',
      border: 'border-purple-500/40',
      tag: 'The Primitive'
    },
    {
      title: 'Scene 3: Under The Hood Mechanics',
      subtitle: 'How the Angular engine, compiler, and reactive graph execute this',
      badge: '⚙️ Internal Engine',
      color: 'from-cyan-500/20 to-blue-500/10',
      border: 'border-cyan-500/40',
      tag: 'Reactive Flow'
    },
    {
      title: 'Scene 4: Production-Ready Result',
      subtitle: 'Zero memory leaks, surgical DOM updates, and peak developer velocity',
      badge: '🏆 Golden Standard',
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
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-600 flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
            <Radio className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-wider text-rose-400">
                Interactive Animated Comic Theater
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-mono border border-rose-500/30">
                Live Simulation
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
                : 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Auto-Play Story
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
                  ? 'bg-slate-900/90 text-white border-rose-500 sm:border-rose-500' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  Part 0{idx + 1}
                </span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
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
              {/* Specialized Interactive Scene for Signals */}
              {(topicId.includes('signals') || topicId.includes('zoneless')) ? (
                <SignalsGlitchFreeScene 
                  sceneIndex={activeSceneIndex}
                  signalValue={signalValue}
                  signalPulse={signalPulse}
                  onTriggerPulse={triggerSignalPulse}
                />
              ) : topicId.includes('rxjs') ? (
                <RxjsFlatteningScene 
                  sceneIndex={activeSceneIndex}
                  flatteningOp={flatteningOp}
                  requests={requestsInFlight}
                  exhaustShield={exhaustShieldActive}
                  onSelectOp={setFlatteningOp}
                  onTriggerRequest={triggerRxRequest}
                />
              ) : topicId.includes('standalone') ? (
                <StandaloneVsNgModuleScene 
                  sceneIndex={activeSceneIndex}
                  standaloneLoaded={standaloneLoaded}
                  onToggleLoad={() => {
                    sounds.playSuccess();
                    setStandaloneLoaded(!standaloneLoaded);
                  }}
                />
              ) : topicId.includes('content-projection') || topicId.includes('pipe') ? (
                <ContentProjectionPipesLetScene 
                  sceneIndex={activeSceneIndex}
                  slot={projectedSlot}
                  onSelectSlot={(s) => {
                    sounds.playClick();
                    setProjectedSlot(s);
                  }}
                />
              ) : topicId.includes('token') || topicId.includes('interceptor') ? (
                <TokenRefreshSecurityScene 
                  sceneIndex={activeSceneIndex}
                  status={tokenStatus}
                  queue={tokenQueue}
                  onRefresh={() => {
                    sounds.playSuccess();
                    setTokenStatus('valid');
                  }}
                />
              ) : topicId.includes('control-flow') || topicId.includes('defer') ? (
                <ModernControlFlowScene 
                  sceneIndex={activeSceneIndex}
                  branchState={controlFlowState}
                  deferHydrated={deferHydrated}
                  items={conveyorItems}
                  onToggleBranch={(b) => {
                    sounds.playClick();
                    setControlFlowState(b);
                  }}
                  onToggleDefer={() => {
                    sounds.playSuccess();
                    setDeferHydrated(!deferHydrated);
                  }}
                  onShuffleItems={() => {
                    sounds.playSwitch();
                    setConveyorItems(prev => [...prev].reverse());
                  }}
                />
              ) : topicId.includes('hierarchical') || topicId.includes('di') ? (
                <HierarchicalDiScene 
                  sceneIndex={activeSceneIndex}
                  lookupTarget={diLookupTarget}
                  resolvedLayer={diResolvedLayer}
                  onTestLookup={(t) => {
                    sounds.playSuccess();
                    setDiLookupTarget(t);
                    setDiResolvedLayer(t === 'component' ? 'Component Level (Scoped)' : 'Root Level (Singleton)');
                  }}
                />
              ) : (
                /* Universal High-Tech Visual Storyboard for All Topics */
                <UniversalComicStoryScene 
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
   SCENE 1: SIGNALS GLITCH-FREE REACTIVE CIRCUIT & ZONELESS STAGE
   ========================================================================= */
interface SignalsSceneProps {
  sceneIndex: number;
  signalValue: number;
  signalPulse: boolean;
  onTriggerPulse: () => void;
}

const SignalsGlitchFreeScene: React.FC<SignalsSceneProps> = ({
  sceneIndex,
  signalValue,
  signalPulse,
  onTriggerPulse
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <div className="text-xs font-mono font-bold text-rose-400 flex items-center gap-1.5 justify-center sm:justify-start">
            <Zap className="w-3.5 h-3.5" />
            Fine-Grained Reactive Graph Architecture
          </div>
          <p className="text-xs text-slate-300">
            {sceneIndex === 0 && '❌ Legacy Zone.js: Every click triggers a full tree traversal across 50 components.'}
            {sceneIndex === 1 && '💡 Angular Signals: Graph-based push-pull reactivity with synchronous memoization.'}
            {sceneIndex === 2 && '⚙️ Under the Hood: Topological sorting guarantees ZERO glitch recomputations.'}
            {sceneIndex === 3 && '🏆 Production Ship: Laser-targeted DOM text node updates with 0ms idle lag.'}
          </p>
        </div>

        <button
          onClick={onTriggerPulse}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 flex items-center gap-2 active:scale-95 transition-all shrink-0"
        >
          <Zap className="w-3.5 h-3.5" /> Pulse signal.set({signalValue + 1})
        </button>
      </div>

      {/* Visual Animated Circuit DAG */}
      <div className="relative p-6 rounded-xl bg-slate-950 border border-slate-800/90 overflow-hidden">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f43f5e_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 items-center text-center">
          {/* Node 1: Producer Signal */}
          <motion.div 
            animate={{ 
              scale: signalPulse ? [1, 1.08, 1] : 1,
              borderColor: signalPulse ? '#f43f5e' : '#334155'
            }}
            transition={{ duration: 0.4 }}
            className="p-4 rounded-xl bg-slate-900 border-2 border-slate-700 space-y-2 shadow-lg"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-mono font-bold">
              PRODUCER
            </div>
            <div className="font-mono text-sm font-bold text-white">
              count = signal({signalValue})
            </div>
            <p className="text-[11px] text-slate-400">
              Writable state atom. When modified, marks downstream consumers dirty.
            </p>
          </motion.div>

          {/* Connection Wire 1 -> 2 */}
          <div className="hidden md:flex flex-col items-center justify-center relative">
            <div className="w-full h-0.5 bg-slate-800 relative overflow-hidden">
              <motion.div 
                animate={{ 
                  x: signalPulse ? ['-100%', '100%'] : '0%' 
                }}
                transition={{ duration: 0.6, repeat: signalPulse ? 1 : 0 }}
                className="w-1/2 h-full bg-gradient-to-r from-transparent via-rose-400 to-transparent"
              />
            </div>
            <span className="text-[10px] font-mono text-rose-400/80 mt-1">
              Reactive Wire ➔
            </span>
          </div>

          {/* Node 2: Computed Signal */}
          <motion.div 
            animate={{ 
              scale: signalPulse ? [1, 1.08, 1] : 1,
              borderColor: signalPulse ? '#a855f7' : '#334155'
            }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="p-4 rounded-xl bg-slate-900 border-2 border-slate-700 space-y-2 shadow-lg"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold">
              COMPUTED (MEMOIZED)
            </div>
            <div className="font-mono text-sm font-bold text-white">
              double = computed({signalValue * 2})
            </div>
            <p className="text-[11px] text-slate-400">
              Derived formula. Only evaluates lazily when read. Zero glitch cycles.
            </p>
          </motion.div>

          {/* Node 3: Consumer DOM Effect */}
          <motion.div 
            animate={{ 
              scale: signalPulse ? [1, 1.08, 1] : 1,
              borderColor: signalPulse ? '#10b981' : '#334155'
            }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="md:col-span-3 p-4 rounded-xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-emerald-950/40 border-2 border-emerald-500/40 space-y-2 text-center shadow-lg"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">
              SURGICAL DOM TEXT NODE TARGET
            </div>
            <div className="font-mono text-base font-bold text-emerald-300">
              DOM Output: &lt;h1&gt;Count: {signalValue} | Double: {signalValue * 2}&lt;/h1&gt;
            </div>
            <p className="text-xs text-slate-400">
              Zoneless microtask notification: Angular paints this exact text node without running change detection on the rest of the application tree!
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 2: RXJS FLATTENING (switchMap vs exhaustMap vs concatMap)
   ========================================================================= */
interface RxjsSceneProps {
  sceneIndex: number;
  flatteningOp: 'switchMap' | 'exhaustMap' | 'concatMap';
  requests: { id: number; status: 'pending' | 'success' | 'cancelled'; text: string }[];
  exhaustShield: boolean;
  onSelectOp: (op: 'switchMap' | 'exhaustMap' | 'concatMap') => void;
  onTriggerRequest: () => void;
}

const RxjsFlatteningScene: React.FC<RxjsSceneProps> = ({
  sceneIndex,
  flatteningOp,
  requests,
  exhaustShield,
  onSelectOp,
  onTriggerRequest
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Operator Switcher */}
        <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-950 border border-slate-800">
          {(['exhaustMap', 'switchMap', 'concatMap'] as const).map(op => (
            <button
              key={op}
              onClick={() => {
                sounds.playClick();
                onSelectOp(op);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                flatteningOp === op
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {op}
            </button>
          ))}
        </div>

        <button
          onClick={onTriggerRequest}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 flex items-center gap-2 active:scale-95 transition-all"
        >
          <Zap className="w-3.5 h-3.5" /> Rapid Click / Send Request ⚡
        </button>
      </div>

      {/* Operator Explainer Ribbon */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-300 flex items-center gap-3">
        <span className="text-xl">
          {flatteningOp === 'exhaustMap' ? '🛡️' : flatteningOp === 'switchMap' ? '🔍' : '📦'}
        </span>
        <div>
          <strong className="text-white block font-mono">
            {flatteningOp === 'exhaustMap' && 'exhaustMap Strategy (e.g. Credit Card Payment):'}
            {flatteningOp === 'switchMap' && 'switchMap Strategy (e.g. Search Autocomplete):'}
            {flatteningOp === 'concatMap' && 'concatMap Strategy (e.g. Sequential File Uploads):'}
          </strong>
          <p className="text-slate-400 text-[11px]">
            {flatteningOp === 'exhaustMap' && 'Ignores all subsequent user clicks until the active request finishes. Prevents duplicate transactions.'}
            {flatteningOp === 'switchMap' && 'Cancels in-flight requests immediately when a new value arrives. Prevents race conditions and stale search results.'}
            {flatteningOp === 'concatMap' && 'Queues all requests in order and executes them strictly one-by-one. Guarantees serialization.'}
          </p>
        </div>
      </div>

      {/* Animated Stream Track */}
      <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>Incoming Stream</span>
          <span className="text-rose-400 font-bold">Flattened Output Stream</span>
        </div>

        <div className="relative min-h-[120px] rounded-xl bg-slate-900/60 border border-slate-800 p-4 flex flex-col justify-center">
          {exhaustShield && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-blue-900/40 border-2 border-cyan-400 rounded-xl flex items-center justify-center gap-2 text-cyan-300 font-mono text-xs font-bold z-20 backdrop-blur-sm"
            >
              <Shield className="w-5 h-5 text-cyan-400 animate-pulse" />
              🛡️ exhaustMap Forcefield Active: Duplicate Click Ignored!
            </motion.div>
          )}

          {requests.length === 0 ? (
            <div className="text-center py-6 text-slate-500 text-xs font-mono">
              Press "Rapid Click / Send Request" above to test concurrency handling!
            </div>
          ) : (
            <div className="space-y-2">
              {requests.map(req => (
                <motion.div
                  key={req.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`p-2.5 rounded-lg border text-xs font-mono flex items-center justify-between gap-3 ${
                    req.status === 'success' 
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' 
                      : req.status === 'cancelled'
                      ? 'bg-rose-950/30 border-rose-500/30 text-rose-400 line-through'
                      : 'bg-amber-950/40 border-amber-500/40 text-amber-300 animate-pulse'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {req.status === 'success' ? '✓' : req.status === 'cancelled' ? '✗' : '⏳'}
                    {req.text}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-950">
                    {req.status}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 3: STANDALONE VS NGMOBILE (CUSTOMS CHECKPOINT)
   ========================================================================= */
interface StandaloneSceneProps {
  sceneIndex: number;
  standaloneLoaded: boolean;
  onToggleLoad: () => void;
}

const StandaloneVsNgModuleScene: React.FC<StandaloneSceneProps> = ({
  sceneIndex,
  standaloneLoaded,
  onToggleLoad
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Legacy NgModule Baggage */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-rose-500/30 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-rose-400 uppercase">
              ❌ Legacy NgModule (Angular 2-13)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-rose-950 text-rose-300 font-mono">
              Central Registry
            </span>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            <div className="p-2.5 rounded-lg bg-slate-900 font-mono text-[11px] text-rose-300 border border-rose-500/20">
              declarations: [Header, Avatar, Button, Card...]<br/>
              imports: [CommonModule, SharedModule...]<br/>
              exports: [Header] // Forgot one? Silent bug!
            </div>
            <p>
              Like carrying a 400-page city hall passport to buy a cup of coffee. High coupling, slow tree-shaking, and complex test harnesses.
            </p>
          </div>
        </div>

        {/* Right: Modern Standalone Freedom */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
              ✅ Standalone Era (Angular 17+)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono">
              Autonomous Pod
            </span>
          </div>
          <div className="space-y-2 text-xs text-slate-400">
            <div className="p-2.5 rounded-lg bg-slate-900 font-mono text-[11px] text-emerald-300 border border-emerald-500/20">
              @Component(&#123;<br/>
              &nbsp;&nbsp;standalone: true,<br/>
              &nbsp;&nbsp;imports: [AvatarComponent]<br/>
              &#125;)
            </div>
            <p>
              Autonomous component declares its own dependencies directly. esbuild tree-shakes unused bytes instantly.
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div className="text-xs text-slate-300">
          <strong className="text-white block font-mono">
            Direct Lazy Chunk: loadComponent(() =&gt; import('./card.component'))
          </strong>
          <span className="text-slate-400 text-[11px]">
            No routing module ceremony. Lazy load any single component in 1 line.
          </span>
        </div>
        <button
          onClick={onToggleLoad}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition-all shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {standaloneLoaded ? 'Chunk Loaded: 14kB ✓' : 'Simulate Lazy Load'}
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 4: CONTENT PROJECTION, PIPES & @let
   ========================================================================= */
interface ContentProjectionSceneProps {
  sceneIndex: number;
  slot: 'header' | 'body' | 'footer';
  onSelectSlot: (s: 'header' | 'body' | 'footer') => void;
}

const ContentProjectionPipesLetScene: React.FC<ContentProjectionSceneProps> = ({
  sceneIndex,
  slot,
  onSelectSlot
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-xs font-mono font-bold text-rose-400">
            Multi-Slot Transclusion & Memoized @let
          </span>
          <p className="text-xs text-slate-300">
            Click a slot to watch Angular project parent template elements directly into child component placeholders.
          </p>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-800">
          {(['header', 'body', 'footer'] as const).map(s => (
            <button
              key={s}
              onClick={() => onSelectSlot(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold capitalize transition-all ${
                slot === s
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              [{s}]
            </button>
          ))}
        </div>
      </div>

      {/* Picture Frame Representation */}
      <div className="p-6 rounded-2xl bg-slate-950 border-2 border-dashed border-rose-500/40 space-y-4">
        <div className="text-[11px] font-mono text-rose-400 font-bold uppercase flex items-center justify-between">
          <span>&lt;app-card&gt; Picture Frame Container</span>
          <span className="text-slate-500">&lt;ng-content select="[{slot}]"&gt;</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-xl border text-center transition-all ${
            slot === 'header' 
              ? 'bg-rose-950/60 border-rose-500 text-white ring-2 ring-rose-500/40' 
              : 'bg-slate-900/40 border-slate-800 text-slate-500'
          }`}>
            <span className="text-[10px] font-mono block mb-1">SLOT 1</span>
            <div className="font-bold text-xs">[card-header]</div>
            <p className="text-[10px] mt-1 text-slate-400">Projected Title Banner</p>
          </div>

          <div className={`p-4 rounded-xl border text-center transition-all ${
            slot === 'body' 
              ? 'bg-purple-950/60 border-purple-500 text-white ring-2 ring-purple-500/40' 
              : 'bg-slate-900/40 border-slate-800 text-slate-500'
          }`}>
            <span className="text-[10px] font-mono block mb-1">SLOT 2</span>
            <div className="font-bold text-xs">[card-body]</div>
            <p className="text-[10px] mt-1 text-slate-400">Dynamic Content &amp; @let</p>
          </div>

          <div className={`p-4 rounded-xl border text-center transition-all ${
            slot === 'footer' 
              ? 'bg-emerald-950/60 border-emerald-500 text-white ring-2 ring-emerald-500/40' 
              : 'bg-slate-900/40 border-slate-800 text-slate-500'
          }`}>
            <span className="text-[10px] font-mono block mb-1">SLOT 3</span>
            <div className="font-bold text-xs">[card-footer]</div>
            <p className="text-[10px] mt-1 text-slate-400">Action Buttons Bar</p>
          </div>
        </div>

        {/* Animated @let sticky note */}
        <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/40 text-amber-200 text-xs font-mono flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span>🏷️</span>
            <span>@let total = qty() * price(); @let tax = total * 0.08;</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded bg-amber-900/60 text-amber-300 font-bold">
            Evaluates 1x in Template!
          </span>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 5: TOKEN REFRESH & SECURITY INTERCEPTOR
   ========================================================================= */
interface TokenSceneProps {
  sceneIndex: number;
  status: 'valid' | 'expired' | 'refreshing';
  queue: string[];
  onRefresh: () => void;
}

const TokenRefreshSecurityScene: React.FC<TokenSceneProps> = ({
  sceneIndex,
  status,
  queue,
  onRefresh
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-rose-400 uppercase">
            Silent 401 JWT Refresh Gate
          </span>
          <p className="text-xs text-slate-300">
            Observe how the functional interceptor pauses outgoing requests, refreshes the token, and retries.
          </p>
        </div>

        <button
          onClick={onRefresh}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Simulate Refresh Token Exchange
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        {/* Step 1: Outgoing Request */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[10px] font-mono text-slate-500">PHASE 1</div>
          <div className="font-bold text-xs text-slate-200">HTTP Request Sent</div>
          <p className="text-[11px] text-slate-400 font-mono">Authorization: Bearer [Expired]</p>
        </div>

        {/* Step 2: 401 Gate */}
        <div className={`p-4 rounded-xl border space-y-2 transition-all ${
          status === 'expired' 
            ? 'bg-rose-950/40 border-rose-500 text-rose-200 animate-pulse' 
            : 'bg-emerald-950/40 border-emerald-500 text-emerald-300'
        }`}>
          <div className="text-[10px] font-mono font-bold uppercase">
            {status === 'expired' ? '401 LOCKED' : '200 UNLOCKED'}
          </div>
          <div className="font-bold text-xs flex items-center justify-center gap-1.5">
            {status === 'expired' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            {status === 'expired' ? 'Interceptor Queue Held' : 'Requests Released'}
          </div>
          <p className="text-[11px]">
            {status === 'expired' ? `${queue.length} requests buffered safely.` : 'All requests re-executed cleanly!'}
          </p>
        </div>

        {/* Step 3: Refresh Courier */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-[10px] font-mono text-slate-500">PHASE 3</div>
          <div className="font-bold text-xs text-slate-200">New Token Injected</div>
          <p className="text-[11px] text-slate-400 font-mono">Clone: req.clone(&#123; headers &#125;)</p>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 5B: MODERN CONTROL FLOW (@if, @for, @defer)
   ========================================================================= */
interface ModernControlFlowProps {
  sceneIndex: number;
  branchState: 'success' | 'loading' | 'empty';
  deferHydrated: boolean;
  items: { id: string; name: string }[];
  onToggleBranch: (b: 'success' | 'loading' | 'empty') => void;
  onToggleDefer: () => void;
  onShuffleItems: () => void;
}

const ModernControlFlowScene: React.FC<ModernControlFlowProps> = ({
  sceneIndex,
  branchState,
  deferHydrated,
  items,
  onToggleBranch,
  onToggleDefer,
  onShuffleItems
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-rose-400 uppercase">
            Compiler-Native @if, @for &amp; @defer
          </span>
          <p className="text-xs text-slate-300">
            Zero virtual DOM overhead, strictly-typed template blocks, and viewport chunk loading.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onShuffleItems}
            className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-rose-300 hover:border-rose-500 transition-colors"
          >
            Reorder @for Track 🔄
          </button>
          <button
            onClick={onToggleDefer}
            className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-xs shadow-md shadow-cyan-600/20"
          >
            {deferHydrated ? '@defer Hydrated ✓' : 'Scroll & Hydrate @defer'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* @for Track List */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-purple-400 font-bold">@for (item of items; track item.id)</span>
            <span className="text-slate-500">DOM Recycling</span>
          </div>

          <div className="space-y-2">
            {items.map(item => (
              <motion.div
                key={item.id}
                layout
                className="p-2.5 rounded-lg bg-slate-900 border border-slate-700/80 flex items-center justify-between text-xs text-slate-200"
              >
                <span>{item.name}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                  RFID: {item.id}
                </span>
              </motion.div>
            ))}
          </div>
          <p className="text-[10px] text-slate-400">
            When list is reordered, Angular only moves DOM pointers. Zero DOM element reconstructions.
          </p>
        </div>

        {/* @defer Viewport Visualizer */}
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono mb-2">
              <span className="text-cyan-400 font-bold">@defer (on viewport)</span>
              <span className="text-slate-500">Lazy Bundle Engine</span>
            </div>

            {deferHydrated ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-center space-y-2"
              >
                <div className="text-3xl">🚀</div>
                <div className="font-bold text-xs text-cyan-300">Heavy 3D Widget Chunk Loaded</div>
                <p className="text-[10px] text-slate-400">Downloaded in 18ms via dynamic import() on scroll.</p>
              </motion.div>
            ) : (
              <div className="p-4 rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-center space-y-2">
                <div className="text-2xl opacity-40">📦</div>
                <div className="font-bold text-xs text-slate-400">@placeholder (Zero Initial JS)</div>
                <p className="text-[10px] text-slate-500">Bundle remains in cloud until viewport intersection.</p>
              </div>
            )}
          </div>

          <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5 pt-2 border-t border-slate-900">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Lighthouse Score: 100/100 (Initial JS &lt; 20kB)
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 5C: HIERARCHICAL DI RESOLUTION TREE
   ========================================================================= */
interface HierarchicalDiProps {
  sceneIndex: number;
  lookupTarget: 'root' | 'component';
  resolvedLayer: string | null;
  onTestLookup: (t: 'root' | 'component') => void;
}

const HierarchicalDiScene: React.FC<HierarchicalDiProps> = ({
  sceneIndex,
  lookupTarget,
  resolvedLayer,
  onTestLookup
}) => {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-rose-400 uppercase">
            Hierarchical Injector Tree Resolution
          </span>
          <p className="text-xs text-slate-300">
            Watch Angular walk up the injector chain from Child Component to Root Singleton.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onTestLookup('component')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              lookupTarget === 'component'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-slate-950 border border-slate-800 text-slate-400'
            }`}
          >
            inject(ScopedStore)
          </button>
          <button
            onClick={() => onTestLookup('root')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
              lookupTarget === 'root'
                ? 'bg-rose-600 text-white shadow-md'
                : 'bg-slate-950 border border-slate-800 text-slate-400'
            }`}
          >
            inject(AuthService)
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {/* Tier 1: Root Injector */}
        <div className={`p-3.5 rounded-xl border transition-all flex items-center justify-between ${
          resolvedLayer?.includes('Root') 
            ? 'bg-rose-950/60 border-rose-500 text-white shadow-lg' 
            : 'bg-slate-950 border-slate-800 text-slate-400'
        }`}>
          <div className="flex items-center gap-2.5">
            <span className="text-lg">🏛️</span>
            <div>
              <div className="text-xs font-bold">1. Root Injector (providedIn: 'root')</div>
              <div className="text-[10px] font-mono text-slate-400">Global Application Singleton (AuthService, Router)</div>
            </div>
          </div>
          {resolvedLayer?.includes('Root') && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500 text-white font-bold">
              RESOLVED ✓
            </span>
          )}
        </div>

        {/* Arrow Up */}
        <div className="text-center text-slate-600 text-xs font-mono">▲ Walks Up DOM Hierarchy ▲</div>

        {/* Tier 2: Component Injector */}
        <div className={`p-3.5 rounded-xl border transition-all flex items-center justify-between ${
          resolvedLayer?.includes('Component') 
            ? 'bg-purple-950/60 border-purple-500 text-white shadow-lg' 
            : 'bg-slate-950 border-slate-800 text-slate-400'
        }`}>
          <div className="flex items-center gap-2.5">
            <span className="text-lg">📦</span>
            <div>
              <div className="text-xs font-bold">2. Component Element Injector (providers: [ScopedStore])</div>
              <div className="text-[10px] font-mono text-slate-400">Private instance scoped to widget lifecycle</div>
            </div>
          </div>
          {resolvedLayer?.includes('Component') && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500 text-white font-bold">
              RESOLVED (PRIVATE) ✓
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   SCENE 6: UNIVERSAL COMIC STORYBOARD FOR ALL OTHER TOPICS
   ========================================================================= */
interface UniversalSceneProps {
  story: VisualStory;
  sceneIndex: number;
}

const UniversalComicStoryScene: React.FC<UniversalSceneProps> = ({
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
                  ? 'bg-rose-950/50 border-rose-500 text-white ring-2 ring-rose-500/30' 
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
            <span className="text-rose-400 font-bold">Flow Phase {sceneIndex + 1}</span>
            <span className="text-slate-500">Compiler &amp; Runtime</span>
          </div>

          <div className="py-6 flex flex-col items-center justify-center text-center space-y-3">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-6xl select-none filter drop-shadow-[0_8px_16px_rgba(244,63,94,0.3)]"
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
          <div className="flex items-center gap-2 text-rose-300 font-mono text-xs font-bold uppercase">
            <Sparkles className="w-4 h-4 text-rose-400" />
            Senior Architect's Narrative
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {sceneIndex === 0 && story.theProblemWithoutIt.description}
            {sceneIndex === 1 && story.theSolution.description}
            {sceneIndex === 2 && `Under the hood, Angular activates "${currentStep.label}" ensuring zero memory leaks, optimal change detection, and type-safety.`}
            {sceneIndex === 3 && story.teachingTakeaway}
          </p>

          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>Clean Architecture</span>
            <span className="text-emerald-400 font-bold">100% Type-Safe ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
};

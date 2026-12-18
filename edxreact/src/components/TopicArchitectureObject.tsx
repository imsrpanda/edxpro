import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  Eye, 
  Shield, 
  Sparkles, 
  Sliders, 
  Cpu, 
  Zap, 
  Activity, 
  CheckCircle2, 
  AlertTriangle,
  Radio,
  Lock,
  RefreshCw,
  Search,
  Code,
  Database,
  Play,
  RotateCcw
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('action') || topicId.includes('useactionstate') || topicId.includes('form')) {
    return <React19ActionsVisualizer />;
  }
  if (topicId.includes('fiber') || topicId.includes('concurrent') || topicId.includes('transition')) {
    return <FiberConcurrentScheduler />;
  }
  if (topicId.includes('optimistic')) {
    return <UseOptimisticSimulator />;
  }
  if (topicId.includes('compiler') || topicId.includes('memo') || topicId.includes('callback')) {
    return <ReactCompilerAutoMemo />;
  }
  if (topicId.includes('reconciliation') || topicId.includes('diff') || topicId.includes('vdom')) {
    return <VirtualDomReconciliation />;
  }
  if (topicId.includes('rsc') || topicId.includes('server') || topicId.includes('client')) {
    return <RscServerClientBoundary />;
  }
  if (topicId.includes('zustand') || topicId.includes('context') || topicId.includes('redux')) {
    return <ZustandSelectorMatrix />;
  }

  return <UniversalReactTelemetry topicId={topicId} />;
};

// ==========================================
// 1. REACT 19 ACTIONS & USEACTIONSTATE
// ==========================================
const React19ActionsVisualizer: React.FC = () => {
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState('Idle');

  const triggerAction = () => {
    sounds.playLevelUp();
    setIsPending(true);
    setStatus('Pending Transition (Async Action)...');
    setTimeout(() => {
      sounds.playSuccess();
      setIsPending(false);
      setStatus('Action Settled: Data committed to DOM!');
      confetti({ particleCount: 20, spread: 40 });
    }, 1200);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: React 19 useActionState &amp; Actions
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          React 19 Core
        </span>
      </div>

      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Action Status:</span>
          <div className={`font-bold text-sm ${isPending ? 'text-amber-400 animate-pulse' : 'text-emerald-400'}`}>
            {status}
          </div>
        </div>
        <button
          onClick={triggerAction}
          disabled={isPending}
          className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold disabled:opacity-50 transition-all shadow-md shadow-cyan-500/20"
        >
          {isPending ? 'Submitting...' : 'Dispatch Action'}
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-1">
        <span className="text-slate-400 block text-[10px] uppercase">React 19 Native Hook:</span>
        <div className="text-cyan-300 font-bold">const [state, formAction, isPending] = useActionState(updateName, null);</div>
        <p className="text-[10px] text-slate-400 pt-1">
          Automatically handles pending states, optimistic rollbacks, and sequential submissions with zero manual <code>useState</code> flags!
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 2. FIBER CONCURRENT SCHEDULER
// ==========================================
const FiberConcurrentScheduler: React.FC = () => {
  const [lane, setLane] = useState<'urgent' | 'transition'>('urgent');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: React Fiber Priority Lanes
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          Concurrent WorkLoop
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setLane('urgent'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            lane === 'urgent' ? 'bg-cyan-600 text-slate-950 font-bold shadow-md shadow-cyan-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Urgent Lane (Keystroke / Click) &bull; Priority 1
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setLane('transition'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            lane === 'transition' ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          startTransition (Chart / Search) &bull; Priority 2
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        {lane === 'urgent' ? (
          <p className="text-cyan-300">
            <strong>Urgent Lane:</strong> Synchronously scheduled. React will interrupt any in-flight background render to respond immediately to user typing.
          </p>
        ) : (
          <p className="text-purple-300">
            <strong>Transition Lane:</strong> Interruptible work. Fiber pauses heavy rendering if a keystroke arrives, preventing input lag and UI freezing!
          </p>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 3. USEOPTIMISTIC SIMULATOR
// ==========================================
const UseOptimisticSimulator: React.FC = () => {
  const [likes, setLikes] = useState(128);
  const [isOptimistic, setIsOptimistic] = useState(false);

  const handleLike = () => {
    sounds.playLevelUp();
    setIsOptimistic(true);
    setLikes(l => l + 1);
    setTimeout(() => {
      sounds.playSuccess();
      setIsOptimistic(false);
      confetti({ particleCount: 20, spread: 35 });
    }, 1000);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Sparkles className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: useOptimistic Instant Feedback
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          0ms Latency UI
        </span>
      </div>

      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Like Counter:</span>
          <div className="text-white font-bold text-lg flex items-center gap-2">
            <span>❤️ {likes}</span>
            {isOptimistic && <span className="text-[10px] text-amber-400">(Optimistic Preview)</span>}
          </div>
        </div>
        <button
          onClick={handleLike}
          disabled={isOptimistic}
          className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold disabled:opacity-50 transition-all shadow-md shadow-cyan-500/20"
        >
          {isOptimistic ? 'Syncing...' : 'Like Post'}
        </button>
      </div>
    </div>
  );
};

// ==========================================
// 4. REACT COMPILER AUTO-MEMO
// ==========================================
const ReactCompilerAutoMemo: React.FC = () => {
  const [useCompiler, setUseCompiler] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Cpu className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: React Compiler (Forget)
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          Automatic Memoization
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setUseCompiler(false); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            !useCompiler ? 'bg-slate-800 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Manual useMemo / useCallback Boilerplate
        </button>
        <button
          onClick={() => { sounds.playLevelUp(); setUseCompiler(true); confetti({ particleCount: 20, spread: 40 }); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            useCompiler ? 'bg-cyan-600 text-slate-950 font-bold shadow-md shadow-cyan-500/30' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          React Compiler (Automatic Memoization)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        {useCompiler ? (
          <div className="text-emerald-300 space-y-1">
            <span className="text-white font-bold block">⚡ Automatic AST-Level Memoization:</span>
            <p>The React Compiler analyzes JavaScript values and auto-memoizes component output and callbacks at build-time. Zero dependency array bugs!</p>
          </div>
        ) : (
          <div className="text-slate-400 space-y-1">
            <span className="text-white font-bold block">Manual Hook Clutter:</span>
            <p>Requires wrapping every calculation in useMemo([], [deps]) and useCallback. Vulnerable to stale closures and object reference churn.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 5. VIRTUAL DOM RECONCILIATION
// ==========================================
const VirtualDomReconciliation: React.FC = () => {
  const [items, setItems] = useState(['Component_A', 'Component_B', 'Component_C']);

  const add = () => {
    sounds.playSuccess();
    setItems([`NewNode_${items.length + 1}`, ...items]);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Fiber Reconciliation &amp; Keys
        </div>
        <button
          onClick={add}
          className="px-3 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-mono text-xs"
        >
          Prepend Node (Test Key Diff)
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 font-mono text-xs">
        {items.slice(0, 3).map((it) => (
          <motion.div
            key={it}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-3 rounded-xl bg-slate-900 border border-cyan-500/40 text-center font-bold text-white shadow-md shadow-cyan-500/20"
          >
            {it}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 6. RSC SERVER VS CLIENT BOUNDARY
// ==========================================
const RscServerClientBoundary: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Shield className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: React Server Components (RSC)
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          0 KB Client Bundle
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-cyan-400 font-bold block">Server Component (Default)</span>
          <p className="text-slate-400 text-[11px]">Executes on edge server. Directly queries database. Zero JS shipped to browser bundle!</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/40 space-y-1">
          <span className="text-purple-400 font-bold block">'use client' Component</span>
          <p className="text-slate-400 text-[11px]">Downloaded and hydrated on client browser. Handles useState, onClick, and browser APIs.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7. ZUSTAND SELECTOR MATRIX
// ==========================================
const ZustandSelectorMatrix: React.FC = () => {
  const [bears, setBears] = useState(3);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Database className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Zustand Atomic Selectors
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          useStore(s =&gt; s.bears)
        </span>
      </div>

      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        <div>
          <span className="text-slate-400 block text-[10px] uppercase">Subscribed Slice:</span>
          <div className="text-white font-bold text-base">bears: {bears}</div>
        </div>
        <button
          onClick={() => { sounds.playSuccess(); setBears(b => b + 1); }}
          className="px-3 py-1.5 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400"
        >
          increaseBears() +1
        </button>
      </div>
    </div>
  );
};

// ==========================================
// DEFAULT UNIVERSAL REACT TELEMETRY
// ==========================================
const UniversalReactTelemetry: React.FC<{ topicId: string }> = ({ topicId }) => {
  const [pulse, setPulse] = useState(1);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Animated Architecture Object: React 19 Engine Pipeline
        </div>
        <button
          onClick={() => { sounds.playLevelUp(); setPulse(p => p + 1); confetti({ particleCount: 15, spread: 35 }); }}
          className="px-2.5 py-1 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-mono text-xs flex items-center gap-1.5"
        >
          <Sparkles className="w-3 h-3 text-cyan-400" /> Pulse Telemetry (#{pulse})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Trigger</span>
          <div className="font-bold text-cyan-400">setState()</div>
          <p className="text-[10px] text-slate-400">Scheduled in Fiber lane</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Render Phase</span>
          <div className="font-bold text-purple-400">Fiber WorkLoop</div>
          <p className="text-[10px] text-slate-400">Interruptible diff</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Commit Phase</span>
          <div className="font-bold text-emerald-400">DOM Mutated</div>
          <p className="text-[10px] text-slate-400">Synchronous mutation</p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Layout Effect</span>
          <div className="font-bold text-amber-400">60 FPS Paint</div>
          <p className="text-[10px] text-slate-400">Browser screen update</p>
        </div>
      </div>
    </div>
  );
};

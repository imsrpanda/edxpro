import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, AlertTriangle, CheckCircle2, RotateCcw, Shield, Layers, HelpCircle } from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

export const RefVsReactiveDemo: React.FC = () => {
  // Simulating ref() state
  const [refCount, setRefCount] = useState<number>(10);
  const [refLog, setRefLog] = useState<string[]>(['Initial: ref(10) with .value pointer']);

  // Simulating reactive() state
  const [reactiveState, setReactiveState] = useState<{ count: number; name: string }>({
    count: 20,
    name: 'Alice'
  });
  const [isDestructured, setIsDestructured] = useState<boolean>(false);
  const [destructuredCount, setDestructuredCount] = useState<number>(20);
  const [reactiveLog, setReactiveLog] = useState<string[]>(['Initial: reactive({ count: 20, name: "Alice" })']);

  // Increment ref
  const handleIncrementRef = () => {
    sounds.playSuccess();
    const next = refCount + 1;
    setRefCount(next);
    setRefLog(prev => [`✓ count.value++ -> ${next} (Triggered effect via set value())`, ...prev.slice(0, 4)]);
  };

  // Mutate reactive properly
  const handleMutateReactiveProperly = () => {
    sounds.playSuccess();
    const nextCount = reactiveState.count + 1;
    setReactiveState(prev => ({ ...prev, count: nextCount }));
    setReactiveLog(prev => [`✓ state.count++ -> ${nextCount} (Proxy set trap fired)`, ...prev.slice(0, 4)]);
  };

  // Simulate destructuring trap
  const handleDestructureTrap = () => {
    sounds.playError();
    setIsDestructured(true);
    setDestructuredCount(reactiveState.count);
    setReactiveLog(prev => [
      `❌ Destructured: const { count } = state extracts raw number ${reactiveState.count}!`,
      ...prev.slice(0, 4)
    ]);
  };

  // Mutate destructured variable (fails in Vue)
  const handleMutateDestructured = () => {
    sounds.playError();
    setDestructuredCount(c => c + 1);
    setReactiveLog(prev => [
      `💥 Mutating extracted count (${destructuredCount + 1}) does NOT update Vue component!`,
      ...prev.slice(0, 4)
    ]);
  };

  // Fix with toRefs
  const handleFixWithToRefs = () => {
    sounds.playLevelUp();
    confetti({ particleCount: 30, spread: 60 });
    setIsDestructured(false);
    setReactiveLog(prev => [
      `🎉 Repaired with toRefs(state): each property is now a RefImpl object!`,
      ...prev.slice(0, 4)
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Introduction Card */}
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            Interactive Vue 3 Reactivity Sandbox
          </div>
          <p className="text-xs text-slate-300">
            Experiment with <code className="text-emerald-400">ref()</code> value wrappers vs <code className="text-teal-400">reactive()</code> ES6 Proxies.
          </p>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setRefCount(10);
            setReactiveState({ count: 20, name: 'Alice' });
            setIsDestructured(false);
            setDestructuredCount(20);
          }}
          className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white text-xs font-mono flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Box 1: ref() Sandbox */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
              1. ref() Value Pointer Wrapper
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono">
              RefImpl Object
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center space-y-2">
            <div className="text-[11px] font-mono text-slate-400">Live Component Template: &#123;&#123; count &#125;&#125;</div>
            <div className="text-4xl font-mono font-black text-emerald-400">
              {refCount}
            </div>
            <div className="text-[10px] font-mono text-slate-500">
              In JavaScript: count.value = {refCount}
            </div>
          </div>

          <button
            onClick={handleIncrementRef}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 active:scale-95 transition-all"
          >
            Mutate: count.value++ (Safe Always) ➔
          </button>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase">ref Event Log</span>
            <div className="p-2.5 rounded-lg bg-slate-900/60 font-mono text-[11px] text-slate-300 space-y-1 max-h-24 overflow-y-auto">
              {refLog.map((log, i) => (
                <div key={i} className="truncate">{log}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Box 2: reactive() Sandbox & Destructure Trap */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-teal-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-teal-400 uppercase">
              2. reactive() ES6 Proxy Trap
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-teal-950 text-teal-300 font-mono">
              ES6 Proxy
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-center space-y-2">
            <div className="text-[11px] font-mono text-slate-400">
              {isDestructured ? '❌ Destructured Variable: count' : '✅ Proxy Object: state.count'}
            </div>
            <div className={`text-4xl font-mono font-black ${isDestructured ? 'text-rose-400' : 'text-teal-400'}`}>
              {isDestructured ? destructuredCount : reactiveState.count}
            </div>
            <div className="text-[10px] font-mono text-slate-500">
              {isDestructured ? 'Severed from state object!' : `state = { count: ${reactiveState.count}, name: "${reactiveState.name}" }`}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {!isDestructured ? (
              <>
                <button
                  onClick={handleMutateReactiveProperly}
                  className="py-2 px-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs transition-colors"
                >
                  state.count++
                </button>
                <button
                  onClick={handleDestructureTrap}
                  className="py-2 px-3 rounded-xl bg-rose-950 border border-rose-500/40 text-rose-300 hover:bg-rose-900 font-mono text-xs transition-colors"
                >
                  const &#123; count &#125; = state 💥
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleMutateDestructured}
                  className="py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-colors"
                >
                  Mutate count++ (Broken!)
                </button>
                <button
                  onClick={handleFixWithToRefs}
                  className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs transition-colors shadow-md"
                >
                  Fix with toRefs() 🎉
                </button>
              </>
            )}
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase">reactive Event Log</span>
            <div className="p-2.5 rounded-lg bg-slate-900/60 font-mono text-[11px] text-slate-300 space-y-1 max-h-24 overflow-y-auto">
              {reactiveLog.map((log, i) => (
                <div key={i} className="truncate">{log}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Activity, Clock, ShieldAlert, CheckCircle2, Play, RotateCcw } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ZonelessAngularDemo: React.FC = () => {
  const [engineMode, setEngineMode] = useState<'zoneless' | 'zonejs'>('zoneless');
  const [tickCount, setTickCount] = useState<number>(0);
  const [totalChecks, setTotalChecks] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [callStackDepth, setCallStackDepth] = useState<number>(4);

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        setTickCount(prev => prev + 1);
        if (engineMode === 'zonejs') {
          // Zone.js triggers top-down check on every tree node (~45 components)
          setTotalChecks(prev => prev + 45);
          setCallStackDepth(42); // 42 stack frames due to monkey-patching!
        } else {
          // Zoneless: only the single signal is notified
          setTotalChecks(prev => prev + 1);
          setCallStackDepth(4); // Clean native stack!
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning, engineMode]);

  const toggleEngine = (m: 'zoneless' | 'zonejs') => {
    sounds.playSwitch();
    setEngineMode(m);
    setTickCount(0);
    setTotalChecks(0);
    setCallStackDepth(m === 'zoneless' ? 4 : 42);
  };

  const toggleRun = () => {
    if (!isRunning) {
      sounds.playSuccess();
    } else {
      sounds.playClick();
    }
    setIsRunning(r => !r);
  };

  const resetBenchmark = () => {
    sounds.playClick();
    setIsRunning(false);
    setTickCount(0);
    setTotalChecks(0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" /> Zoneless vs Zone.js Execution Benchmark
          </h3>
          <p className="text-xs text-slate-400">
            Compare Zone.js monkey-patching overhead vs Angular 18+ pure Signal-driven microtask scheduling.
          </p>
        </div>
        <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800">
          <button
            onClick={() => toggleEngine('zoneless')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              engineMode === 'zoneless' ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            ⚡ Zoneless (Signals)
          </button>
          <button
            onClick={() => toggleEngine('zonejs')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
              engineMode === 'zonejs' ? 'bg-rose-600 text-white font-bold shadow-lg shadow-rose-600/30' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            📜 Legacy Zone.js
          </button>
        </div>
      </div>

      {/* Main Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-center space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400">Simulated Async Events</span>
          <div className="text-2xl font-black text-slate-100 font-mono">{tickCount}</div>
          <span className="text-[10px] text-slate-500">setInterval / click events</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-center space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400">Total Component Checks</span>
          <div className={`text-2xl font-black font-mono ${engineMode === 'zoneless' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {totalChecks}
          </div>
          <span className="text-[10px] text-slate-500">
            {engineMode === 'zoneless' ? 'Surgical 1:1 Signal Target' : '45 nodes swept per event!'}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-center space-y-1">
          <span className="text-[10px] font-mono uppercase text-slate-400">Call Stack Depth</span>
          <div className={`text-2xl font-black font-mono ${engineMode === 'zoneless' ? 'text-cyan-400' : 'text-amber-400'}`}>
            {callStackDepth} frames
          </div>
          <span className="text-[10px] text-slate-500">
            {engineMode === 'zoneless' ? 'Clean Native JS Stack' : 'Zone.js monkey-patch wrapper'}
          </span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-3">
        <button
          onClick={toggleRun}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
            isRunning ? 'bg-amber-600 hover:bg-amber-500 text-white' : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20'
          }`}
        >
          {isRunning ? 'Pause Event Stream' : '▶ Start Event Stream (10 events/sec)'}
        </button>
        <button
          onClick={resetBenchmark}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700 flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Architecture Deep Dive Display */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3 font-mono text-xs">
        <span className="text-slate-400 uppercase text-[10px] block font-bold">
          {engineMode === 'zoneless' ? '⚡ Zoneless Pipeline:' : '📜 Zone.js Pipeline:'}
        </span>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 space-y-1.5">
          {engineMode === 'zoneless' ? (
            <>
              <div className="text-emerald-400">1. Signal.set() / update() executed</div>
              <div className="text-cyan-400">2. Signal flags itself dirty and registers with microtask scheduler</div>
              <div className="text-purple-400">3. Scheduler executes single microtask for bound DOM node</div>
              <div className="text-slate-400">↳ 0 monkey-patched global APIs, zero tree traversal overhead</div>
            </>
          ) : (
            <>
              <div className="text-rose-400">1. Event occurs (e.g. click or timer)</div>
              <div className="text-amber-400">2. Zone.js onHasTask / onInvoke interceptor catches event</div>
              <div className="text-slate-400">3. ApplicationRef.tick() invoked from RootComponent</div>
              <div className="text-rose-300">4. Entire tree traversed recursively checking every binding</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

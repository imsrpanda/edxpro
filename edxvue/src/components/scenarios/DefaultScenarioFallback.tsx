import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Play, RotateCcw, CheckCircle2, Shield, Activity, Terminal } from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface DefaultScenarioFallbackProps {
  topicId: string;
}

export const DefaultScenarioFallback: React.FC<DefaultScenarioFallbackProps> = ({ topicId }) => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Ready to test architectural pattern.');
  const [logs, setLogs] = useState<string[]>(['System initialized in Vue 3 runtime']);

  const handleRunSimulation = () => {
    sounds.playSuccess();
    setIsRunning(true);
    setProgress(15);
    setStatusText('Compiling SFC template with Vue 3 compiler...');
    setLogs(prev => [`[Compiler] Generated optimized render function with hoisted vnodes`, ...prev]);

    setTimeout(() => {
      setProgress(50);
      setStatusText('Tracking reactive dependencies in WeakMap...');
      setLogs(prev => [`[Reactivity] track(target, key) -> registered activeEffect`, ...prev]);
    }, 800);

    setTimeout(() => {
      setProgress(85);
      setStatusText('Executing fine-grained microtask update...');
      setLogs(prev => [`[Scheduler] queueJob() flushed -> DOM patched in 0.2ms`, ...prev]);
    }, 1600);

    setTimeout(() => {
      setProgress(100);
      setIsRunning(false);
      setStatusText('Architectural test completed with 100% type safety!');
      setLogs(prev => [`✓ Completed successfully with 0 memory leaks`, ...prev]);
      sounds.playLevelUp();
      confetti({ particleCount: 35, spread: 60 });
    }, 2400);
  };

  const handleReset = () => {
    sounds.playClick();
    setIsRunning(false);
    setProgress(0);
    setStatusText('Ready to test architectural pattern.');
    setLogs(['System initialized in Vue 3 runtime']);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            Vue 3 Architecture Test Bench
          </span>
          <p className="text-xs text-slate-300">
            Execute a live simulation verifying compiler output, reactive dependency tracking, and DOM reconciliation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 disabled:opacity-50 flex items-center gap-2 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-slate-950" />
            {isRunning ? 'Executing Simulation...' : 'Run Architecture Test 🧪'}
          </button>
          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Progress Display */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase">Test Status</span>
            <h4 className="text-sm font-bold text-white">{statusText}</h4>
            <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
              <motion.div
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center font-mono text-xs pt-2">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-slate-500 text-[10px] block">TYPE SAFETY</span>
              <span className="text-emerald-400 font-bold">100% TypeScript</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-slate-500 text-[10px] block">RUNTIME OVERHEAD</span>
              <span className="text-cyan-400 font-bold">&lt; 16kB gzip</span>
            </div>
          </div>
        </div>

        {/* Console Logs */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>Vue Engine Execution Log</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 font-mono text-xs text-slate-300 space-y-1.5 max-h-40 overflow-y-auto">
            {logs.map((log, i) => (
              <div key={i} className="truncate">{log}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

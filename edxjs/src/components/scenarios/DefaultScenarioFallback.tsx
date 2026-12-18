import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Play, RotateCcw, CheckCircle2, Shield, Activity, Terminal, Code2 } from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface DefaultScenarioFallbackProps {
  topicId: string;
}

export const DefaultScenarioFallback: React.FC<DefaultScenarioFallbackProps> = ({ topicId }) => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Ready to execute V8 Ignition & TurboFan pipeline simulation.');
  const [logs, setLogs] = useState<string[]>([
    'V8 Engine initialized: Ignition Bytecode Interpreter + TurboFan JIT Compiler active.',
    'ECMAScript 2026 Baseline specifications loaded.'
  ]);

  const handleRunSimulation = () => {
    sounds.playSuccess();
    setIsRunning(true);
    setProgress(15);
    setStatusText('Parsing AST & compiling source into Ignition bytecode...');
    setLogs(prev => [`[Parser] AST tree built. Ignition generating bytecode opcodes for topic: ${topicId}`, ...prev]);

    setTimeout(() => {
      setProgress(50);
      setStatusText('Type feedback recorded. Inline caches (IC) transitioning to monomorphic...');
      setLogs(prev => [`[Ignition] Execution loop profiling: Call feedback recorded in feedback vector`, ...prev]);
    }, 700);

    setTimeout(() => {
      setProgress(80);
      setStatusText('TurboFan JIT compiling hot loop to optimized machine code...');
      setLogs(prev => [`[TurboFan] Optimization pass: Speculative inlining and de-virtualization applied`, ...prev]);
    }, 1400);

    setTimeout(() => {
      setProgress(100);
      setIsRunning(false);
      setStatusText('Optimized execution complete! Peak TurboFan machine code performance achieved.');
      setLogs(prev => [`✓ Call stack cleared in 0.12ms. Microtask queue resolved (0 unhandled rejections)`, ...prev]);
      sounds.playLevelUp();
      confetti({ particleCount: 35, spread: 60 });
    }, 2100);
  };

  const handleReset = () => {
    sounds.playClick();
    setIsRunning(false);
    setProgress(0);
    setStatusText('Ready to execute V8 Ignition & TurboFan pipeline simulation.');
    setLogs([
      'V8 Engine initialized: Ignition Bytecode Interpreter + TurboFan JIT Compiler active.',
      'ECMAScript 2026 Baseline specifications loaded.'
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-amber-400 uppercase flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-amber-400" /> V8 JavaScript Runtime Sandbox
          </span>
          <p className="text-xs text-slate-300">
            Execute a live simulation verifying AST parsing, Ignition bytecode, and TurboFan JIT optimization.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-yellow-500/20 disabled:opacity-50 flex items-center gap-2 transition-all cursor-pointer"
          >
            {isRunning ? (
              <Activity className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isRunning ? 'JIT Optimizing...' : 'Run JS Pipeline'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60 transition-all cursor-pointer"
            title="Reset Simulation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress & Status */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-slate-400">JIT Pipeline Progress</span>
          <span className="text-amber-400 font-bold">{progress}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500"
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'easeInOut', duration: 0.3 }}
          />
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-300 font-mono pt-1">
          <CheckCircle2 className={`w-3.5 h-3.5 ${progress === 100 ? 'text-emerald-400' : 'text-slate-500'}`} />
          <span>{statusText}</span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Ignition Interpreter</div>
            <div className="text-sm font-bold font-mono text-white">0ms Startup Latency</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">TurboFan State</div>
            <div className="text-sm font-bold font-mono text-emerald-400">Hot JIT Compiled</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Memory &amp; Heap</div>
            <div className="text-sm font-bold font-mono text-white">0 Memory Leaks (Clean GC)</div>
          </div>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden font-mono text-xs">
        <div className="px-4 py-2.5 bg-slate-900/70 border-b border-slate-800 flex items-center justify-between text-slate-400">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-yellow-400" />
            <span>V8 Engine Inspector &bull; topic: {topicId}</span>
          </div>
          <span className="text-[10px] text-slate-500">ECMAScript 2026 Engine</span>
        </div>
        <div className="p-4 max-h-48 overflow-y-auto space-y-1.5 text-slate-300">
          {logs.map((log, i) => (
            <div key={i} className="flex items-start gap-2 text-[11px]">
              <span className="text-yellow-500/70 shrink-0">&gt;</span>
              <span className={log.startsWith('✓') ? 'text-emerald-400 font-semibold' : ''}>{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

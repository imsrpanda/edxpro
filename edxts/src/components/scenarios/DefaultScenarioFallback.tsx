import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Play, RotateCcw, CheckCircle2, Shield, Activity, Terminal, Code2, Layers, Cpu } from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

interface DefaultScenarioFallbackProps {
  topicId: string;
}

export const DefaultScenarioFallback: React.FC<DefaultScenarioFallbackProps> = ({ topicId }) => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Ready to execute TypeScript Compiler (tsc) type-check pipeline.');
  const [logs, setLogs] = useState<string[]>([
    'TypeScript Compiler (tsc v5.8+) initialized with strict: true',
    'AST Parser & Semantic Type Checker ready'
  ]);

  const handleRunSimulation = () => {
    sounds.playSuccess();
    setIsRunning(true);
    setProgress(20);
    setStatusText('Scanner & Parser: Generating AST from source tokens...');
    setLogs(prev => [`[Scanner & Parser] AST nodes generated for topic: ${topicId}`, ...prev]);

    setTimeout(() => {
      setProgress(50);
      setStatusText('Binder: Creating Symbol Table & Lexical Scopes...');
      setLogs(prev => [`[Binder] Scopes resolved: Type declarations registered in Symbol Table`, ...prev]);
    }, 600);

    setTimeout(() => {
      setProgress(80);
      setStatusText('TypeChecker: Evaluating union flow, structural constraints & generics...');
      setLogs(prev => [`[TypeChecker] 0 TypeErrors: Structural assignability & narrowing verified`, ...prev]);
    }, 1200);

    setTimeout(() => {
      setProgress(100);
      setIsRunning(false);
      setStatusText('Type check passed! Emitting clean JavaScript & declaration types (.d.ts)...');
      setLogs(prev => [`✓ Compilation succeeded in 1.4ms. Emitted: dist/${topicId}.js + dist/${topicId}.d.ts`, ...prev]);
      sounds.playLevelUp();
      confetti({ particleCount: 35, spread: 60 });
    }, 1800);
  };

  const handleReset = () => {
    sounds.playClick();
    setIsRunning(false);
    setProgress(0);
    setStatusText('Ready to execute TypeScript Compiler (tsc) type-check pipeline.');
    setLogs([
      'TypeScript Compiler (tsc v5.8+) initialized with strict: true',
      'AST Parser & Semantic Type Checker ready'
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-blue-400 uppercase flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 fill-blue-400/20" /> TypeScript Compiler (tsc) Pipeline Sandbox
          </span>
          <p className="text-xs text-slate-300">
            Execute a live simulation verifying AST parsing, symbol binding, type narrowing, and declaration emission.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/20 disabled:opacity-50 flex items-center gap-2 transition-all cursor-pointer"
          >
            {isRunning ? (
              <Activity className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isRunning ? 'Type Checking...' : 'Run TSC Pipeline'}</span>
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
          <span className="text-slate-400">TSC Pipeline Progress</span>
          <span className="text-blue-400 font-bold">{progress}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-sky-400"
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
          <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Type Safety Level</div>
            <div className="text-sm font-bold font-mono text-emerald-400">Strict Mode (100%)</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Runtime Overhead</div>
            <div className="text-sm font-bold font-mono text-white">0 bytes (Zero Runtime)</div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Compiler Diagnostics</div>
            <div className="text-sm font-bold font-mono text-white">0 Errors / 0 Warnings</div>
          </div>
        </div>
      </div>

      {/* Terminal Output */}
      <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden font-mono text-xs">
        <div className="px-4 py-2.5 bg-slate-900/70 border-b border-slate-800 flex items-center justify-between text-slate-400">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-blue-400" />
            <span>TSC Diagnostic Log &bull; topic: {topicId}</span>
          </div>
          <span className="text-[10px] text-slate-500">TypeScript 5.8 Engine</span>
        </div>
        <div className="p-4 max-h-48 overflow-y-auto space-y-1.5 text-slate-300">
          {logs.map((log, i) => (
            <div key={i} className="flex items-start gap-2 text-[11px]">
              <span className="text-blue-400/80 shrink-0">&gt;</span>
              <span className={log.startsWith('✓') ? 'text-emerald-400 font-semibold' : ''}>{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

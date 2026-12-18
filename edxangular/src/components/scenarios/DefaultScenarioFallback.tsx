import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Play, CheckCircle2, RotateCcw, Copy, Check, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface DefaultScenarioFallbackProps {
  topicId: string;
}

export const DefaultScenarioFallback: React.FC<DefaultScenarioFallbackProps> = ({ topicId }) => {
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionOutput, setExecutionOutput] = useState<string[]>([
    'Angular runtime initialized in browser context.',
    'Ready to evaluate architectural primitives...',
  ]);

  const runCode = () => {
    sounds.playClick();
    setIsRunning(true);
    setExecutionOutput(prev => [
      `[${new Date().toLocaleTimeString()}] Executing Angular compiler pipeline for '${topicId}'...`,
      ...prev
    ]);

    setTimeout(() => {
      setIsRunning(false);
      sounds.playSuccess();
      setExecutionOutput(prev => [
        `✓ Compilation successful! Output evaluated with 0 errors.`,
        `✓ Signals graph verified & memory pointers bound cleanly.`,
        ...prev
      ]);
    }, 600);
  };

  const clearConsole = () => {
    sounds.playClick();
    setExecutionOutput(['Console cleared. Ready for next evaluation.']);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-rose-500" /> Interactive Angular Sandbox Console
          </h3>
          <p className="text-xs text-slate-400">
            Interactive live evaluation terminal for <code className="text-rose-400">{topicId}</code>.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={clearConsole}
            className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs border border-slate-800 transition-all"
          >
            Clear Console
          </button>
          <button
            onClick={runCode}
            disabled={isRunning}
            className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition-all shadow-lg shadow-rose-600/20 flex items-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            {isRunning ? 'Compiling...' : 'Run Simulation'}
          </button>
        </div>
      </div>

      {/* Terminal View */}
      <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 font-mono text-xs space-y-3">
        <div className="flex justify-between items-center text-slate-400 border-b border-slate-800 pb-2">
          <span className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span>Angular Terminal Session #01</span>
          </span>
          <span className="text-[10px] text-emerald-400">STATUS: READY</span>
        </div>

        <div className="space-y-1.5 min-h-[160px] text-slate-300">
          {executionOutput.map((out, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              className="leading-relaxed"
            >
              <span className="text-rose-500 mr-2">&gt;</span>
              {out}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

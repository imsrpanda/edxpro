import React, { useState, useTransition, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Cpu, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseTransitionDemo: React.FC = () => {
  const [useConcurrent, setUseConcurrent] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>('node');
  const [filterQuery, setFilterQuery] = useState<string>('node');
  const [isPending, startTransition] = useTransition();

  // Synthetic heavy dataset (5,000 items rendered)
  const items = useMemo(() => {
    const list: string[] = [];
    const prefixes = ['node', 'server', 'cluster', 'telemetry', 'payload', 'orbit', 'quantum'];
    for (let i = 0; i < 4000; i++) {
      const prefix = prefixes[i % prefixes.length];
      list.push(`${prefix}-worker-${i}`);
    }
    return list;
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    sounds.playClick();
    const val = e.target.value;

    if (useConcurrent) {
      // 1. URGENT: Input updates instantly
      setInputValue(val);

      // 2. NON-URGENT: Heavy filter calculation yields to keystrokes
      startTransition(() => {
        // Artificially simulate heavy render load
        const t0 = performance.now();
        while (performance.now() - t0 < 6) {} // 6ms artificial compute slice
        setFilterQuery(val);
      });
    } else {
      // Blocking synchronous: user input freezes while heavy calculation runs!
      setInputValue(val);
      const t0 = performance.now();
      while (performance.now() - t0 < 12) {} // synchronous freeze
      setFilterQuery(val);
    }
  };

  const filteredItems = useMemo(() => {
    if (!filterQuery) return items.slice(0, 120);
    return items.filter(item => item.includes(filterQuery.toLowerCase())).slice(0, 120);
  }, [items, filterQuery]);

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" /> Concurrent Rendering & useTransition Matrix
            </h4>
            <p className="text-xs text-slate-400">
              Type rapidly in the input field: compare blocking input lag vs silky smooth concurrent <code className="text-cyan-300">useTransition</code>.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseConcurrent(true);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                useConcurrent ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              useTransition (Concurrent)
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setUseConcurrent(false);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                !useConcurrent ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Standard Blocking (Laggy)
            </button>
          </div>
        </div>

        {/* Search Input Bar */}
        <div className="relative pt-2 border-t border-slate-800">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Type fast: 'server', 'cluster', 'payload'..."
            className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          {isPending && (
            <div className="absolute right-3 top-5 flex items-center gap-2 text-xs font-mono text-amber-400">
              <Clock className="w-3.5 h-3.5 animate-spin" />
              <span>Transition Pending...</span>
            </div>
          )}
        </div>
      </div>

      {/* Grid Matrix Visualizer */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-mono font-bold text-slate-400">
            Filter Results: {filteredItems.length} Matched Elements
          </span>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
            useConcurrent ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' : 'bg-rose-950 text-rose-300 border border-rose-800'
          }`}>
            {useConcurrent ? 'Concurrent Mode: Yielding to main thread' : 'Blocking Mode: Keystrokes frozen'}
          </span>
        </div>

        <div className="h-60 overflow-y-auto p-2 rounded-xl bg-slate-950 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-2 rounded-lg bg-slate-900/80 border border-slate-800/80 text-[11px] font-mono text-slate-300 truncate text-center"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

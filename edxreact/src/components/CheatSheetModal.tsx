import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, BookOpen, Check, Layers, Cpu, Compass, Zap, Sparkles } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'decisionTree' | 'hooksMatrix' | 'concurrent'>('decisionTree');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="fixed inset-0" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative z-10 w-full max-w-4xl rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-100">React Architecture Cheatsheet</h3>
              <p className="text-xs text-slate-400">Production Decision Trees, Hook Matrix, & Concurrent Patterns</p>
            </div>
          </div>
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 p-3 border-b border-slate-800 bg-slate-950/60 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveTab('decisionTree');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'decisionTree' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            1. "Which Hook Should I Use?" Decision Tree
          </button>
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveTab('hooksMatrix');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'hooksMatrix' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2. Core Hooks Reference Matrix
          </button>
          <button
            onClick={() => {
              sounds.playSwitch();
              setActiveTab('concurrent');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'concurrent' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            3. React 18 Concurrent Primitives
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-slate-300">
          {activeTab === 'decisionTree' && (
            <div className="space-y-4">
              <h4 className="font-bold text-cyan-400 text-sm">State & Effect Decision Flow:</h4>
              <div className="space-y-3 font-mono">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-cyan-300 font-bold">Q: Does the changing value affect what is painted on screen?</div>
                  <div className="pl-4 text-emerald-400">↳ YES → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">useState</code> (or useReducer for complex FSMs).</div>
                  <div className="pl-4 text-amber-400">↳ NO (Timer ID, DOM ref, silent cache) → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">useRef</code>.</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-cyan-300 font-bold">Q: Do you need to synchronize with an external system (API, WebSocket, Window listener)?</div>
                  <div className="pl-4 text-emerald-400">↳ After Paint (Non-blocking) → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">useEffect</code> with cleanup.</div>
                  <div className="pl-4 text-amber-400">↳ Before Paint (Measuring DOM, preventing visual flicker) → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">useLayoutEffect</code>.</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-cyan-300 font-bold">Q: Where should I put my state? (Context vs Zustand vs Redux vs TanStack Query)</div>
                  <div className="pl-4 text-emerald-400">↳ Remote API data / Server Caching → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">TanStack Query</code> (SWR, deduplication, cache keys).</div>
                  <div className="pl-4 text-cyan-400">↳ Frequent global client state (Cart, User session) → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">Zustand</code> (selector-based, 0 extra renders).</div>
                  <div className="pl-4 text-purple-400">↳ Enterprise team with strict action auditing & time-travel → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">Redux Toolkit</code>.</div>
                  <div className="pl-4 text-amber-400">↳ Infrequent app-wide config (Dark theme, locale) → Use <code className="text-white bg-slate-800 px-1 py-0.5 rounded">Context API</code>.</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hooksMatrix' && (
            <div className="space-y-4">
              <h4 className="font-bold text-cyan-400 text-sm">Standard React Hooks Matrix</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-[11px]">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2 px-3">Hook</th>
                      <th className="py-2 px-3">Purpose</th>
                      <th className="py-2 px-3">Triggers Re-render?</th>
                      <th className="py-2 px-3">Execution Timing</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-cyan-400">useState</td>
                      <td className="py-2.5 px-3 text-slate-300">Local component state snapshot</td>
                      <td className="py-2.5 px-3 text-emerald-400">Yes (batched in R18)</td>
                      <td className="py-2.5 px-3 text-slate-400">Render phase</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-indigo-400">useReducer</td>
                      <td className="py-2.5 px-3 text-slate-300">FSM transitions & complex state</td>
                      <td className="py-2.5 px-3 text-emerald-400">Yes</td>
                      <td className="py-2.5 px-3 text-slate-400">Render phase</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-emerald-400">useEffect</td>
                      <td className="py-2.5 px-3 text-slate-300">External side effects & teardowns</td>
                      <td className="py-2.5 px-3 text-slate-400">No (unless setter called)</td>
                      <td className="py-2.5 px-3 text-amber-400">After Paint (Async)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-amber-400">useLayoutEffect</td>
                      <td className="py-2.5 px-3 text-slate-300">DOM measurement & flicker elimination</td>
                      <td className="py-2.5 px-3 text-slate-400">No (unless setter called)</td>
                      <td className="py-2.5 px-3 text-rose-400">Before Paint (Sync)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-purple-400">useRef</td>
                      <td className="py-2.5 px-3 text-slate-300">DOM node access & silent container</td>
                      <td className="py-2.5 px-3 text-rose-400 font-bold">Never</td>
                      <td className="py-2.5 px-3 text-slate-400">Immediate mutation</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-pink-400">useMemo</td>
                      <td className="py-2.5 px-3 text-slate-300">Caches heavy calculation result</td>
                      <td className="py-2.5 px-3 text-slate-400">No</td>
                      <td className="py-2.5 px-3 text-slate-400">During Render</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-cyan-400">useActionState</td>
                      <td className="py-2.5 px-3 text-slate-300">Async form actions & pending state (R19)</td>
                      <td className="py-2.5 px-3 text-emerald-400">Yes</td>
                      <td className="py-2.5 px-3 text-slate-400">Action dispatch</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-purple-400">useOptimistic</td>
                      <td className="py-2.5 px-3 text-slate-300">Instant UI with auto rollback (R19)</td>
                      <td className="py-2.5 px-3 text-emerald-400">Yes</td>
                      <td className="py-2.5 px-3 text-slate-400">Transition phase</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-bold text-emerald-400">use(Promise)</td>
                      <td className="py-2.5 px-3 text-slate-300">Unwraps promises/context in conditionals (R19)</td>
                      <td className="py-2.5 px-3 text-slate-400">Suspends component</td>
                      <td className="py-2.5 px-3 text-slate-400">Render phase</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'concurrent' && (
            <div className="space-y-4">
              <h4 className="font-bold text-cyan-400 text-sm">React 18 Concurrent Primitives</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-cyan-400 font-bold font-mono">useTransition()</div>
                  <p className="text-xs text-slate-300">
                    Marks an update as a non-urgent transition. Yields to user keystrokes. Provides <code className="text-amber-400">isPending</code> boolean to render background loading indicators.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-purple-400 font-bold font-mono">useDeferredValue(val)</div>
                  <p className="text-xs text-slate-300">
                    Defers updating a value until urgent renders finish. Ideal when you receive a value via props that cannot be wrapped in startTransition.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-emerald-400 font-bold font-mono">&lt;Suspense fallback=...&gt;</div>
                  <p className="text-xs text-slate-300">
                    Coordinates loading states declaratively for async data and lazy loaded components.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-cyan-400 font-bold font-mono">useActionState() (React 19)</div>
                  <p className="text-xs text-slate-300">
                    Replaces manual onSubmit and isLoading state. Handles form actions, isPending, and returned server state natively.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="text-pink-400 font-bold font-mono">useOptimistic() (React 19)</div>
                  <p className="text-xs text-slate-300">
                    Renders instant user updates immediately and rolls back automatically if background server sync fails.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="px-4 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs"
          >
            Close Reference
          </button>
        </div>
      </motion.div>
    </div>
  );
};

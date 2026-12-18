import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Shuffle, Plus, Trash2, ArrowRight, Layers, Eye } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface ListItem {
  id: number;
  text: string;
  category: string;
}

export const TransitionAnimationDemo: React.FC = () => {
  // Mode toggle for <Transition>
  const [transitionMode, setTransitionMode] = useState<'out-in' | 'default'>('out-in');
  const [activeTab, setActiveTab] = useState<'A' | 'B'>('A');

  // <TransitionGroup> state for FLIP demo
  const [items, setItems] = useState<ListItem[]>([
    { id: 1, text: 'Inspect Proxy targetMap WeakMap', category: 'Reactivity' },
    { id: 2, text: 'Verify defineModel bidirectional sync', category: 'Macros' },
    { id: 3, text: 'Enforce defineExpose component contracts', category: 'Architecture' },
    { id: 4, text: 'Compile Vapor Mode template operations', category: 'Vapor 3.6+' },
  ]);

  const [nextId, setNextId] = useState(5);

  const handleShuffle = () => {
    sounds.playSwitch();
    setItems(prev => [...prev].sort(() => Math.random() - 0.5));
  };

  const handleAddItem = () => {
    sounds.playClick();
    const newItems = [
      ...items,
      {
        id: nextId,
        text: `Optimized FLIP item #${nextId}`,
        category: 'Dynamic',
      },
    ];
    setItems(newItems);
    setNextId(n => n + 1);
  };

  const handleRemoveItem = (id: number) => {
    sounds.playClick();
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleToggleTab = () => {
    sounds.playClick();
    setActiveTab(t => (t === 'A' ? 'B' : 'A'));
  };

  return (
    <div className="space-y-6">
      {/* 1. <Transition> with mode="out-in" Lab */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              1. Single Element &amp; View Transitions: &lt;Transition mode="{transitionMode}"&gt;
            </h4>
            <p className="text-xs text-slate-400">
              Observe how <code>mode="out-in"</code> prevents layout jumps by waiting for the departing view to exit completely.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-400">Mode:</span>
            <button
              onClick={() => {
                sounds.playClick();
                setTransitionMode('out-in');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                transitionMode === 'out-in'
                  ? 'bg-emerald-600 text-slate-950 shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              out-in (Recommended)
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setTransitionMode('default');
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                transitionMode === 'default'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              default (Simultaneous)
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handleToggleTab}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95 flex items-center gap-1.5"
          >
            <span>Toggle Active View (Current: View {activeTab})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <span className="text-[11px] font-mono text-slate-400">
            CSS Classes: <code className="text-emerald-400">v-enter-active</code>, <code className="text-teal-400">v-leave-active</code>
          </span>
        </div>

        {/* View Transition Stage */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 min-h-[140px] flex items-center justify-center overflow-hidden">
          <AnimatePresence mode={transitionMode === 'out-in' ? 'wait' : 'sync'}>
            {activeTab === 'A' ? (
              <motion.div
                key="viewA"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="w-full max-w-md p-4 rounded-xl bg-gradient-to-br from-emerald-950/60 to-slate-900 border border-emerald-500/40 text-center space-y-1 shadow-lg"
              >
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  Active View A
                </div>
                <div className="text-sm font-bold text-white">Dashboard Overview Dashboard</div>
                <p className="text-xs text-slate-400">
                  Rendered with clean CSS transforms. When mode="out-in" is active, this view exits before View B mounts.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="viewB"
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="w-full max-w-md p-4 rounded-xl bg-gradient-to-br from-teal-950/60 to-slate-900 border border-teal-500/40 text-center space-y-1 shadow-lg"
              >
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400">
                  Active View B
                </div>
                <div className="text-sm font-bold text-white">Security &amp; Compliance Audit</div>
                <p className="text-xs text-slate-400">
                  Clean entry without visual stutter or double-element layout displacement.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. <TransitionGroup> FLIP List Animation Lab */}
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              2. Dynamic List Reordering: &lt;TransitionGroup&gt; with FLIP .list-move
            </h4>
            <p className="text-xs text-slate-400">
              Click <strong>Shuffle</strong> to witness the FLIP (First, Last, Invert, Play) algorithm smoothly gliding items to new coordinates.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShuffle}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Shuffle (FLIP)</span>
            </button>
            <button
              onClick={handleAddItem}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 border border-slate-700"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-400" />
              <span>Add Item</span>
            </button>
          </div>
        </div>

        {/* List Canvas */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <AnimatePresence>
            {items.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                transition={{
                  layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                  opacity: { duration: 0.25 },
                }}
                className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 flex items-center justify-between gap-3 group transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-mono flex items-center justify-center shrink-0">
                    {item.id}
                  </span>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-slate-200 truncate block">
                      {item.text}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400/80">
                      {item.category}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-rose-950/40 transition-colors"
                  title="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Senior Insight */}
        <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2 font-mono">
          <Eye className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Senior Insight: <code>.list-move &#123; transition: transform 0.4s ease; &#125;</code> triggers GPU-accelerated CSS transforms so the browser never incurs expensive layout recalculation during list reflows.
          </span>
        </div>
      </div>
    </div>
  );
};

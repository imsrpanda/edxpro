import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Plus, Trash2, ArrowUpDown, Shuffle, AlertCircle, CheckCircle2, Box } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface WarehouseItem {
  id: string;
  name: string;
  sku: string;
  category: 'ELECTRONICS' | 'LOGISTICS' | 'PRIORITY';
}

export const ModernControlFlowDemo: React.FC = () => {
  const [items, setItems] = useState<WarehouseItem[]>([
    { id: 'PKG-101', name: 'Quantum Processor Box', sku: 'QP-90', category: 'PRIORITY' },
    { id: 'PKG-102', name: 'Optical Fiber Spool', sku: 'OF-44', category: 'ELECTRONICS' },
    { id: 'PKG-103', name: 'Hydraulic Actuator Unit', sku: 'HA-12', category: 'LOGISTICS' },
    { id: 'PKG-104', name: 'Cybernetic Sensor Array', sku: 'CS-88', category: 'PRIORITY' },
  ]);

  const [trackingEnabled, setTrackingEnabled] = useState<boolean>(true);
  const [lastAction, setLastAction] = useState<string>('System initialized');
  const [recreatedNodeCount, setRecreatedNodeCount] = useState<number>(0);

  const addItem = () => {
    sounds.playClick();
    const newId = `PKG-${Math.floor(100 + Math.random() * 900)}`;
    const newItem: WarehouseItem = {
      id: newId,
      name: `Automated Drone Pod ${newId}`,
      sku: `DP-${Math.floor(10 + Math.random() * 80)}`,
      category: Math.random() > 0.5 ? 'PRIORITY' : 'ELECTRONICS',
    };
    setItems(prev => [newItem, ...prev]);
    setLastAction(`Added ${newId} at index 0`);
    if (!trackingEnabled) {
      setRecreatedNodeCount(prev => prev + items.length + 1);
    }
  };

  const removeItem = (id: string) => {
    sounds.playClick();
    setItems(prev => prev.filter(i => i.id !== id));
    setLastAction(`Removed ${id}`);
    if (!trackingEnabled) {
      setRecreatedNodeCount(prev => prev + items.length - 1);
    }
  };

  const reverseItems = () => {
    sounds.playSwitch();
    setItems(prev => [...prev].reverse());
    setLastAction('Reversed array order');
    if (!trackingEnabled) {
      setRecreatedNodeCount(prev => prev + items.length);
      sounds.playError();
    } else {
      sounds.playSuccess();
    }
  };

  const clearAll = () => {
    sounds.playSwitch();
    setItems([]);
    setLastAction('Cleared inventory (@empty block active)');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-rose-500" /> Control Flow: @if, @for & @switch Simulator
          </h3>
          <p className="text-xs text-slate-400">
            Witness how Angular 17's compiler-level <code className="text-rose-300">track item.id</code> prevents expensive DOM destructions.
          </p>
        </div>
        <button
          onClick={() => {
            sounds.playSwitch();
            setTrackingEnabled(t => !t);
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
            trackingEnabled 
              ? 'bg-emerald-950 text-emerald-400 border-emerald-500/40 shadow-lg shadow-emerald-950/30' 
              : 'bg-rose-950 text-rose-400 border-rose-500/40 animate-pulse'
          }`}
        >
          {trackingEnabled ? '✓ Track: track item.id (60 FPS)' : '⚠ Track: None (Laggy DOM Re-creation)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Interactive Warehouse Conveyor */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Live Conveyor Belt ({items.length} items)
            </span>
            <div className="flex gap-2">
              <button
                onClick={addItem}
                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1 transition-all"
              >
                <Plus className="w-3.5 h-3.5" /> + Insert Top
              </button>
              <button
                onClick={reverseItems}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1 transition-all"
              >
                <ArrowUpDown className="w-3.5 h-3.5" /> Reverse
              </button>
              <button
                onClick={clearAll}
                className="px-2 py-1 rounded-lg bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-rose-400 text-xs border border-slate-800 transition-all"
                title="Clear all to see @empty"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2.5 min-h-[220px]">
            {items.length > 0 ? (
              <AnimatePresence>
                {items.map((item, index) => (
                  <motion.div
                    key={trackingEnabled ? item.id : Math.random()}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                      trackingEnabled 
                        ? 'bg-slate-950 border-slate-800 hover:border-slate-700' 
                        : 'bg-rose-950/20 border-rose-500/40 animate-pulse'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-mono flex items-center justify-center text-slate-400">
                        {index + 1}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                          <Box className="w-3.5 h-3.5 text-rose-400" /> {item.name}
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">ID: {item.id} • SKU: {item.sku}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* @switch Demonstration */}
                      {item.category === 'PRIORITY' ? (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-950 border border-rose-500/40 text-rose-300">
                          @case('PRIORITY')
                        </span>
                      ) : item.category === 'ELECTRONICS' ? (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/40 text-cyan-300">
                          @case('ELECTRONICS')
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-400">
                          @default
                        </span>
                      )}

                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              /* Built-in @empty demonstration */
              <div className="p-8 rounded-xl bg-slate-950 border border-dashed border-slate-800 text-center space-y-2">
                <div className="text-3xl">📦</div>
                <div className="text-sm font-bold text-slate-300">
                  @empty &#123; Conveyor Belt is Clean &#125;
                </div>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  No items left in queue! Built-in @empty cleanly handles zero-item iterables without extra conditional wrappers.
                </p>
                <button
                  onClick={addItem}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold"
                >
                  Load Fresh Crates
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: DOM Mutation Telemetry */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Reconciliation & Tracking Telemetry
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Active Template Syntax:</span>
              <span className="text-rose-400 font-bold">@for (item of items(); track item.id)</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">Tracking Strategy:</span>
              <span className={`font-bold ${trackingEnabled ? 'text-emerald-400' : 'text-rose-400'}`}>
                {trackingEnabled ? 'Identity (item.id)' : 'None (Total DOM Rebuild)'}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">Wasted DOM Recreations:</span>
              <span className={`font-bold ${recreatedNodeCount === 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {trackingEnabled ? '0 nodes (Surgical DOM moves)' : `${recreatedNodeCount} nodes destroyed & rebuilt`}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">Last Trigger:</span>
              <span className="text-cyan-400 text-[11px] truncate max-w-[200px]">{lastAction}</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-1.5">
            <strong className="text-slate-200 block font-semibold">Why this matters:</strong>
            <p>
              When a user reverses or sorts a 1,000-row table, <code className="text-rose-300">track item.id</code> tells the browser to simply rearrange the existing DOM node pointers in memory. Without it, the browser tears down 1,000 DOM elements and rebuilds 1,000 new elements, causing frame drops and scroll resets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

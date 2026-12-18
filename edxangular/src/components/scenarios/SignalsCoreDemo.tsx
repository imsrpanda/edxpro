import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Plus, Minus, Tag, RefreshCw, Cpu, Activity, Database } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const SignalsCoreDemo: React.FC = () => {
  // 1. Writable Signals (State)
  const [quantity, setQuantity] = useState<number>(3);
  const [unitPrice, setUnitPrice] = useState<number>(45);
  const [discountPercent, setDiscountPercent] = useState<number>(10);

  // Telemetry: track computation counts to demonstrate memoization
  const [computationStats, setComputationStats] = useState({
    subtotalCalculations: 1,
    grandTotalCalculations: 1,
    effectExecutions: 1,
  });

  const [auditLog, setAuditLog] = useState<string[]>([
    'Effect initialized: Grand Total is $133.65',
  ]);

  const [activePulse, setActivePulse] = useState<string | null>(null);

  // Derived Values (Computed)
  const subtotal = quantity * unitPrice;
  const discountAmount = +(subtotal * (discountPercent / 100)).toFixed(2);
  const tax = +((subtotal - discountAmount) * 0.08).toFixed(2);
  const grandTotal = +(subtotal - discountAmount + tax).toFixed(2);

  const triggerPulse = (source: string) => {
    setActivePulse(source);
    setTimeout(() => setActivePulse(null), 700);
  };

  const handleUpdateQuantity = (delta: number) => {
    sounds.playClick();
    const next = Math.max(1, quantity + delta);
    setQuantity(next);
    triggerPulse('quantity');

    setComputationStats(prev => ({
      ...prev,
      subtotalCalculations: prev.subtotalCalculations + 1,
      grandTotalCalculations: prev.grandTotalCalculations + 1,
      effectExecutions: prev.effectExecutions + 1,
    }));

    const nextSub = next * unitPrice;
    const nextDisc = +(nextSub * (discountPercent / 100)).toFixed(2);
    const nextTax = +((nextSub - nextDisc) * 0.08).toFixed(2);
    const nextTotal = +(nextSub - nextDisc + nextTax).toFixed(2);

    setAuditLog(prev => [
      `effect() tick: quantity -> ${next}. Recalculated total: $${nextTotal}`,
      ...prev.slice(0, 4)
    ]);
  };

  const handleUpdatePrice = (delta: number) => {
    sounds.playClick();
    const next = Math.max(10, unitPrice + delta);
    setUnitPrice(next);
    triggerPulse('unitPrice');

    setComputationStats(prev => ({
      ...prev,
      subtotalCalculations: prev.subtotalCalculations + 1,
      grandTotalCalculations: prev.grandTotalCalculations + 1,
      effectExecutions: prev.effectExecutions + 1,
    }));

    setAuditLog(prev => [
      `effect() tick: unitPrice -> $${next}`,
      ...prev.slice(0, 4)
    ]);
  };

  const handleApplyPromo = (percent: number) => {
    sounds.playSuccess();
    setDiscountPercent(percent);
    triggerPulse('discount');

    setComputationStats(prev => ({
      ...prev,
      grandTotalCalculations: prev.grandTotalCalculations + 1,
      effectExecutions: prev.effectExecutions + 1,
    }));

    setAuditLog(prev => [
      `effect() tick: promo applied (${percent}%)`,
      ...prev.slice(0, 4)
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Zap className="w-5 h-5 text-rose-500" /> Reactive Signals Graph & Memoization Engine
          </h3>
          <p className="text-xs text-slate-400">
            Mutate writable signals below and observe electric dependency pulses updating computed signals without tree sweeps.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
          <Activity className="w-3.5 h-3.5" /> Push-Pull Glitch-Free
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Column 1: Writable Signals */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold flex items-center gap-1.5">
              <Database className="w-4 h-4" /> 1. Writable Signals
            </span>
            <span className="text-[10px] font-mono bg-rose-950 text-rose-300 px-2 py-0.5 rounded border border-rose-500/30">
              signal(val)
            </span>
          </div>

          {/* Quantity Signal Box */}
          <div className={`p-4 rounded-xl border transition-all ${
            activePulse === 'quantity' ? 'bg-rose-950/30 border-rose-500 shadow-lg shadow-rose-950/50' : 'bg-slate-950 border-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-slate-300 font-mono">quantity = signal({quantity})</span>
              <span className="text-base font-bold text-rose-400">{quantity}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => handleUpdateQuantity(-1)}
                className="flex-1 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700 flex items-center justify-center gap-1"
              >
                <Minus className="w-3 h-3" /> Decrement
              </button>
              <button
                onClick={() => handleUpdateQuantity(1)}
                className="flex-1 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center justify-center gap-1"
              >
                <Plus className="w-3 h-3" /> Increment
              </button>
            </div>
          </div>

          {/* Unit Price Signal Box */}
          <div className={`p-4 rounded-xl border transition-all ${
            activePulse === 'unitPrice' ? 'bg-rose-950/30 border-rose-500 shadow-lg shadow-rose-950/50' : 'bg-slate-950 border-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-slate-300 font-mono">unitPrice = signal({unitPrice})</span>
              <span className="text-base font-bold text-rose-400">${unitPrice}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => handleUpdatePrice(-5)}
                className="flex-1 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-700"
              >
                -$5
              </button>
              <button
                onClick={() => handleUpdatePrice(5)}
                className="flex-1 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700"
              >
                +$5
              </button>
            </div>
          </div>

          {/* Discount Percentage Box */}
          <div className={`p-4 rounded-xl border transition-all ${
            activePulse === 'discount' ? 'bg-rose-950/30 border-rose-500 shadow-lg shadow-rose-950/50' : 'bg-slate-950 border-slate-800'
          }`}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-slate-300 font-mono">discount = signal({discountPercent}%)</span>
              <span className="text-base font-bold text-amber-400">{discountPercent}%</span>
            </div>
            <div className="flex gap-1.5 pt-2">
              {[0, 10, 25].map(p => (
                <button
                  key={p}
                  onClick={() => handleApplyPromo(p)}
                  className={`flex-1 py-1 rounded text-xs font-mono font-bold transition-all ${
                    discountPercent === p ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {p}% Off
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Computed Derived Signals */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-1.5">
              <Cpu className="w-4 h-4" /> 2. Computed (Memoized)
            </span>
            <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">
              computed(() =&gt; fn)
            </span>
          </div>

          {/* Subtotal Computed */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">subtotal:</span>
              <span className="text-cyan-400 font-bold">${subtotal}</span>
            </div>
            <div className="text-[11px] text-slate-500 font-mono">
              formula: quantity() * unitPrice()
            </div>
            <div className="text-[10px] text-emerald-400 pt-1">
              Evaluated: {computationStats.subtotalCalculations} times (Cached)
            </div>
          </div>

          {/* Discount & Tax */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-400">discounted savings:</span>
              <span className="text-amber-400 font-bold">-${discountAmount}</span>
            </div>
            <div className="flex justify-between text-xs font-mono pt-1">
              <span className="text-slate-400">sales tax (8%):</span>
              <span className="text-slate-300 font-bold">+${tax}</span>
            </div>
          </div>

          {/* Grand Total Computed */}
          <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/40 space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-cyan-300">grandTotal():</span>
              <span className="text-2xl font-black text-cyan-400 font-mono">${grandTotal}</span>
            </div>
            <div className="text-[10px] text-slate-400 font-mono pt-1">
              ↳ Memoized: Only re-evaluates when dependencies change!
            </div>
          </div>
        </div>

        {/* Column 3: Side-Effects & Audit Log */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-1.5">
              <Activity className="w-4 h-4" /> 3. Side-Effect Consumer
            </span>
            <span className="text-[10px] font-mono bg-purple-950 text-purple-300 px-2 py-0.5 rounded border border-purple-500/30">
              effect(() =&gt; fn)
            </span>
          </div>

          <p className="text-xs text-slate-400">
            Angular's <code className="text-purple-300">effect()</code> monitors the reactive graph and triggers side-effects (e.g. logging, API calls, canvas) without manual subscriptions.
          </p>

          <div className="space-y-2 font-mono text-[11px]">
            <span className="text-slate-500 uppercase text-[10px]">Active Stream Log:</span>
            {auditLog.map((log, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300"
              >
                {log}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

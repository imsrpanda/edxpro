import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Zap, AlertTriangle, CheckCircle2, ShoppingCart, Search, RefreshCw, Flame } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
}

const inventory: Product[] = [
  { id: 'p1', name: 'Quantum Processor M1', category: 'Hardware', price: 899 },
  { id: 'p2', name: 'Neural Cyberlink Cable', category: 'Cables', price: 49 },
  { id: 'p3', name: 'Holographic HUD Visor', category: 'Wearables', price: 349 },
  { id: 'p4', name: 'Fusion Battery Cell 5000', category: 'Hardware', price: 129 },
  { id: 'p5', name: 'Encrypted Solid-State Key', category: 'Storage', price: 79 },
];

export const YouMightNotNeedAnEffect: React.FC = () => {
  const [mode, setMode] = useState<'antiPattern' | 'idiomatic'>('antiPattern');
  const [query, setQuery] = useState<string>('');
  const [cart, setCart] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: 'p1', name: 'Quantum Processor M1', price: 899, qty: 1 },
  ]);

  // Anti-pattern redundant states
  const [redundantFiltered, setRedundantFiltered] = useState<Product[]>(inventory);
  const [redundantTotal, setRedundantTotal] = useState<number>(899);

  // Render counters
  const renderCountRef = useRef(1);
  renderCountRef.current += 1;

  // ❌ ANTI-PATTERN: Syncing state using useEffect!
  useEffect(() => {
    if (mode === 'antiPattern') {
      // Causes extra re-render!
      const filtered = inventory.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
      setRedundantFiltered(filtered);

      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      setRedundantTotal(total);
      sounds.playRenderPop();
    }
  }, [query, cart, mode]);

  // ✅ IDIOMATIC: Derived directly during render! Zero extra renders!
  const idiomaticFiltered = inventory.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  const idiomaticTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const activeFiltered = mode === 'antiPattern' ? redundantFiltered : idiomaticFiltered;
  const activeTotal = mode === 'antiPattern' ? redundantTotal : idiomaticTotal;

  const handleAddToCart = (product: Product) => {
    sounds.playClick();
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" /> "You Might Not Need an Effect" Laboratory
            </h4>
            <p className="text-xs text-slate-400">
              Calculate derived data during render! Storing calculated values in state with <code className="text-cyan-300">useEffect</code> causes double-renders and stale flash bugs.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setMode('antiPattern');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                mode === 'antiPattern' ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ❌ Chained useEffect Anti-Pattern
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setMode('idiomatic');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                mode === 'idiomatic' ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ✅ Render-time Derived State
            </button>
          </div>
        </div>

        {/* Search input */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={e => {
                sounds.playClick();
                setQuery(e.target.value);
              }}
              placeholder="Search components (e.g. 'Quantum', 'HUD')..."
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs flex items-center gap-2">
            <RefreshCw className="w-3 h-3 text-cyan-400" />
            <span className="text-slate-400">Total Renders:</span>
            <strong className={mode === 'antiPattern' ? 'text-rose-400' : 'text-emerald-400'}>
              {renderCountRef.current}
            </strong>
          </div>
        </div>
      </div>

      {/* Mode Comparison Explanation */}
      {mode === 'antiPattern' ? (
        <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong>Anti-Pattern Flow:</strong>
            <p className="text-rose-300/80 leading-relaxed font-mono text-[11px]">
              1. User types keystroke → React renders component with new query.<br />
              2. useEffect detects [query] change → schedules setFilteredItems().<br />
              3. React is forced to re-render a SECOND time just to show filtered items!
            </p>
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong>Idiomatic Derived State Flow:</strong>
            <p className="text-emerald-300/80 leading-relaxed font-mono text-[11px]">
              1. User types keystroke → React renders component.<br />
              2. const filtered = items.filter(...) runs instantly during render.<br />
              3. Exact same calculation, but with ZERO extra re-renders and ZERO state desynchronization!
            </p>
          </div>
        </div>
      )}

      {/* Inventory & Cart View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inventory List */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300">Catalog Results</span>
              <span className="text-[10px] font-mono text-cyan-400">{activeFiltered.length} items</span>
            </div>

            <div className="space-y-2">
              {activeFiltered.map(p => (
                <div
                  key={p.id}
                  className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-200">{p.name}</div>
                    <div className="text-[10px] text-slate-500">{p.category} • ${p.price}</div>
                  </div>
                  <button
                    onClick={() => handleAddToCart(p)}
                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-cyan-300 font-semibold"
                  >
                    + Cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            Derived directly: items.filter(p =&gt; p.name.includes(q))
          </div>
        </div>

        {/* Shopping Cart Summary */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <ShoppingCart className="w-4 h-4 text-emerald-400" /> Active Order Cart
              </span>
              <span className="text-sm font-mono font-bold text-emerald-400">${activeTotal}</span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {cart.map(item => (
                <div
                  key={item.id}
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <span className="text-slate-300">{item.name} (x{item.qty})</span>
                  <span className="text-slate-400 font-mono">${item.price * item.qty}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3 flex justify-between">
            <span>Derived Total: cart.reduce(...)</span>
            <span className="text-emerald-400 font-bold">${activeTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

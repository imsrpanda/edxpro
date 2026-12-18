import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Zap, Clock, RefreshCw, AlertTriangle, CheckCircle2, Layers } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseStateBatching: React.FC = () => {
  // Scenario 1: Snapshot Stale State Counter
  const [snapshotCount, setSnapshotCount] = useState<number>(0);
  const [updaterCount, setUpdaterCount] = useState<number>(0);
  const [queueLog, setQueueLog] = useState<string[]>([]);

  // Scenario 2: React 18 Batching Tester
  const [batchingActive, setBatchingActive] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<number>(0);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [couponApplied, setCouponApplied] = useState<boolean>(false);

  // Render tracker
  const renderCountRef = useRef<number>(1);
  renderCountRef.current += 1;

  // Broken Triple Add: setCount(count + 1)
  const handleBrokenTripleAdd = () => {
    sounds.playClick();
    // All evaluate to snapshot value
    setSnapshotCount(snapshotCount + 1);
    setSnapshotCount(snapshotCount + 1);
    setSnapshotCount(snapshotCount + 1);

    setQueueLog([
      `Snapshot count was: ${snapshotCount}`,
      `Call 1: setCount(${snapshotCount} + 1) -> queues ${snapshotCount + 1}`,
      `Call 2: setCount(${snapshotCount} + 1) -> queues ${snapshotCount + 1}`,
      `Call 3: setCount(${snapshotCount} + 1) -> queues ${snapshotCount + 1}`,
      `Result: Final count only incremented by +1!`,
    ]);
  };

  // Correct Functional Updater: setCount(prev => prev + 1)
  const handleCorrectTripleAdd = () => {
    sounds.playSwitch();
    setUpdaterCount(prev => prev + 1);
    setUpdaterCount(prev => prev + 1);
    setUpdaterCount(prev => prev + 1);

    setQueueLog([
      `Previous count was: ${updaterCount}`,
      `Call 1: setCount(c => c + 1) -> queues fn1`,
      `Call 2: setCount(c => c + 1) -> queues fn2`,
      `Call 3: setCount(c => c + 1) -> queues fn3`,
      `Result: All updater functions chained. Count increased by +3!`,
    ]);
  };

  // Async React 18 Batching Simulation
  const handleAsyncOrder = () => {
    sounds.playClick();
    setBatchingActive(true);

    setTimeout(() => {
      // In React 18, all 3 state updates inside setTimeout are AUTOMATICALLY BATCHED into 1 render!
      setCartItems(prev => prev + 2);
      setTotalPrice(prev => prev + 49.99);
      setCouponApplied(true);
      setBatchingActive(false);
      sounds.playSuccess();
    }, 800);
  };

  const handleReset = () => {
    sounds.playClick();
    setSnapshotCount(0);
    setUpdaterCount(0);
    setCartItems(0);
    setTotalPrice(0);
    setCouponApplied(false);
    setQueueLog(['Reset state to zero.']);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner with Render Counter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyan-400" /> State Snapshot & Automatic Batching Inspector
          </h4>
          <p className="text-xs text-slate-400">
            Witness why <code className="text-cyan-300">count + 1</code> traps developers and how React 18 batches async updates.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-cyan-500/30 flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
            <span className="text-xs font-mono text-slate-300">
              Component Renders: <strong className="text-cyan-400">{renderCountRef.current}</strong>
            </span>
          </div>
          <button
            onClick={handleReset}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Part 1: The Snapshot Trap vs Functional Updaters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Broken Snapshot */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-rose-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> The Snapshot Trap
              </span>
              <span className="text-xs font-mono font-bold text-rose-400 bg-rose-950/60 px-2 py-0.5 rounded border border-rose-800">
                Count: {snapshotCount}
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Calling <code className="text-rose-300">setCount(count + 1)</code> three times in a row.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 font-mono text-xs text-slate-400 border border-slate-800 space-y-1 mb-4">
            <div>setCount(count + 1); // uses snapshot {snapshotCount}</div>
            <div>setCount(count + 1); // uses snapshot {snapshotCount}</div>
            <div>setCount(count + 1); // uses snapshot {snapshotCount}</div>
          </div>

          <button
            onClick={handleBrokenTripleAdd}
            className="w-full py-2.5 px-3 rounded-lg bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/20"
          >
            Execute Triple Add (+1 Bug)
          </button>
        </div>

        {/* Correct Functional Updater */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-emerald-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> Functional Updater Pattern
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                Count: {updaterCount}
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              Calling <code className="text-emerald-300">setCount(c =&gt; c + 1)</code> three times in a row.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-slate-950 font-mono text-xs text-slate-400 border border-slate-800 space-y-1 mb-4">
            <div>setCount(prev =&gt; prev + 1); // queues updater</div>
            <div>setCount(prev =&gt; prev + 1); // queues updater</div>
            <div>setCount(prev =&gt; prev + 1); // queues updater</div>
          </div>

          <button
            onClick={handleCorrectTripleAdd}
            className="w-full py-2.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold transition-all shadow-md shadow-emerald-600/20"
          >
            Execute Triple Add (Correct +3)
          </button>
        </div>
      </div>

      {/* Real-time State Queue Visualizer */}
      {queueLog.length > 0 && (
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1">
          <span className="text-[10px] text-slate-500 uppercase tracking-wider block mb-1">State Queue Telemetry:</span>
          {queueLog.map((log, i) => (
            <div key={i} className="text-slate-300">
              <span className="text-cyan-500">→</span> {log}
            </div>
          ))}
        </div>
      )}

      {/* Part 2: React 18 Async Automatic Batching */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-cyan-500/30 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded bg-cyan-500/10 text-cyan-400">
              <Layers className="w-4 h-4" />
            </span>
            <h4 className="text-sm font-semibold text-cyan-300">React 18 Automatic Batching in Async Code</h4>
          </div>
          <span className="text-[10px] font-mono bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-cyan-800">
            Batching: Enabled
          </span>
        </div>

        <p className="text-xs text-slate-400">
          In React 17, triggering 3 state setters inside an async callback caused 3 separate browser re-renders. In React 18, all updates inside promises, timeouts, and native handlers are batched into exactly ONE render pass.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono text-xs">
          <div>
            <span className="text-slate-500 block text-[10px]">Cart Items</span>
            <span className="text-cyan-400 font-bold text-sm">{cartItems}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">Total Price</span>
            <span className="text-emerald-400 font-bold text-sm">${totalPrice.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">Coupon Status</span>
            <span className={`font-bold text-sm ${couponApplied ? 'text-amber-400' : 'text-slate-600'}`}>
              {couponApplied ? '20% OFF' : 'None'}
            </span>
          </div>
        </div>

        <button
          onClick={handleAsyncOrder}
          disabled={batchingActive}
          className="w-full py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-cyan-500/20"
        >
          {batchingActive ? (
            <>
              <Clock className="w-3.5 h-3.5 animate-spin" /> Simulating Async Order (setTimeout 800ms)...
            </>
          ) : (
            'Trigger Async Triple-State Update (Notice render counter increases by only 1!)'
          )}
        </button>
      </div>
    </div>
  );
};

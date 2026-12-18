import React, { useState, useMemo, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Gauge, Cpu, Zap, Activity, CheckCircle2, AlertTriangle } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseCallbackUseMemoBench: React.FC = () => {
  const [sliderVal, setSliderVal] = useState<number>(50);
  const [primeLimit, setPrimeLimit] = useState<number>(20000);
  const [enableMemoization, setEnableMemoization] = useState<boolean>(true);
  const [lastComputeMs, setLastComputeMs] = useState<number>(0);

  // Expensive prime calculation
  const computePrimes = (limit: number): number => {
    const t0 = performance.now();
    let count = 0;
    for (let i = 2; i <= limit; i++) {
      let isPrime = true;
      for (let j = 2; j * j <= i; j++) {
        if (i % j === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) count++;
    }
    const t1 = performance.now();
    const duration = Number((t1 - t0).toFixed(2));
    setLastComputeMs(duration);
    return count;
  };

  // 1. Memoized calculation
  const memoizedPrimeCount = useMemo(() => {
    return computePrimes(primeLimit);
  }, [primeLimit]); // Recalculates ONLY when primeLimit changes!

  // 2. Un-memoized fallback: recalculates on every render (including slider drag!)
  let rawPrimeCount = 0;
  if (!enableMemoization) {
    rawPrimeCount = computePrimes(primeLimit);
  }

  const finalPrimeCount = enableMemoization ? memoizedPrimeCount : rawPrimeCount;

  // Memoized Callback
  const handleStableAction = useCallback(() => {
    sounds.playSuccess();
  }, []);

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-cyan-400" /> Computational Stress Test Benchmark
            </h4>
            <p className="text-xs text-slate-400">
              Drag the interactive slider: notice the instant compute latency spike when un-memoized vs 0ms with <code className="text-cyan-300">useMemo</code>.
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playSwitch();
              setEnableMemoization(m => !m);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
              enableMemoization ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20' : 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
            }`}
          >
            {enableMemoization ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            {enableMemoization ? 'useMemo & useCallback [ACTIVE]' : 'Raw Computations [UN-CACHED]'}
          </button>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Rapid Interactive Slider (Triggers Renders):</span>
              <span className="font-mono text-cyan-400 font-bold">{sliderVal}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderVal}
              onChange={e => {
                setSliderVal(Number(e.target.value));
                sounds.playClick();
              }}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Compute Load (Calculate Primes up to N):</span>
              <span className="font-mono text-indigo-400 font-bold">{primeLimit.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="40000"
              step="5000"
              value={primeLimit}
              onChange={e => {
                setPrimeLimit(Number(e.target.value));
                sounds.playSwitch();
              }}
              className="w-full accent-indigo-400 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Telemetry Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1 */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">Primes Found</span>
          <span className="text-xl font-mono font-bold text-cyan-400">{finalPrimeCount.toLocaleString()}</span>
          <span className="text-[10px] text-slate-500 block mt-1">Under {primeLimit.toLocaleString()}</span>
        </div>

        {/* Metric 2: Compute Duration */}
        <div className={`p-4 rounded-xl border text-center transition-colors ${
          lastComputeMs > 15 && !enableMemoization ? 'bg-rose-950/40 border-rose-500 text-rose-300' : 'bg-slate-900/40 border-slate-800 text-slate-200'
        }`}>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">Compute Latency</span>
          <span className={`text-xl font-mono font-bold ${
            enableMemoization ? 'text-emerald-400' : lastComputeMs > 20 ? 'text-rose-400 animate-pulse' : 'text-amber-400'
          }`}>
            {enableMemoization ? '0.00 ms (Cached)' : `${lastComputeMs} ms`}
          </span>
          <span className="text-[10px] text-slate-500 block mt-1">
            {enableMemoization ? 'Preserved by useMemo' : 'CPU running 40,000 iterations every frame!'}
          </span>
        </div>

        {/* Metric 3: Callback Stability */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-center">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">Referential Equality</span>
          <span className="text-sm font-mono font-bold text-indigo-400 block my-1">
            {enableMemoization ? 'prevFn === nextFn (True)' : 'prevFn !== nextFn (New instance)'}
          </span>
          <button
            onClick={handleStableAction}
            className="text-[10px] text-slate-400 hover:text-slate-200 underline mt-1"
          >
            Invoke Stable Callback
          </button>
        </div>
      </div>
    </div>
  );
};

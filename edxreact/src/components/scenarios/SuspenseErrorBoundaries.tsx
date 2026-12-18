import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, RefreshCw, Radio, BatteryCharging, AlertTriangle, CheckCircle2, Zap } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const SuspenseErrorBoundaries: React.FC = () => {
  // Simulated async fetching state
  const [loadingSensor, setLoadingSensor] = useState<boolean>(false);
  const [sensorData, setSensorData] = useState<{ pressure: string; methane: string } | null>({
    pressure: '6.1 hPa',
    methane: '14.2 ppb (Elevated)',
  });

  // Simulated crash state
  const [sensorCrashed, setSensorCrashed] = useState<boolean>(false);

  // Module 2 state (remains healthy!)
  const [powerLevel, setPowerLevel] = useState<number>(88);

  const triggerAsyncFetch = () => {
    sounds.playSwitch();
    setLoadingSensor(true);
    setSensorData(null);

    setTimeout(() => {
      setLoadingSensor(false);
      setSensorData({
        pressure: `${(6.0 + Math.random() * 0.4).toFixed(2)} hPa`,
        methane: `${(12 + Math.random() * 5).toFixed(1)} ppb`,
      });
      sounds.playSuccess();
    }, 1500);
  };

  const triggerRadiationCrash = () => {
    sounds.playError();
    setSensorCrashed(true);
  };

  const resetCircuitBreaker = () => {
    sounds.playSwitch();
    setSensorCrashed(false);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-cyan-400" /> Deep Space Telemetry: Circuit Breaker Resilience
            </h4>
            <p className="text-xs text-slate-400">
              Simulate declarative <code className="text-cyan-300">&lt;Suspense&gt;</code> skeletons and test how <code className="text-rose-400">&lt;ErrorBoundary&gt;</code> isolates runtime crashes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={triggerAsyncFetch}
              disabled={loadingSensor || sensorCrashed}
              className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-cyan-600/20"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingSensor ? 'animate-spin' : ''}`} />
              Fetch Satellite Feed (Suspense)
            </button>

            <button
              onClick={triggerRadiationCrash}
              disabled={sensorCrashed}
              className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-rose-600/20"
            >
              <AlertTriangle className="w-3.5 h-3.5" /> Trigger Solar Flare (Crash)
            </button>
          </div>
        </div>
      </div>

      {/* Two Independent Module Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Module 1: Wrapped in Error Boundary + Suspense */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Radio className="w-4 h-4 text-cyan-400" /> &lt;AtmosphericAnalyzer /&gt;
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                Circuit Guarded
              </span>
            </div>

            {/* Error Boundary Catch Fallback */}
            {sensorCrashed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/50 space-y-3"
              >
                <div className="flex items-center gap-2 text-rose-300 text-xs font-bold">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Module Crashed: TypeError: Cannot read property 'telemetry' of undefined</span>
                </div>
                <p className="text-xs text-rose-300/80">
                  The Error Boundary caught this runtime error and isolated the failure. Notice the Power System on the right is still running perfectly!
                </p>
                <button
                  onClick={resetCircuitBreaker}
                  className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-md shadow-rose-600/20"
                >
                  Reset Circuit Breaker (Retry)
                </button>
              </motion.div>
            ) : loadingSensor ? (
              /* Suspense Loading Fallback Skeleton */
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 animate-pulse">
                <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                <div className="h-4 bg-slate-800 rounded w-1/2"></div>
                <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5 pt-1">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Resolving Suspense Promise from Mars...
                </div>
              </div>
            ) : (
              /* Normal Content */
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Surface Pressure:</span>
                  <span className="text-cyan-400 font-bold">{sensorData?.pressure}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Methane Concentration:</span>
                  <span className="text-emerald-400 font-bold">{sensorData?.methane}</span>
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            Guarded by: &lt;ErrorBoundary fallback=&#123;&lt;FallbackUI /&gt;&#125;&gt;
          </div>
        </div>

        {/* Module 2: Independent Sub-system */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-emerald-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <BatteryCharging className="w-4 h-4 text-emerald-400" /> &lt;NuclearPowerArray /&gt;
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                100% Operational
              </span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400">Radioisotope Power:</span>
                <span className="text-emerald-400 font-bold">{powerLevel}% Nominal</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5 p-0.5 border border-slate-800">
                <div
                  className="bg-emerald-400 h-full rounded-full transition-all"
                  style={{ width: `${powerLevel}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-3 flex gap-2">
            <button
              onClick={() => {
                sounds.playClick();
                setPowerLevel(p => Math.min(100, p + 5));
              }}
              className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
            >
              Recharge +5%
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setPowerLevel(p => Math.max(10, p - 5));
              }}
              className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
            >
              Draw Power -5%
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, RefreshCw, Network, Clock, CheckCircle2, Zap, ShieldCheck } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ServerStateTanStack: React.FC = () => {
  const [cacheStatus, setCacheStatus] = useState<'FRESH' | 'STALE' | 'FETCHING'>('FRESH');
  const [cachedData, setCachedData] = useState<{ btcPrice: number; updatedAt: string }>({
    btcPrice: 89450,
    updatedAt: new Date().toLocaleTimeString(),
  });
  const [networkRequestsCount, setNetworkRequestsCount] = useState(1);
  const [cacheHitsCount, setCacheHitsCount] = useState(3);
  const [log, setLog] = useState<string>('Cache initialized with key ["crypto", "BTC"]. Status: FRESH.');

  // Trigger Stale-While-Revalidate on window focus
  const handleWindowFocusSimulate = () => {
    sounds.playSwitch();
    setCacheStatus('FETCHING');
    setCacheHitsCount(h => h + 1);
    setLog('Window focused! Instant cache-hit served to UI (0ms latency). Background revalidation initiated...');

    setTimeout(() => {
      sounds.playSuccess();
      setNetworkRequestsCount(r => r + 1);
      setCachedData({
        btcPrice: Number((89450 + (Math.random() - 0.48) * 200).toFixed(2)),
        updatedAt: new Date().toLocaleTimeString(),
      });
      setCacheStatus('FRESH');
      setLog('Background revalidation complete. Cache updated without UI layout shift.');
    }, 900);
  };

  // Simulate Request Deduplication (3 components mounting at the same time)
  const handleConcurrentMount = () => {
    sounds.playClick();
    setCacheStatus('FETCHING');
    setLog('3 sibling widgets mounted simultaneously requesting ["crypto", "BTC"]...');

    setTimeout(() => {
      sounds.playSuccess();
      // Only 1 network request fired!
      setNetworkRequestsCount(r => r + 1);
      setCacheHitsCount(h => h + 3);
      setCacheStatus('FRESH');
      setLog('Request Deduplication Succeeded: 3 widgets shared 1 single in-flight network promise! 0 duplicate calls.');
    }, 700);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
              Production Architecture
            </span>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" /> Server State Management & TanStack Query Patterns
            </h4>
          </div>
          <p className="text-xs text-slate-400">
            Why raw <code className="text-cyan-300">useEffect(fetch)</code> is an anti-pattern in production apps: master Stale-While-Revalidate, request deduplication, and caching.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-800">
          <button
            onClick={handleWindowFocusSimulate}
            className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition-all shadow-md shadow-cyan-600/20"
          >
            Simulate Window Focus (Stale-While-Revalidate)
          </button>
          <button
            onClick={handleConcurrentMount}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold transition-all"
          >
            Simulate 3 Concurrent Component Mounts (Deduplication)
          </button>
        </div>
      </div>

      {/* Cache Diagnostics Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-center font-mono">
          <span className="text-[10px] text-slate-500 block mb-1">Cache Query Key</span>
          <span className="text-xs font-bold text-cyan-400">["crypto", "BTC"]</span>
          <span className={`text-[10px] block mt-1 font-bold ${
            cacheStatus === 'FETCHING' ? 'text-amber-400 animate-pulse' : 'text-emerald-400'
          }`}>
            Status: {cacheStatus}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/40 border border-emerald-500/40 text-center font-mono">
          <span className="text-[10px] text-emerald-400 block mb-1">Cache Hits (Instant 0ms)</span>
          <span className="text-xl font-bold text-emerald-300">{cacheHitsCount} Reads</span>
          <span className="text-[10px] text-slate-500 block mt-1">Zero latency served</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-center font-mono">
          <span className="text-[10px] text-slate-500 block mb-1">HTTP Network Calls</span>
          <span className="text-xl font-bold text-cyan-400">{networkRequestsCount} Requests</span>
          <span className="text-[10px] text-slate-500 block mt-1">Deduplicated in flight</span>
        </div>
      </div>

      {/* Market Display & Log */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Terminal Display */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300">Live Crypto Asset Terminal</span>
              <span className="text-[10px] font-mono text-cyan-400">BTC/USD Feed</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-mono">Asset Price:</span>
                <span className="text-2xl font-mono font-bold text-emerald-400">
                  ${cachedData.btcPrice.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] font-mono text-slate-500">
                <span>Last Revalidated:</span>
                <span>{cachedData.updatedAt}</span>
              </div>
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            UI never flashes a blank loading skeleton when stale data is present.
          </div>
        </div>

        {/* Telemetry Log */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold text-slate-300 block mb-3">
              TanStack Cache Protocol Log:
            </span>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 min-h-[90px] flex items-center">
              {log}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            Core Philosophy: Separate Client UI State (useState) from Server Cache State.
          </div>
        </div>
      </div>
    </div>
  );
};

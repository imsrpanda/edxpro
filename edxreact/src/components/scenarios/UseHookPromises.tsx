import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Radio, CheckCircle2, RefreshCw, Cpu, Layers, ArrowRight } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseHookPromises: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'useHook' | 'oldWaterfall'>('useHook');
  const [isResolving, setIsResolving] = useState(false);
  const [resolvedPayload, setResolvedPayload] = useState<{ id: string; speed: string; temp: string } | null>(null);

  const handleFetch = () => {
    sounds.playSwitch();
    setIsResolving(true);
    setResolvedPayload(null);

    // Simulate promise resolution
    setTimeout(() => {
      setIsResolving(false);
      setResolvedPayload({
        id: 'JWST-DEEP-FIELD-42',
        speed: '28,400 km/h',
        temp: '38.5 Kelvin (-234°C)',
      });
      sounds.playLevelUp();
    }, 1100);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
                React 19 Core
              </span>
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> The `use()` API: Unwrapping Promises & Context
              </h4>
            </div>
            <p className="text-xs text-slate-400">
              Unlike all other React hooks, <code className="text-cyan-300">use(promise)</code> can be called <strong>inside loops and conditional if statements</strong>!
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('useHook');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'useHook' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              React 19 use(promise)
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setActiveTab('oldWaterfall');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'oldWaterfall' ? 'bg-slate-800 text-slate-200' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Old useEffect Waterfall
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={handleFetch}
            disabled={isResolving}
            className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-cyan-500/20"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isResolving ? 'animate-spin' : ''}`} />
            {isResolving ? 'Streaming Promise (Suspense active)...' : 'Resolve Telemetry Promise'}
          </button>

          <span className="text-xs font-mono text-slate-400">
            Status: <strong className={resolvedPayload ? 'text-emerald-400' : 'text-amber-400'}>{resolvedPayload ? 'Resolved' : 'Pending / Idle'}</strong>
          </span>
        </div>
      </div>

      {/* Code Comparison Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* React 19 Paradigm */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-cyan-500/40 flex flex-col justify-between shadow-lg shadow-cyan-950/20">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-cyan-400">React 19 use(telemetryPromise)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                Declarative
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-slate-300 space-y-1.5 border border-slate-800 mb-4 overflow-x-auto">
              <div className="text-slate-500">// Can be called inside an if statement!</div>
              <div>function SatelliteFeed(&#123; promise, show &#125;) &#123;</div>
              <div className="pl-4 text-pink-400">if (!show) return &lt;Idle /&gt;;</div>
              <div className="pl-4 text-emerald-400 font-semibold">// Suspends cleanly via Suspense:</div>
              <div className="pl-4 text-cyan-300">const data = use(promise);</div>
              <div className="pl-4 text-slate-300">return &lt;Display telemetry=&#123;data&#125; /&gt;;</div>
              <div>&#125;</div>
            </div>

            {/* Resolved Content or Skeleton */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 min-h-[120px] flex flex-col justify-center">
              {isResolving ? (
                <div className="text-center space-y-2">
                  <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto" />
                  <span className="text-xs font-mono text-cyan-400 block">&lt;Suspense fallback&gt; Streaming bytes...</span>
                </div>
              ) : resolvedPayload ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-1.5 font-mono text-xs"
                >
                  <div className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> {resolvedPayload.id}
                  </div>
                  <div className="text-slate-300">Orbital Velocity: {resolvedPayload.speed}</div>
                  <div className="text-slate-300">Mirror Temperature: {resolvedPayload.temp}</div>
                </motion.div>
              ) : (
                <span className="text-xs text-slate-500 italic text-center">Click 'Resolve Telemetry Promise' above.</span>
              )}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            Zero useState, zero useEffect, zero manual loading flags.
          </div>
        </div>

        {/* Legacy useEffect Waterfall */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-400">Legacy Pattern (Waterfalls)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                Imperative
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 font-mono text-xs text-slate-400 space-y-1 border border-slate-800 mb-4 overflow-x-auto">
              <div className="text-slate-500">// 15 lines of boilerplate:</div>
              <div>const [data, setData] = useState(null);</div>
              <div>const [loading, setLoading] = useState(true);</div>
              <div>useEffect(() =&gt; &#123;</div>
              <div className="pl-4">let active = true;</div>
              <div className="pl-4">fetch().then(d =&gt; &#123;</div>
              <div className="pl-8">if (active) &#123; setData(d); setLoading(false); &#125;</div>
              <div className="pl-4">&#125;);</div>
              <div className="pl-4">return () =&gt; &#123; active = false; &#125;;</div>
              <div>&#125;, []);</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-2">
              <div className="text-rose-400 font-semibold">Drawbacks of the Legacy Waterfall:</div>
              <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-400">
                <li>Component must mount and render once with empty data before starting fetch</li>
                <li>Child components cannot start fetching until parent finishes (waterfall lag)</li>
                <li>Requires manual cancellation variables to prevent race conditions</li>
              </ul>
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            use() brings streaming Suspense power directly into component render functions.
          </div>
        </div>
      </div>
    </div>
  );
};

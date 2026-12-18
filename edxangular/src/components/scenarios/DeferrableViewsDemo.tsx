import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Route, Eye, MousePointer, Hand, AlertTriangle, CheckCircle2, RotateCcw, DownloadCloud } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const DeferrableViewsDemo: React.FC = () => {
  const [triggerType, setTriggerType] = useState<'viewport' | 'hover' | 'interaction'>('viewport');
  const [deferState, setDeferState] = useState<'placeholder' | 'loading' | 'loaded' | 'error'>('placeholder');
  const [simulatedScroll, setSimulatedScroll] = useState<number>(0);
  const [hasScrolledIntoView, setHasScrolledIntoView] = useState<boolean>(false);

  const resetDemo = () => {
    sounds.playSwitch();
    setDeferState('placeholder');
    setSimulatedScroll(0);
    setHasScrolledIntoView(false);
  };

  const triggerLoading = () => {
    if (deferState !== 'placeholder') return;
    sounds.playClick();
    setDeferState('loading');
    setTimeout(() => {
      setDeferState('loaded');
      sounds.playSuccess();
    }, 700);
  };

  const triggerError = () => {
    sounds.playError();
    setDeferState('loading');
    setTimeout(() => {
      setDeferState('error');
    }, 600);
  };

  const handleScrollChange = (val: number) => {
    setSimulatedScroll(val);
    if (val >= 60 && !hasScrolledIntoView && triggerType === 'viewport') {
      setHasScrolledIntoView(true);
      triggerLoading();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Route className="w-5 h-5 text-amber-500" /> Deferrable Views: @defer Chunk Splitting Sandbox
          </h3>
          <p className="text-xs text-slate-400">
            Simulate how Angular 17+ extracts sub-components into lazy chunks and loads them on triggers.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={resetDemo}
            className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs border border-slate-700 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
          <button
            onClick={triggerError}
            className="px-2.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 text-xs border border-rose-500/40 flex items-center gap-1"
          >
            Simulate @error
          </button>
        </div>
      </div>

      {/* Control Bar: Choose Trigger */}
      <div className="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800">
        <span className="text-xs text-slate-400 font-mono">Trigger Directive:</span>
        <button
          onClick={() => { sounds.playSwitch(); setTriggerType('viewport'); resetDemo(); }}
          className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            triggerType === 'viewport' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Eye className="w-3.5 h-3.5" /> @defer (on viewport)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setTriggerType('hover'); resetDemo(); }}
          className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            triggerType === 'hover' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <MousePointer className="w-3.5 h-3.5" /> @defer (on hover)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setTriggerType('interaction'); resetDemo(); }}
          className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
            triggerType === 'interaction' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Hand className="w-3.5 h-3.5" /> @defer (on interaction)
        </button>
      </div>

      {/* Main Viewport Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Simulated Device Screen */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-slate-400">Simulated Scroll Offset: {simulatedScroll}%</span>
            <span className="text-amber-400 font-bold">
              Current Block: @{deferState}
            </span>
          </div>

          {/* Scroll Slider (Simulates viewport scrolling) */}
          {triggerType === 'viewport' && (
            <div className="space-y-1">
              <input
                type="range"
                min="0"
                max="100"
                value={simulatedScroll}
                onChange={e => handleScrollChange(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>Top of Page (0%)</span>
                <span>Scrolled into view (60%+)</span>
              </div>
            </div>
          )}

          {/* Interactive Block Slot */}
          <div className="min-h-[220px] rounded-xl border border-slate-800 bg-slate-950 p-4 flex flex-col justify-center items-center relative overflow-hidden">
            {deferState === 'placeholder' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onMouseEnter={() => triggerType === 'hover' && triggerLoading()}
                onClick={() => triggerType === 'interaction' && triggerLoading()}
                className="text-center space-y-3 cursor-pointer p-6 rounded-xl border border-dashed border-amber-500/30 hover:border-amber-500/60 transition-all w-full"
              >
                <div className="text-3xl">📊</div>
                <div className="text-xs font-bold text-amber-300 font-mono">
                  @placeholder (minimum 300ms)
                </div>
                <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                  {triggerType === 'viewport' && 'Scroll the slider above past 60% to trigger lazy chunk download...'}
                  {triggerType === 'hover' && 'Hover your mouse over this placeholder box to trigger chunk load...'}
                  {triggerType === 'interaction' && 'Click inside this placeholder box to trigger chunk load...'}
                </p>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-500">
                  Initial bundle saved: ~420KB JS
                </span>
              </motion.div>
            )}

            {deferState === 'loading' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center space-y-3 w-full p-6"
              >
                <DownloadCloud className="w-8 h-8 text-amber-400 animate-bounce mx-auto" />
                <div className="text-xs font-bold text-amber-300 font-mono">
                  @loading (after 100ms; minimum 400ms)
                </div>
                <p className="text-[11px] text-slate-400 font-mono">
                  Streaming chunk-9402.js from CDN...
                </p>
                <div className="w-48 mx-auto bg-slate-900 h-1.5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-amber-500"
                    animate={{ width: ['0%', '100%'] }}
                    transition={{ duration: 0.6, ease: 'easeInOut' }}
                  />
                </div>
              </motion.div>
            )}

            {deferState === 'loaded' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-3 w-full p-4 rounded-xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-950 border border-amber-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Heavy 3D Analytics Module
                  </span>
                  <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded">
                    Hydrated & Interactive
                  </span>
                </div>

                {/* Simulated Chart Bars */}
                <div className="grid grid-cols-5 gap-2 h-24 items-end pt-2">
                  {[45, 80, 60, 95, 75].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-md text-[10px] text-slate-950 font-bold flex items-center justify-center"
                    >
                      {h}%
                    </motion.div>
                  ))}
                </div>
                <div className="text-[11px] text-center text-slate-400 font-mono">
                  Quarterly Enterprise Revenue Trajectory
                </div>
              </motion.div>
            )}

            {deferState === 'error' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center space-y-2 p-6 rounded-xl bg-rose-950/30 border border-rose-500/40 text-rose-300 w-full"
              >
                <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto" />
                <div className="text-xs font-bold font-mono">@error</div>
                <p className="text-xs">
                  Network chunk failed to download (e.g. user went offline).
                </p>
                <button
                  onClick={resetDemo}
                  className="px-3 py-1 rounded bg-rose-600 text-white text-xs font-semibold"
                >
                  Retry Load
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Side: Compiler & Core Web Vitals Telemetry */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Core Web Vitals Impact Analysis
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Initial JS Bundle Size:</span>
              <span className="text-emerald-400 font-bold">140 KB (was 560 KB)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Largest Contentful Paint (LCP):</span>
              <span className="text-emerald-400 font-bold">0.8s (Top Tier Fast)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Cumulative Layout Shift (CLS):</span>
              <span className="text-emerald-400 font-bold">0.000 (Protected by placeholder)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">On-demand Chunk:</span>
              <span className="text-amber-400 font-bold">heavy-chart.chunk.js (420 KB)</span>
            </div>
          </div>

          <div className="text-xs text-slate-400 leading-relaxed space-y-1.5 p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <strong className="text-slate-200 block font-semibold">How the Angular Compiler does it:</strong>
            <p>
              When Angular compiles an HTML template containing <code className="text-amber-300">@defer</code>, it inspects all component selectors inside that block. Any components not referenced elsewhere are automatically bundled into an isolated dynamic import chunk by esbuild/Vite!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

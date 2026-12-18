import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Split, Download, Package, RefreshCw, Zap, ShieldAlert, CheckCircle2, Wifi, Clock } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface ChunkInfo {
  name: string;
  sizeKb: number;
  status: 'IDLE' | 'PRELOADING' | 'FETCHING' | 'LOADED';
  durationMs: number;
}

export const RouteAndComponentLazyLoading: React.FC = () => {
  const [networkSpeed, setNetworkSpeed] = useState<'4g' | '3g' | 'slow'>('4g');
  const [activeRoute, setActiveRoute] = useState<'home' | 'analytics' | 'settings'>('home');
  const [isPreloading, setIsPreloading] = useState(false);

  const [chunks, setChunks] = useState<Record<string, ChunkInfo>>({
    main: { name: 'main.bundle.js', sizeKb: 78, status: 'LOADED', durationMs: 40 },
    analytics: { name: 'routes/analytics.chunk.js', sizeKb: 340, status: 'IDLE', durationMs: 0 },
    settings: { name: 'routes/settings.chunk.js', sizeKb: 45, status: 'IDLE', durationMs: 0 },
  });

  const getLatencyMultiplier = () => {
    if (networkSpeed === 'slow') return 1800;
    if (networkSpeed === '3g') return 900;
    return 300;
  };

  const handlePreload = (chunkKey: string) => {
    if (chunks[chunkKey].status === 'LOADED' || chunks[chunkKey].status === 'PRELOADING') return;
    sounds.playClick();
    setIsPreloading(true);
    setChunks(prev => ({
      ...prev,
      [chunkKey]: { ...prev[chunkKey], status: 'PRELOADING' },
    }));

    setTimeout(() => {
      setChunks(prev => ({
        ...prev,
        [chunkKey]: { ...prev[chunkKey], status: 'LOADED', durationMs: getLatencyMultiplier() },
      }));
      setIsPreloading(false);
    }, getLatencyMultiplier() * 0.7);
  };

  const handleNavigate = (route: 'home' | 'analytics' | 'settings') => {
    sounds.playSwitch();
    setActiveRoute(route);

    if (route === 'home') return;

    const chunkKey = route;
    if (chunks[chunkKey].status === 'LOADED') return;

    setChunks(prev => ({
      ...prev,
      [chunkKey]: { ...prev[chunkKey], status: 'FETCHING' },
    }));

    setTimeout(() => {
      sounds.playSuccess();
      setChunks(prev => ({
        ...prev,
        [chunkKey]: { ...prev[chunkKey], status: 'LOADED', durationMs: getLatencyMultiplier() },
      }));
    }, getLatencyMultiplier());
  };

  const resetAllChunks = () => {
    sounds.playClick();
    setActiveRoute('home');
    setChunks({
      main: { name: 'main.bundle.js', sizeKb: 78, status: 'LOADED', durationMs: 40 },
      analytics: { name: 'routes/analytics.chunk.js', sizeKb: 340, status: 'IDLE', durationMs: 0 },
      settings: { name: 'routes/settings.chunk.js', sizeKb: 45, status: 'IDLE', durationMs: 0 },
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
                Production Ecosystem
              </span>
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Split className="w-4 h-4 text-cyan-400" /> Route & Component Lazy Loading (React.lazy)
              </h4>
            </div>
            <p className="text-xs text-slate-400">
              Split monolithic production bundles into on-demand chunks. Test route-level code splitting, Suspense fallback skeletons, and hover-triggered preloading.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
              <Wifi className="w-3.5 h-3.5 text-cyan-400" /> Network:
            </span>
            {(['4g', '3g', 'slow'] as const).map(speed => (
              <button
                key={speed}
                onClick={() => {
                  sounds.playClick();
                  setNetworkSpeed(speed);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                  networkSpeed === speed
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {speed}
              </button>
            ))}
            <button
              onClick={resetAllChunks}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-mono"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Route Navigation with Hover Preloading */}
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center gap-3">
          <span className="text-xs text-slate-400">Routes:</span>
          <button
            onClick={() => handleNavigate('home')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeRoute === 'home' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            /home (In Main Bundle)
          </button>

          <button
            onClick={() => handleNavigate('analytics')}
            onMouseEnter={() => handlePreload('analytics')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeRoute === 'analytics' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>/analytics (340 kB lazy)</span>
            {chunks.analytics.status === 'LOADED' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
          </button>

          <button
            onClick={() => handleNavigate('settings')}
            onMouseEnter={() => handlePreload('settings')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeRoute === 'settings' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>/settings (45 kB lazy)</span>
            {chunks.settings.status === 'LOADED' && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
          </button>

          <span className="text-[10px] text-slate-500 font-mono italic ml-auto">
            ⚡ Hovering over any link triggers preload() before the click!
          </span>
        </div>
      </div>

      {/* Network Chunk Waterfall & Active Route View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Network Chunks Table */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <Download className="w-4 h-4 text-cyan-400" /> Network Bundle Waterfall
              </span>
              <span className="text-[10px] font-mono text-slate-500">HTTP/2 Chunks</span>
            </div>

            <div className="space-y-2.5">
              {Object.entries(chunks).map(([key, chunk]) => (
                <div key={key} className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 font-mono text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-200">{chunk.name}</span>
                    <span className="text-[10px] text-slate-400">{chunk.sizeKb} kB</span>
                  </div>

                  <div className="flex justify-between items-center text-[11px]">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      chunk.status === 'LOADED' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                      chunk.status === 'FETCHING' || chunk.status === 'PRELOADING' ? 'bg-amber-950 text-amber-300 border border-amber-800 animate-pulse' :
                      'bg-slate-900 text-slate-500'
                    }`}>
                      {chunk.status}
                    </span>
                    <span className="text-slate-500">
                      {chunk.durationMs > 0 ? `${chunk.durationMs}ms download` : 'Not requested'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            Initial Page Load: only 78 kB downloaded instead of 463 kB!
          </div>
        </div>

        {/* Route Render Window */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-300">
                Active Component View
              </span>
              <span className="text-[10px] font-mono text-cyan-400">/{activeRoute}</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 min-h-[160px] flex flex-col justify-center">
              {activeRoute === 'home' ? (
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-100">Welcome Home</h4>
                  <p className="text-slate-400 leading-relaxed">
                    This core view is bundled inside <code className="text-cyan-300">main.bundle.js</code>. It renders instantly on first paint.
                  </p>
                </div>
              ) : chunks[activeRoute].status === 'FETCHING' ? (
                /* Suspense Fallback Skeleton */
                <div className="space-y-3 animate-pulse">
                  <div className="h-4 bg-slate-800 rounded w-2/3"></div>
                  <div className="h-16 bg-slate-900 rounded"></div>
                  <div className="text-[11px] font-mono text-cyan-400 flex items-center gap-1.5">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>&lt;Suspense fallback&gt; Downloading {chunks[activeRoute].name}...</span>
                  </div>
                </div>
              ) : chunks[activeRoute].status === 'LOADED' ? (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="space-y-2 text-xs">
                  <h4 className="font-bold text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Loaded: &lt;{activeRoute.toUpperCase()}Module /&gt;
                  </h4>
                  <p className="text-slate-300 leading-relaxed">
                    Chunk dynamically evaluated and mounted cleanly into the DOM. Future navigations to this route are instant because the browser caches the JavaScript module!
                  </p>
                </motion.div>
              ) : (
                <div className="text-xs text-slate-500 italic text-center">
                  Click a route link above to trigger dynamic import().
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            const Route = React.lazy(() =&gt; import('./RouteModule'));
          </div>
        </div>
      </div>
    </div>
  );
};

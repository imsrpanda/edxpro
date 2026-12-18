import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Wifi, WifiOff, AlertTriangle, CheckCircle2, ShieldCheck, Power } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseEffectCleanup: React.FC = () => {
  const [isMounted, setIsMounted] = useState<boolean>(true);
  const [selectedSymbol, setSelectedSymbol] = useState<'BTC' | 'ETH' | 'SOL'>('BTC');
  const [withCleanup, setWithCleanup] = useState<boolean>(true);

  // Global telemetry of active simulated connections (to demonstrate memory leaks)
  const [activeConnections, setActiveConnections] = useState<string[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [currentPrice, setCurrentPrice] = useState<number>(64250);

  // Simulated prices
  const basePrices = { BTC: 64250, ETH: 3450, SOL: 155 };

  // Helper to append logs
  const addLog = (msg: string) => {
    setLogs(prev => [msg, ...prev.slice(0, 5)]);
  };

  useEffect(() => {
    if (!isMounted) return;

    const connectionId = `${selectedSymbol}-${Math.floor(Math.random() * 1000)}`;
    setActiveConnections(prev => [...prev, connectionId]);
    addLog(`[SETUP] 🔌 Opened WebSocket connection for ${selectedSymbol} (${connectionId})`);
    sounds.playSwitch();

    // Streaming interval
    const interval = setInterval(() => {
      const delta = (Math.random() - 0.49) * (selectedSymbol === 'BTC' ? 50 : 5);
      setCurrentPrice(prev => Number((basePrices[selectedSymbol] + delta).toFixed(2)));
    }, 1200);

    // CLEANUP FUNCTION
    return () => {
      if (withCleanup) {
        clearInterval(interval);
        setActiveConnections(prev => prev.filter(id => id !== connectionId));
        addLog(`[CLEANUP] 🛑 Disconnected socket (${connectionId}) to prevent memory leak.`);
      } else {
        // Leaked connection continues running in background!
        addLog(`⚠️ [LEAK] Component unmounted without cleanup! Socket ${connectionId} is still leaking memory!`);
        sounds.playError();
      }
    };
  }, [isMounted, selectedSymbol, withCleanup]);

  return (
    <div className="space-y-6">
      {/* Control bar */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" /> Real-time WebSocket Radar & Teardown Lifecycle
            </h4>
            <p className="text-xs text-slate-400">
              Observe how changing dependencies runs cleanup before the new effect, and how omitting cleanup creates zombie memory leaks.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                sounds.playSwitch();
                setIsMounted(m => !m);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 transition-all ${
                isMounted ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20' : 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              }`}
            >
              <Power className="w-3.5 h-3.5" /> {isMounted ? 'Unmount Tracker' : 'Mount Tracker'}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Symbol Dependency [deps]:</span>
            {(['BTC', 'ETH', 'SOL'] as const).map(sym => (
              <button
                key={sym}
                onClick={() => {
                  sounds.playClick();
                  setSelectedSymbol(sym);
                }}
                className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition-all ${
                  selectedSymbol === sym ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {sym}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={withCleanup}
              onChange={e => {
                sounds.playSwitch();
                setWithCleanup(e.target.checked);
              }}
              className="rounded bg-slate-950 border-slate-700 text-emerald-500 focus:ring-0"
            />
            <span>Include <code className="text-emerald-400">return () =&gt; cleanup()</code></span>
          </label>
        </div>
      </div>

      {/* Main Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Component Display */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Wifi className={`w-4 h-4 ${isMounted ? 'text-emerald-400 animate-pulse' : 'text-slate-600'}`} />
                Crypto Stream Component
              </span>
              <span className={`text-xs font-mono px-2 py-0.5 rounded ${isMounted ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-500'}`}>
                {isMounted ? 'MOUNTED' : 'UNMOUNTED'}
              </span>
            </div>

            {isMounted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Active Asset:</span>
                  <span className="text-sm font-mono font-bold text-cyan-400">{selectedSymbol} / USD</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Live Price Feed:</span>
                  <motion.span
                    key={currentPrice}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-lg font-mono font-bold text-emerald-400"
                  >
                    ${currentPrice.toLocaleString()}
                  </motion.span>
                </div>
              </motion.div>
            ) : (
              <div className="p-8 text-center text-xs text-slate-500 italic bg-slate-950 rounded-xl border border-slate-800">
                Component is currently unmounted from the DOM.
              </div>
            )}
          </div>

          {/* Active Sockets Bar */}
          <div className="pt-4">
            <div className="flex justify-between items-center text-xs text-slate-400 mb-1.5">
              <span>Active Leaked/Alive Background Sockets:</span>
              <span className={`font-mono font-bold ${activeConnections.length > 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {activeConnections.length} Active
              </span>
            </div>
            {activeConnections.length > 1 && (
              <div className="p-2 rounded bg-rose-950/40 border border-rose-500/40 text-[11px] text-rose-300 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                Zombie sockets running! Uncheck unmounted without cleanup.
              </div>
            )}
          </div>
        </div>

        {/* Real-time Lifecycle Audit Log */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Lifecycle Execution Telemetry:
            </span>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2 min-h-[140px]">
              {logs.length === 0 ? (
                <div className="text-slate-600 italic">Awaiting lifecycle triggers...</div>
              ) : (
                logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`text-[11px] ${
                      log.includes('[CLEANUP]') ? 'text-amber-400' :
                      log.includes('[LEAK]') ? 'text-rose-400 font-bold' :
                      'text-emerald-300'
                    }`}
                  >
                    {log}
                  </motion.div>
                ))
              )}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            Cleanup always executes BEFORE the effect re-runs with new dependencies.
          </div>
        </div>
      </div>
    </div>
  );
};

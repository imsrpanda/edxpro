import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, AlertTriangle, CheckCircle2, RotateCcw, Shield, Layers, RefreshCw } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const WatchVsWatchEffectDemo: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('Vue');
  const [useAbort, setUseAbort] = useState<boolean>(true);
  const [requests, setRequests] = useState<{ id: number; term: string; status: 'in-flight' | 'aborted' | 'resolved'; delay: number }[]>([]);
  const [resolvedOutput, setResolvedOutput] = useState<string>('Vue 3 Composition API & Reactivity Docs');

  const handleTriggerSearch = (term: string) => {
    sounds.playClick();
    setSearchTerm(term);
    const newId = Date.now();
    const delay = term === 'V' ? 2200 : 900; // Slow request for 'V' to induce race condition!

    if (useAbort) {
      // Abort all previous in-flight requests!
      setRequests(prev => [
        ...prev.map(r => r.status === 'in-flight' ? { ...r, status: 'aborted' as const } : r),
        { id: newId, term, status: 'in-flight', delay }
      ]);
    } else {
      // Don't abort! Allow race conditions!
      setRequests(prev => [
        ...prev,
        { id: newId, term, status: 'in-flight', delay }
      ]);
    }

    setTimeout(() => {
      setRequests(prev => {
        const item = prev.find(r => r.id === newId);
        if (item && item.status === 'in-flight') {
          sounds.playSuccess();
          setResolvedOutput(`Results for "${term}": Found 48 articles in ${delay}ms`);
          return prev.map(r => r.id === newId ? { ...r, status: 'resolved' } : r);
        }
        return prev;
      });
    }, delay);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            Async Watcher Race Condition Lab
          </span>
          <p className="text-xs text-slate-300">
            Compare search typeaheads with and without <code className="text-emerald-400">onCleanup(controller.abort())</code>.
          </p>
        </div>

        <button
          onClick={() => setUseAbort(!useAbort)}
          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all shadow-md ${
            useAbort 
              ? 'bg-emerald-500 text-slate-950' 
              : 'bg-rose-600 text-white'
          }`}
        >
          {useAbort ? '✅ onCleanup (AbortController Active)' : '❌ No Cleanup (Race Condition Bug!)'}
        </button>
      </div>

      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">Simulate rapid keystrokes:</span>
          {['V', 'Vu', 'Vue', 'Vue 3'].map(term => (
            <button
              key={term}
              onClick={() => handleTriggerSearch(term)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                searchTerm === term ? 'bg-emerald-600 text-white font-bold' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              Type "{term}"
            </button>
          ))}
        </div>

        {/* Requests Pipeline */}
        <div className="space-y-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase">In-Flight HTTP Requests Pipeline</span>
          <div className="space-y-2">
            {requests.slice(-4).map(req => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className={`p-2.5 rounded-xl border text-xs font-mono flex items-center justify-between ${
                  req.status === 'resolved' 
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300' 
                    : req.status === 'aborted'
                    ? 'bg-rose-950/30 border-rose-500/30 text-rose-400 line-through'
                    : 'bg-amber-950/40 border-amber-500/40 text-amber-300 animate-pulse'
                }`}
              >
                <span>GET /api/search?q="{req.term}" (Simulated delay: {req.delay}ms)</span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-950">
                  {req.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Output Box */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Final Displayed UI Output:</span>
          <h4 className="text-sm font-bold text-white mt-1">{resolvedOutput}</h4>
        </div>
      </div>
    </div>
  );
};

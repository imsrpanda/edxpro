import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Search, Clock, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const RxjsSignalsInteropDemo: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('AA');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('AA');
  const [isDebouncing, setIsDebouncing] = useState<boolean>(false);
  const [inFlightRequests, setInFlightRequests] = useState<number>(0);
  const [results, setResults] = useState<string[]>(['AAPL - Apple Inc.', 'AAL - American Airlines']);

  // Simulate RxJS debounceTime(300) + switchMap()
  useEffect(() => {
    setIsDebouncing(true);
    const timer = setTimeout(() => {
      setDebouncedQuery(searchTerm);
      setIsDebouncing(false);
      setInFlightRequests(r => r + 1);

      // Simulate network response
      setTimeout(() => {
        setInFlightRequests(r => Math.max(0, r - 1));
        const all = [
          'AAPL - Apple Inc.',
          'AMZN - Amazon.com',
          'AAL - American Airlines',
          'AMD - Advanced Micro Devices',
          'GOOGL - Alphabet Inc.',
          'MSFT - Microsoft Corp',
          'NVDA - NVIDIA Corp',
          'TSLA - Tesla Inc.',
        ];
        const filtered = all.filter(item =>
          item.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setResults(filtered);
        sounds.playSuccess();
      }, 250);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleInputChange = (val: string) => {
    sounds.playClick();
    setSearchTerm(val);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-rose-500" /> RxJS Meets Signals: The Async Interop Bridge
          </h3>
          <p className="text-xs text-slate-400">
            Use RxJS for time-based async event pipelines (debouncing, switchMap) and convert to Signals with <code className="text-rose-400">toSignal()</code> for rendering.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300">
          <Zap className="w-3.5 h-3.5" /> toSignal() & toObservable()
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Interactive Search Pipeline */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-mono text-slate-400 flex items-center justify-between">
              <span>Keystroke Stream (RxJS valueChanges):</span>
              {isDebouncing && (
                <span className="text-amber-400 flex items-center gap-1 text-[11px]">
                  <Clock className="w-3 h-3 animate-spin" /> debounceTime(300ms)...
                </span>
              )}
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={e => handleInputChange(e.target.value)}
                placeholder="Type stock ticker (e.g. NVDA, TSLA, AAPL)..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-rose-500 pl-10"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            </div>
          </div>

          {/* RxJS Pipeline Steps Display */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 font-mono text-xs">
            <div className="flex justify-between items-center text-slate-400">
              <span>1. Raw Event Emission:</span>
              <span className="text-rose-400 font-bold">"{searchTerm}"</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>2. debounceTime(300ms):</span>
              <span className="text-amber-400 font-bold">"{debouncedQuery}"</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>3. switchMap(http.get):</span>
              <span className="text-cyan-400 font-bold">
                {inFlightRequests > 0 ? 'HTTP GET in flight...' : 'HTTP 200 OK'}
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-400 pt-1 border-t border-slate-800">
              <span className="text-emerald-400 font-bold">4. toSignal(stream$):</span>
              <span className="text-emerald-400 font-bold">{results.length} items rendered</span>
            </div>
          </div>

          {/* Rendered Results */}
          <div className="space-y-1.5">
            <span className="text-xs font-mono text-slate-400 uppercase">
              Signal Output in Template: @for (stock of stockList(); track stock)
            </span>
            <div className="space-y-1 max-h-[160px] overflow-y-auto">
              {results.length > 0 ? (
                results.map((stock, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 flex justify-between"
                  >
                    <span>{stock}</span>
                    <span className="text-emerald-400">Live Quote</span>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-lg bg-slate-950 text-center text-xs text-slate-500 font-mono">
                  No stocks matching query
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Architectural Strategy Rule */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Enterprise Decision Rule: RxJS vs Signals
          </span>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/30 space-y-1.5">
              <strong className="text-purple-300 block font-bold">Use RxJS When:</strong>
              <ul className="text-slate-400 space-y-1 list-disc list-inside text-[11px]">
                <li>Debouncing typing</li>
                <li>Cancelling requests (switchMap)</li>
                <li>WebSockets / Server-Sent Events</li>
                <li>Retry on HTTP failure</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/30 space-y-1.5">
              <strong className="text-rose-300 block font-bold">Use Signals When:</strong>
              <ul className="text-slate-400 space-y-1 list-disc list-inside text-[11px]">
                <li>Displaying data in templates</li>
                <li>Component local state</li>
                <li>Derived values (computed)</li>
                <li>Zoneless change detection</li>
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-slate-300 space-y-1">
            <div className="text-slate-500">// Clean Bridge Pattern:</div>
            <pre>
              <code>{`// RxJS pipeline
private search$ = this.query.valueChanges.pipe(
  debounceTime(300),
  switchMap(q => this.http.get('/stocks?q=' + q))
);

// Bridge to Signal with automatic unsubscription!
stocks = toSignal(this.search$, { initialValue: [] });`}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};

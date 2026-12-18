import React, { useState, useRef, UIEvent } from 'react';
import { motion } from 'framer-motion';
import { ListFilter, Database, Layers, Eye, ShieldCheck, Scroll } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LogItem {
  id: number;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'CRIT';
  message: string;
  source: string;
}

const TOTAL_ITEMS = 50000;
const ITEM_HEIGHT = 48; // px
const WINDOW_HEIGHT = 320; // px

export const VirtualizedListDemo: React.FC = () => {
  const [scrollTop, setScrollTop] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Virtualization calculations
  const totalHeight = TOTAL_ITEMS * ITEM_HEIGHT;
  const startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - 2);
  const endIndex = Math.min(TOTAL_ITEMS - 1, Math.floor((scrollTop + WINDOW_HEIGHT) / ITEM_HEIGHT) + 2);
  const renderedItemCount = endIndex - startIndex + 1;

  // Generate items on-the-fly for the visible window
  const visibleItems: LogItem[] = [];
  for (let i = startIndex; i <= endIndex; i++) {
    const isCrit = i % 17 === 0;
    const isWarn = i % 5 === 0 && !isCrit;
    visibleItems.push({
      id: i,
      timestamp: `2026-11-18T00:${String((i % 60)).padStart(2, '0')}:${String((i * 3) % 60).padStart(2, '0')}.420Z`,
      level: isCrit ? 'CRIT' : isWarn ? 'WARN' : 'INFO',
      message: isCrit ? `Radiation anomaly detected in sector #${(i % 12) + 1}` : isWarn ? `Pressure telemetry fluctuation in turbine #${(i % 8) + 1}` : `Sub-system heartbeat normal. Cycle check #${i}`,
      source: `NODE-MARS-${(i % 24) + 10}`,
    });
  }

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  const jumpTo = (percentage: number) => {
    sounds.playSwitch();
    if (containerRef.current) {
      containerRef.current.scrollTop = (totalHeight * percentage) / 100;
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <ListFilter className="w-4 h-4 text-cyan-400" /> Virtualized Viewport Windowing Engine
            </h4>
            <p className="text-xs text-slate-400">
              Scrolling through <strong className="text-cyan-300">50,000 items</strong> smoothly: only the ~12 visible rows exist in the browser DOM.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Quick Jump:</span>
            <button
              onClick={() => jumpTo(0)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              Top (0%)
            </button>
            <button
              onClick={() => jumpTo(50)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              Middle (50%)
            </button>
            <button
              onClick={() => jumpTo(100)}
              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              End (100%)
            </button>
          </div>
        </div>

        {/* Real-time Diagnostics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800 text-center font-mono text-xs">
          <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">Dataset Size</span>
            <span className="text-cyan-400 font-bold">{TOTAL_ITEMS.toLocaleString()}</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-950 border border-emerald-500/40">
            <span className="text-[10px] text-emerald-400 block">Active DOM Nodes</span>
            <span className="text-emerald-300 font-bold">{renderedItemCount} Elements</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">Viewport Slice</span>
            <span className="text-slate-300 font-bold">#{startIndex} – #{endIndex}</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">Virtual Scroll Height</span>
            <span className="text-indigo-400 font-bold">{(totalHeight / 1000).toFixed(0)}k px</span>
          </div>
        </div>
      </div>

      {/* The Virtualized Scroller */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        style={{ height: WINDOW_HEIGHT }}
        className="rounded-2xl bg-slate-950 border border-slate-800 overflow-y-auto relative shadow-inner"
      >
        {/* Invisible phantom container providing native scrollbar track */}
        <div style={{ height: totalHeight, width: '100%', position: 'relative' }}>
          {visibleItems.map(item => {
            const topOffset = item.id * ITEM_HEIGHT;
            return (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  top: topOffset,
                  left: 0,
                  right: 0,
                  height: ITEM_HEIGHT,
                }}
                className="px-4 flex items-center justify-between border-b border-slate-900 hover:bg-slate-900/60 transition-colors text-xs font-mono"
              >
                <div className="flex items-center gap-3">
                  <span className="text-slate-600 w-12 text-[10px]">#{item.id}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    item.level === 'CRIT' ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' :
                    item.level === 'WARN' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {item.level}
                  </span>
                  <span className="text-slate-300 truncate max-w-[280px] sm:max-w-md">{item.message}</span>
                </div>

                <div className="hidden sm:flex items-center gap-3 text-slate-500 text-[11px]">
                  <span>{item.source}</span>
                  <span className="text-slate-600">{item.timestamp.slice(11, 23)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

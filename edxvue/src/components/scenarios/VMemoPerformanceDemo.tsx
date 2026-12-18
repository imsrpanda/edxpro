import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Activity, CheckCircle2, RotateCcw } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const VMemoPerformanceDemo: React.FC = () => {
  const [useVMemo, setUseVMemo] = useState<boolean>(true);
  const [selectedRow, setSelectedRow] = useState<string>('row-3');
  const [renderCount, setRenderCount] = useState<number>(0);
  const [diffTime, setDiffTime] = useState<number>(0.2);

  const rows = [
    { id: 'row-1', symbol: 'BTC/USD', price: 91400, change: '+4.2%' },
    { id: 'row-2', symbol: 'ETH/USD', price: 3380, change: '+2.8%' },
    { id: 'row-3', symbol: 'SOL/USD', price: 218, change: '+8.1%' },
    { id: 'row-4', symbol: 'VUE/USD', price: 92, change: '+14.5%' },
    { id: 'row-5', symbol: 'ADA/USD', price: 0.85, change: '-1.2%' },
  ];

  const handleSelectRow = (id: string) => {
    sounds.playClick();
    setSelectedRow(id);
    setRenderCount(c => c + 1);
    // If v-memo is active, diffing is instant (0.1ms). If inactive, all rows re-render (3.8ms)
    setDiffTime(useVMemo ? 0.1 : 3.8);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            v-memo Virtual DOM Diffing Optimizer
          </span>
          <p className="text-xs text-slate-300">
            Compare list rendering performance with and without <code className="text-emerald-400">v-memo="[row.id === selectedRow]"</code>.
          </p>
        </div>

        <button
          onClick={() => {
            sounds.playSwitch();
            setUseVMemo(!useVMemo);
          }}
          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
            useVMemo ? 'bg-emerald-500 text-slate-950 shadow-md' : 'bg-rose-600 text-white'
          }`}
        >
          {useVMemo ? '✅ v-memo Enabled (Sub-Tree Skipped)' : '❌ Standard VDOM (All Rows Diffed)'}
        </button>
      </div>

      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        {/* Telemetry Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center font-mono text-xs">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px] block">TOTAL ROWS</span>
            <span className="text-white font-bold">5 Rows</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px] block">ROWS RE-DIFFED</span>
            <span className={useVMemo ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
              {useVMemo ? '1 Row' : '5 Rows'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px] block">DIFF TIME</span>
            <span className="text-cyan-400 font-bold">{diffTime} ms</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px] block">SELECTION CLICKS</span>
            <span className="text-amber-400 font-bold">{renderCount}</span>
          </div>
        </div>

        {/* Ticker List */}
        <div className="space-y-2">
          {rows.map(row => {
            const isSelected = row.id === selectedRow;
            return (
              <div
                key={row.id}
                onClick={() => handleSelectRow(row.id)}
                className={`p-3 rounded-xl border font-mono text-xs flex items-center justify-between cursor-pointer transition-all ${
                  isSelected 
                    ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/30' 
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-bold text-white">{row.symbol}</span>
                  <span className="text-emerald-400">{row.change}</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-bold">${row.price.toLocaleString()}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                    isSelected ? 'bg-emerald-500 text-slate-950' : useVMemo ? 'bg-slate-950 text-slate-500' : 'bg-rose-950 text-rose-300'
                  }`}>
                    {isSelected ? 'ACTIVE ROW' : useVMemo ? 'SKIPPED (0ms)' : 'DIFFED'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

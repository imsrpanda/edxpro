import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, RefreshCw, CheckCircle2, AlertTriangle, Sparkles, Tag } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface ShoeModel {
  id: string;
  name: string;
  category: string;
  defaultSize: string;
  availableSizes: string[];
  price: number;
}

const SHOE_MODELS: ShoeModel[] = [
  {
    id: 'air-jordan',
    name: 'Air Jordan Retro High',
    category: 'Men Basketball',
    defaultSize: 'US 10.5',
    availableSizes: ['US 9.0', 'US 10.0', 'US 10.5', 'US 11.5', 'US 12.0'],
    price: 180,
  },
  {
    id: 'free-run',
    name: 'Nike Free RN 5.0',
    category: 'Unisex Running',
    defaultSize: 'US 8.5',
    availableSizes: ['US 7.0', 'US 8.0', 'US 8.5', 'US 9.5', 'US 10.0'],
    price: 110,
  },
  {
    id: 'kids-cortez',
    name: 'Cortez SE Kids Edition',
    category: 'Youth Lifestyle',
    defaultSize: 'US 3.5Y',
    availableSizes: ['US 2.5Y', 'US 3.0Y', 'US 3.5Y', 'US 4.0Y'],
    price: 65,
  },
];

export const LinkedSignalDemo: React.FC = () => {
  // Upstream source signal: selected shoe model
  const [selectedModelIndex, setSelectedModelIndex] = useState<number>(0);
  const activeModel = SHOE_MODELS[selectedModelIndex];

  // linkedSignal: Resets to activeModel.defaultSize whenever model changes,
  // but remains fully writable by user custom clicks!
  const [selectedSize, setSelectedSize] = useState<string>(activeModel.defaultSize);
  const [resetCount, setResetCount] = useState<number>(0);

  const handleSelectModel = (index: number) => {
    sounds.playSwitch();
    setSelectedModelIndex(index);
    const newModel = SHOE_MODELS[index];
    // linkedSignal auto-resets:
    setSelectedSize(newModel.defaultSize);
    setResetCount(r => r + 1);
  };

  const handleSelectCustomSize = (size: string) => {
    sounds.playClick();
    setSelectedSize(size);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-rose-500" /> Nike Store: linkedSignal State Derivation Lab
          </h3>
          <p className="text-xs text-slate-400">
            Angular 19's <code className="text-rose-400">linkedSignal()</code> solves dependent state resets without hacky effects.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300">
          <Sparkles className="w-3.5 h-3.5" /> Angular 19 Primitives
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Interactive Store */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-2">
              1. Upstream Source Signal: model = signal(...)
            </span>
            <div className="grid grid-cols-3 gap-2">
              {SHOE_MODELS.map((m, idx) => (
                <button
                  key={m.id}
                  onClick={() => handleSelectModel(idx)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    selectedModelIndex === idx
                      ? 'bg-rose-950/40 border-rose-500 shadow-md shadow-rose-950/30'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-200 truncate">{m.name}</div>
                  <div className="text-[10px] text-slate-400 mt-1">${m.price}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
                2. linkedSignal: size = linkedSignal(...)
              </span>
              <span className="text-[11px] font-mono text-emerald-400">
                Selected: <strong>{selectedSize}</strong>
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {activeModel.availableSizes.map(size => (
                <button
                  key={size}
                  onClick={() => handleSelectCustomSize(size)}
                  className={`py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                    selectedSize === size
                      ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                      : 'bg-slate-950 border border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center text-xs font-mono">
            <div>
              <span className="text-slate-400">Active Cart Summary:</span>
              <div className="text-slate-200 font-bold mt-0.5">{activeModel.name} ({selectedSize})</div>
            </div>
            <div className="text-xl font-bold text-rose-400">${activeModel.price}</div>
          </div>
        </div>

        {/* Right Side: Architecture & Telemetry */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Angular 19 linkedSignal Mechanics
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-300 space-y-2">
            <div className="text-slate-500">// Clean Angular 19 Implementation:</div>
            <pre>
              <code>{`// 1. Source signal
model = signal(initialModel);

// 2. linkedSignal: Writable with dynamic reset
selectedSize = linkedSignal({
  source: () => this.model(),
  computation: (m) => m.defaultSize
});

// Writable by user clicks:
this.selectedSize.set('US 12.0');`}</code>
            </pre>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="flex justify-between items-center text-emerald-400 font-mono font-bold">
              <span>Automatic Resets Triggered:</span>
              <span>{resetCount} times</span>
            </div>
            <p>
              In Angular 16-18, trying to reset a signal inside an <code className="text-rose-300">effect()</code> threw <code className="text-rose-400">NG0600: Writing to signals not permitted</code>. <code className="text-emerald-400">linkedSignal()</code> provides native, elegant support for dependent writable state.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

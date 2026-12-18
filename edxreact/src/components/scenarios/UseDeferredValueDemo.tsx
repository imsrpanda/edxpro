import React, { useState, useDeferredValue } from 'react';
import { motion } from 'framer-motion';
import { Activity, Radio, Waves, Zap } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseDeferredValueDemo: React.FC = () => {
  const [frequency, setFrequency] = useState<number>(440);
  const deferredFrequency = useDeferredValue(frequency);
  const isStale = deferredFrequency !== frequency;

  // Generate synthetic harmonic waves for the deferred frequency
  const points: { x: number; y: number }[] = [];
  const waveWidth = 400;
  for (let x = 0; x <= waveWidth; x += 4) {
    const angle = (x / waveWidth) * Math.PI * (deferredFrequency / 30);
    const y = 60 + Math.sin(angle) * 35 + Math.sin(angle * 2) * 15;
    points.push({ x, y });
  }

  const svgPath = points.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`, '');

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Waves className="w-4 h-4 text-cyan-400" /> Audio Harmonic Spectrum Analyzer
          </h4>
          <p className="text-xs text-slate-400">
            Drag the frequency slider: the input needle moves at 60 FPS, while the complex SVG harmonic graph smoothly lags behind via <code className="text-cyan-300">useDeferredValue</code>.
          </p>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono">
            <span>Fundamental Frequency:</span>
            <span className="text-cyan-400 font-bold">{frequency} Hz</span>
          </div>
          <input
            type="range"
            min="100"
            max="1200"
            step="10"
            value={frequency}
            onChange={e => {
              setFrequency(Number(e.target.value));
              sounds.playClick();
            }}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Harmonic Waveform Display */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 relative overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-300">
              Harmonic Resonance Plot
            </span>
            {isStale && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800 animate-pulse">
                Catching up (Stale Buffer)...
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-cyan-400">
            Deferred: {deferredFrequency} Hz
          </span>
        </div>

        {/* SVG Curve with visual dimming during deferred catchup */}
        <div className="flex justify-center p-4">
          <svg
            viewBox="0 0 400 120"
            className={`w-full max-w-lg h-32 transition-opacity duration-200 ${
              isStale ? 'opacity-40 filter blur-[0.5px]' : 'opacity-100'
            }`}
          >
            <path
              d={svgPath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="flex justify-between items-center text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-900">
          <span>Urgent Value: {frequency} Hz</span>
          <span>isStale: {isStale ? 'true (Deferred)' : 'false (Synchronized)'}</span>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, Move, Sparkles, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const UseLayoutEffectFlicker: React.FC = () => {
  const [effectType, setEffectType] = useState<'useEffect' | 'useLayoutEffect'>('useEffect');
  const [targetPos, setTargetPos] = useState<{ x: number; y: number }>({ x: 120, y: 70 });
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [flickerDetected, setFlickerDetected] = useState<boolean>(false);
  const [simulatedFlickerFrame, setSimulatedFlickerFrame] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const moveTarget = () => {
    sounds.playSwitch();
    // Move target randomly within safe bounds
    const newX = Math.floor(Math.random() * 220) + 40;
    const newY = Math.floor(Math.random() * 80) + 40;
    setTargetPos({ x: newX, y: newY });

    if (effectType === 'useEffect') {
      // Simulate the visible flicker delay that happens when useEffect runs after paint
      setFlickerDetected(true);
      setSimulatedFlickerFrame(true);
      sounds.playError();
      setTimeout(() => {
        setSimulatedFlickerFrame(false);
        setTooltipPos({ x: newX, y: newY - 45 });
      }, 180);
    } else {
      // useLayoutEffect runs synchronously before paint: ZERO flicker
      setFlickerDetected(false);
      setSimulatedFlickerFrame(false);
      sounds.playSuccess();
      setTooltipPos({ x: newX, y: newY - 45 });
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" /> Layout Measurement & Screen Paint Timeline
            </h4>
            <p className="text-xs text-slate-400">
              Switch hook modes and click "Move Target" to observe the visual layout flicker in slow-motion replay.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setEffectType('useEffect');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                effectType === 'useEffect' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              useEffect (Asynchronous)
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setEffectType('useLayoutEffect');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-medium transition-all ${
                effectType === 'useLayoutEffect' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              useLayoutEffect (Synchronous)
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <button
            onClick={moveTarget}
            className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold flex items-center gap-2 shadow-md shadow-cyan-500/20"
          >
            <Move className="w-3.5 h-3.5" /> Move Target Position (Trigger Measurement)
          </button>
          <span className="text-xs font-mono text-slate-400">
            Hook Mode: <strong className={effectType === 'useLayoutEffect' ? 'text-emerald-400' : 'text-amber-400'}>{effectType}</strong>
          </span>
        </div>
      </div>

      {/* Visual Canvas Simulator */}
      <div
        ref={containerRef}
        className="h-64 rounded-2xl bg-slate-950 border border-slate-800 relative overflow-hidden p-4 shadow-inner"
      >
        {/* Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Dynamic Target Button */}
        <motion.div
          animate={{ x: targetPos.x, y: targetPos.y }}
          transition={{ type: 'spring', damping: 20 }}
          className="absolute z-10 p-2.5 rounded-xl bg-cyan-600/80 border border-cyan-400 text-white text-xs font-bold shadow-lg shadow-cyan-500/25 flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" /> Target Anchor
        </motion.div>

        {/* Tooltip */}
        <motion.div
          animate={{
            x: simulatedFlickerFrame ? 10 : tooltipPos.x,
            y: simulatedFlickerFrame ? 10 : tooltipPos.y,
            opacity: 1,
          }}
          transition={{ duration: 0.1 }}
          className={`absolute z-20 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold shadow-xl border flex items-center gap-1.5 ${
            simulatedFlickerFrame
              ? 'bg-rose-500 text-white border-rose-400 shadow-rose-500/50'
              : 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-emerald-500/30'
          }`}
        >
          {simulatedFlickerFrame ? '⚠️ FLICKERING AT (10, 10)!' : '🎯 Measured & Aligned'}
        </motion.div>

        {/* Feedback Badge */}
        <div className="absolute bottom-3 right-3 z-20">
          {effectType === 'useEffect' ? (
            <div className="px-3 py-1.5 rounded-lg bg-amber-950/70 border border-amber-500/40 text-amber-300 text-xs flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>useEffect paints initial position BEFORE calculation → Layout Flicker!</span>
            </div>
          ) : (
            <div className="px-3 py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>useLayoutEffect runs before paint → Zero flicker, smooth lock!</span>
            </div>
          )}
        </div>
      </div>

      {/* Browser Paint Cycle Diagram */}
      <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800">
        <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block mb-3">
          Browser Painting Execution Flow:
        </span>
        <div className="flex flex-col sm:flex-row items-center gap-2 text-xs font-mono text-center">
          <div className="flex-1 p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
            1. React DOM Mutations
          </div>
          <span className="text-slate-600">→</span>
          <div className={`flex-1 p-2.5 rounded-lg border font-bold ${
            effectType === 'useLayoutEffect' ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300' : 'bg-slate-950 border-slate-800 text-slate-500'
          }`}>
            2. useLayoutEffect (Sync)
          </div>
          <span className="text-slate-600">→</span>
          <div className="flex-1 p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
            3. Browser Paints Pixels
          </div>
          <span className="text-slate-600">→</span>
          <div className={`flex-1 p-2.5 rounded-lg border font-bold ${
            effectType === 'useEffect' ? 'bg-amber-950/60 border-amber-500 text-amber-300' : 'bg-slate-950 border-slate-800 text-slate-500'
          }`}>
            4. useEffect (Async)
          </div>
        </div>
      </div>
    </div>
  );
};

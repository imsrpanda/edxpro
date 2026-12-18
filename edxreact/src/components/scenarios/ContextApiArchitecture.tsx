import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Home, Lightbulb, Thermometer, ShieldAlert, Split, Layers, RefreshCw } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ContextApiArchitecture: React.FC = () => {
  const [architecture, setArchitecture] = useState<'monolithic' | 'split'>('monolithic');
  const [temp, setTemp] = useState<number>(72);
  const [lightOn, setLightOn] = useState<boolean>(true);
  const [cameraActive, setCameraActive] = useState<boolean>(true);

  // Render counters for consumer widgets
  const [rendersTemp, setRendersTemp] = useState<number>(1);
  const [rendersLight, setRendersLight] = useState<number>(1);
  const [rendersCamera, setRendersCamera] = useState<number>(1);
  const [rendersButtons, setRendersButtons] = useState<number>(1);

  const handleTempAdjust = (delta: number) => {
    sounds.playClick();
    setTemp(t => t + delta);
    setRendersTemp(r => r + 1);

    if (architecture === 'monolithic') {
      // In monolithic context: ALL consumers re-render!
      setRendersLight(r => r + 1);
      setRendersCamera(r => r + 1);
      setRendersButtons(r => r + 1);
      sounds.playRenderPop();
    }
  };

  const toggleLight = () => {
    sounds.playSwitch();
    setLightOn(l => !l);
    setRendersLight(r => r + 1);

    if (architecture === 'monolithic') {
      setRendersTemp(r => r + 1);
      setRendersCamera(r => r + 1);
      setRendersButtons(r => r + 1);
      sounds.playRenderPop();
    }
  };

  const handleResetMetrics = () => {
    sounds.playClick();
    setRendersTemp(1);
    setRendersLight(1);
    setRendersCamera(1);
    setRendersButtons(1);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Home className="w-4 h-4 text-cyan-400" /> Smart Home IoT: Context Architecture Showdown
            </h4>
            <p className="text-xs text-slate-400">
              Change the thermostat temperature: watch the other IoT devices re-render in Monolithic mode vs staying quiet in Split mode.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                sounds.playSwitch();
                setArchitecture('monolithic');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                architecture === 'monolithic' ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Monolithic Provider (Trap)
            </button>
            <button
              onClick={() => {
                sounds.playSwitch();
                setArchitecture('split');
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                architecture === 'split' ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Split State/Dispatch (Optimal)
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <span className="text-xs font-mono text-slate-400">
            Current Setup: <strong className={architecture === 'split' ? 'text-cyan-400' : 'text-rose-400'}>
              {architecture === 'split' ? 'Separate StateContext + DispatchContext' : 'Single Unified { state, dispatch } Context'}
            </strong>
          </span>
          <button
            onClick={handleResetMetrics}
            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
          >
            Reset Metrics
          </button>
        </div>
      </div>

      {/* IoT Consumer Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Widget 1: Thermostat */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                <Thermometer className="w-4 h-4" /> &lt;Thermostat /&gt;
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
                Renders: {rendersTemp}
              </span>
            </div>
            <div className="text-2xl font-mono font-bold text-cyan-400 my-3 text-center">
              {temp}°F
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleTempAdjust(-1)}
              className="flex-1 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
            >
              -1°
            </button>
            <button
              onClick={() => handleTempAdjust(+1)}
              className="flex-1 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-xs font-bold text-white"
            >
              +1°
            </button>
          </div>
        </div>

        {/* Widget 2: Lighting */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
          rendersLight > 1 && architecture === 'monolithic' ? 'bg-rose-950/20 border-rose-500/50' : 'bg-slate-900/40 border-slate-800'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <Lightbulb className={`w-4 h-4 ${lightOn ? 'text-amber-400' : 'text-slate-600'}`} /> &lt;Lighting /&gt;
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-amber-300">
                Renders: {rendersLight}
              </span>
            </div>
            <div className="text-xs text-slate-400 my-3 text-center font-mono">
              Status: <strong className={lightOn ? 'text-amber-400' : 'text-slate-500'}>{lightOn ? 'LIGHTS ON' : 'LIGHTS OFF'}</strong>
            </div>
          </div>
          <button
            onClick={toggleLight}
            className="w-full py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
          >
            Toggle Light
          </button>
        </div>

        {/* Widget 3: Security Camera */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
          rendersCamera > 1 && architecture === 'monolithic' ? 'bg-rose-950/20 border-rose-500/50' : 'bg-slate-900/40 border-slate-800'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" /> &lt;SecurityCamera /&gt;
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-indigo-300">
                Renders: {rendersCamera}
              </span>
            </div>
            <div className="p-2 rounded bg-slate-950 border border-slate-800 text-center my-2 text-[10px] font-mono text-emerald-400">
              ● REC 1080P Feed
            </div>
          </div>
          <div className="text-[10px] text-slate-500 text-center font-mono">
            {architecture === 'monolithic' ? '⚠️ Re-renders on any temp change!' : '✅ 0 wasted renders'}
          </div>
        </div>

        {/* Widget 4: Action Dispatcher (Buttons Only) */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between transition-colors ${
          rendersButtons > 1 && architecture === 'monolithic' ? 'bg-rose-950/20 border-rose-500/50' : 'bg-slate-900/40 border-slate-800'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Split className="w-4 h-4" /> &lt;DispatchButton /&gt;
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-emerald-300">
                Renders: {rendersButtons}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 my-2">
              Only sends actions (does not read state data).
            </p>
          </div>
          <button
            onClick={() => sounds.playSuccess()}
            className="w-full py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-slate-950"
          >
            Dispatch Action
          </button>
        </div>
      </div>
    </div>
  );
};

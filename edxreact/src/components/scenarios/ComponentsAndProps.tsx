import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, BatteryCharging, Zap, ShieldAlert, Cpu, CheckCircle } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ComponentsAndProps: React.FC = () => {
  // Parent Station State
  const [roverBattery, setRoverBattery] = useState<number>(78);
  const [drillActive, setDrillActive] = useState<boolean>(false);
  const [radarFreq, setRadarFreq] = useState<number>(1420);
  const [attemptedMutation, setAttemptedMutation] = useState<boolean>(false);

  const triggerIllegalMutation = () => {
    sounds.playError();
    setAttemptedMutation(true);
    setTimeout(() => setAttemptedMutation(false), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Control Station Panel */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400" /> Mars Rover Telemetry Hub (Parent Component)
            </h4>
            <p className="text-xs text-slate-400">
              The parent holds application state and passes read-only props down to child components.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={triggerIllegalMutation}
              className="px-3 py-1.5 rounded-lg bg-rose-950/60 border border-rose-500/50 hover:bg-rose-900/60 text-rose-300 text-xs font-medium flex items-center gap-1.5 transition-all shadow-sm"
            >
              <ShieldAlert className="w-3.5 h-3.5" /> Test Props Mutation Shield
            </button>
          </div>
        </div>

        {/* Sliders and Toggles to mutate parent state */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80">
          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Power Generator (State):</span>
              <span className="font-mono text-cyan-400 font-bold">{roverBattery}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={roverBattery}
              onChange={e => {
                setRoverBattery(Number(e.target.value));
                sounds.playClick();
              }}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Radar Frequency:</span>
              <span className="font-mono text-indigo-400 font-bold">{radarFreq} MHz</span>
            </div>
            <input
              type="range"
              min="1000"
              max="2400"
              step="50"
              value={radarFreq}
              onChange={e => {
                setRadarFreq(Number(e.target.value));
                sounds.playClick();
              }}
              className="w-full accent-indigo-400 cursor-pointer"
            />
          </div>

          <div className="flex flex-col justify-end">
            <button
              onClick={() => {
                sounds.playSwitch();
                setDrillActive(d => !d);
              }}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                drillActive ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Zap className="w-3.5 h-3.5" /> {drillActive ? 'Drill Active [ENGAGED]' : 'Drill Offline [IDLE]'}
            </button>
          </div>
        </div>
      </div>

      {attemptedMutation && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-3 rounded-xl bg-rose-950/70 border border-rose-500 text-rose-200 text-xs flex items-start gap-3 shadow-lg shadow-rose-950/40"
        >
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <strong>TypeError: Cannot assign to read only property 'powerLevel' of object '#&lt;Object&gt;'</strong>
            <p className="mt-1 text-rose-300/80">
              In React, props are completely immutable (enforced by Object.freeze in development). Child components must never mutate props received from a parent. To change data, call a callback function supplied by the parent!
            </p>
          </div>
        </motion.div>
      )}

      {/* Children Components Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Child Module 1: Battery */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-cyan-400 flex items-center gap-1.5">
                <BatteryCharging className="w-4 h-4" /> &lt;BatteryMonitor /&gt;
              </span>
              <span className="text-[10px] font-mono text-slate-500">Child A</span>
            </div>
            <p className="text-xs text-slate-400">Receives <code className="text-cyan-300">power={roverBattery}</code></p>
          </div>

          <div className="my-4">
            <div className="w-full bg-slate-950 rounded-full h-3 p-0.5 border border-slate-800">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                style={{ width: `${roverBattery}%` }}
                animate={{ width: `${roverBattery}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono mt-1.5 text-slate-400">
              <span>Status: {roverBattery > 20 ? 'Nominal' : 'Critical Low'}</span>
              <span className="text-emerald-400 font-bold">{roverBattery}%</span>
            </div>
          </div>

          <div className="text-[11px] font-mono text-slate-500">
            props.power: read-only
          </div>
        </div>

        {/* Child Module 2: Radar */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-indigo-400 flex items-center gap-1.5">
                <Radio className="w-4 h-4" /> &lt;SubSurfaceRadar /&gt;
              </span>
              <span className="text-[10px] font-mono text-slate-500">Child B</span>
            </div>
            <p className="text-xs text-slate-400">Receives <code className="text-indigo-300">frequency={radarFreq}</code></p>
          </div>

          <div className="my-4 p-3 rounded-lg bg-slate-950 border border-slate-800 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4000 / radarFreq, ease: 'linear' }}
              className="w-10 h-10 border-2 border-dashed border-indigo-400 rounded-full mx-auto mb-2"
            />
            <span className="text-xs font-mono text-indigo-300">{radarFreq} MHz Sweep</span>
          </div>

          <div className="text-[11px] font-mono text-slate-500">
            props.frequency: read-only
          </div>
        </div>

        {/* Child Module 3: Composition with Children Slot */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-purple-500/40 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-purple-400 flex items-center gap-1.5">
                <Cpu className="w-4 h-4" /> &lt;PayloadBay&gt;
              </span>
              <span className="text-[10px] font-mono text-purple-400 bg-purple-950 px-1.5 py-0.5 rounded">
                props.children
              </span>
            </div>
            <p className="text-xs text-slate-400">Composition container utilizing <code className="text-purple-300">children</code> projection.</p>
          </div>

          <div className="my-4 p-3 rounded-lg bg-slate-950 border border-dashed border-purple-500/40">
            {drillActive ? (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-xs text-amber-300 font-mono"
              >
                <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Drill bit spinning at 4,500 RPM</span>
              </motion.div>
            ) : (
              <span className="text-xs text-slate-500 italic font-mono">Payload Bay currently in standby</span>
            )}
          </div>

          <div className="text-[11px] font-mono text-slate-500">
            {drillActive ? '&lt;DrillTool /&gt; injected' : 'Empty children slot'}
          </div>
        </div>
      </div>
    </div>
  );
};

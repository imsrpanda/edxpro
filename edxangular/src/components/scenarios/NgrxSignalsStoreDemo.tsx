import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, BatteryCharging, Radio, Compass, AlertOctagon, Wrench, Shield, CheckCircle2 } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const NgrxSignalsStoreDemo: React.FC = () => {
  // Simulating @ngrx/signals state:
  const [battery, setBattery] = useState<number>(85);
  const [motorRpm, setMotorRpm] = useState<number>(1200);
  const [samplesCollected, setSamplesCollected] = useState<number>(4);
  const [roverStatus, setRoverStatus] = useState<'EXPLORING' | 'CHARGING' | 'EMERGENCY_STOP'>('EXPLORING');

  // withComputed:
  const batteryHealth = battery > 50 ? 'OPTIMAL' : battery > 20 ? 'LOW WARNING' : 'CRITICAL';
  const estimatedRangeKm = +((battery * 1.8).toFixed(1));

  // withMethods handlers (patchState):
  const handleDrive = () => {
    if (battery <= 5) {
      sounds.playError();
      alert('Battery depleted! Deploy solar panels to recharge.');
      return;
    }
    sounds.playClick();
    setBattery(b => Math.max(0, b - 5));
    setMotorRpm(2400);
    setRoverStatus('EXPLORING');
  };

  const handleCollectSample = () => {
    sounds.playSuccess();
    setSamplesCollected(s => s + 1);
    setBattery(b => Math.max(0, b - 8));
  };

  const handleRecharge = () => {
    sounds.playSwitch();
    setBattery(100);
    setMotorRpm(0);
    setRoverStatus('CHARGING');
  };

  const handleEmergencyStop = () => {
    sounds.playError();
    setMotorRpm(0);
    setRoverStatus('EMERGENCY_STOP');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Radio className="w-5 h-5 text-rose-500" /> Mars Rover Telemetry Bank: @ngrx/signals SignalStore
          </h3>
          <p className="text-xs text-slate-400">
            State management without boilerplate: <code className="text-rose-400">withState</code>, <code className="text-cyan-400">withComputed</code>, and <code className="text-purple-400">withMethods</code>.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300">
          <Layers className="w-3.5 h-3.5" /> Zero Reducers • Pure Signals
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side: Rover Telemetry Console */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Active Telemetry Store
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold ${
              roverStatus === 'EXPLORING' 
                ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/30' 
                : roverStatus === 'CHARGING'
                ? 'bg-amber-950 text-amber-400 border border-amber-500/30'
                : 'bg-rose-950 text-rose-400 border border-rose-500/30'
            }`}>
              STATUS: {roverStatus}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            {/* Battery Box */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400 flex items-center gap-1.5">
                <BatteryCharging className="w-4 h-4 text-emerald-400" /> Battery Level:
              </span>
              <div className="text-xl font-bold text-emerald-400">{battery}%</div>
              <div className="text-[10px] text-slate-500">Health: {batteryHealth}</div>
            </div>

            {/* Estimated Range Box */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-cyan-400" /> withComputed Range:
              </span>
              <div className="text-xl font-bold text-cyan-400">{estimatedRangeKm} km</div>
              <div className="text-[10px] text-slate-500">Auto-calculated from battery</div>
            </div>

            {/* Motor RPM */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400">Motor Thrusters:</span>
              <div className="text-xl font-bold text-purple-400">{motorRpm} RPM</div>
              <div className="text-[10px] text-slate-500">Telemetry Channel #4</div>
            </div>

            {/* Scientific Samples */}
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-slate-400">Rock Samples:</span>
              <div className="text-xl font-bold text-amber-400">{samplesCollected} Drilled</div>
              <div className="text-[10px] text-slate-500">Organic matter analysis</div>
            </div>
          </div>

          {/* Action Buttons (withMethods) */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] font-mono text-slate-400 block">// withMethods: patchState(store, ...)</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleDrive}
                className="py-2 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all"
              >
                Drive Rover (-5% Power)
              </button>
              <button
                onClick={handleCollectSample}
                className="py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all"
              >
                Drill Sample (+1 Crate)
              </button>
              <button
                onClick={handleRecharge}
                className="py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all"
              >
                Solar Recharge (100%)
              </button>
              <button
                onClick={handleEmergencyStop}
                className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400 text-xs font-bold transition-all"
              >
                Emergency Abort
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Architecture Code Comparison */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            @ngrx/signals vs Legacy Redux
          </span>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-rose-300 space-y-2">
            <div className="text-slate-500">// Modern SignalStore Definition:</div>
            <pre>
              <code>{`export const RoverStore = signalStore(
  { providedIn: 'root' },
  withState({ battery: 85, rpm: 1200 }),
  withComputed(({ battery }) => ({
    rangeKm: computed(() => battery() * 1.8)
  })),
  withMethods((store) => ({
    drive() {
      patchState(store, (s) => ({ battery: s.battery - 5 }));
    }
  }))
);`}</code>
            </pre>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-slate-400 space-y-1">
            <strong className="text-slate-200 block">Why developers love SignalStore:</strong>
            <p>
              Zero Actions. Zero Reducers. Zero Selectors. Zero Effects boilerplate. You write standard TypeScript functions that patch state atomically, and components read signals like <code className="text-cyan-400">roverStore.rangeKm()</code> directly!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

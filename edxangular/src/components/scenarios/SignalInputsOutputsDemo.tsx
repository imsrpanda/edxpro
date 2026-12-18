import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, ArrowDown, ArrowUp, RefreshCw, Satellite, CheckCircle2, Heart } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const SignalInputsOutputsDemo: React.FC = () => {
  // Parent Component State
  const [satelliteName, setSatelliteName] = useState<string>('Voyager-3 Probe');
  const [signalFrequencyMhz, setSignalFrequencyMhz] = useState<number>(1420);
  const [isAntennaActive, setIsAntennaActive] = useState<boolean>(true);
  const [telemetryLog, setTelemetryLog] = useState<string[]>(['Ground Station linked to Voyager-3']);
  const [likeCount, setLikeCount] = useState<number>(12);

  // Derived in Child via computed()
  const wavelengthCm = +(29979.2458 / signalFrequencyMhz).toFixed(2);

  const handleTuneFreq = (delta: number) => {
    sounds.playClick();
    setSignalFrequencyMhz(f => Math.max(100, f + delta));
  };

  const handleChildPing = () => {
    sounds.playSuccess();
    const time = new Date().toLocaleTimeString();
    setTelemetryLog(prev => [`[${time}] Child emitted: Discovery Packet Received!`, ...prev.slice(0, 3)]);
  };

  const handleModelToggle = () => {
    sounds.playSwitch();
    setIsAntennaActive(a => !a);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Satellite className="w-5 h-5 text-rose-500" /> Deep Space Probe: Signal Inputs & Outputs Lab
          </h3>
          <p className="text-xs text-slate-400">
            Learn modern Angular 17.1+ <code className="text-rose-400">input()</code>, <code className="text-cyan-400">output()</code>, and <code className="text-purple-400">model()</code> primitives.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300">
          <Radio className="w-3.5 h-3.5" /> Signal Reactivity
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Parent Station */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-rose-400 font-bold">
              Parent Ground Station Component
            </span>
            <span className="text-[10px] font-mono bg-rose-950 text-rose-300 px-2 py-0.5 rounded">
              State Owner
            </span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <span className="text-slate-400">Probe Identifier:</span>
              <input
                type="text"
                value={satelliteName}
                onChange={e => setSatelliteName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Transmitter Frequency:</span>
                <span className="text-cyan-400 font-bold">{signalFrequencyMhz} MHz</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleTuneFreq(-50)}
                  className="flex-1 py-1 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 font-semibold"
                >
                  -50 MHz
                </button>
                <button
                  onClick={() => handleTuneFreq(50)}
                  className="flex-1 py-1 rounded bg-rose-600 hover:bg-rose-500 text-white font-semibold"
                >
                  +50 MHz
                </button>
              </div>
            </div>

            {/* Banana-in-a-box model signal sync */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
              <div>
                <div className="text-slate-300 font-bold">[(antennaActive)]="isAntennaActive"</div>
                <div className="text-[10px] text-slate-500">Two-way model() signal</div>
              </div>
              <button
                onClick={handleModelToggle}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isAntennaActive ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isAntennaActive ? 'POWERED ON' : 'STANDBY'}
              </button>
            </div>
          </div>
        </div>

        {/* Child Satellite Probe */}
        <div className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold">
              Child Probe: &lt;app-satellite-probe&gt;
            </span>
            <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded">
              input() & output()
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">name = input.required():</span>
              <span className="text-rose-400 font-bold">{satelliteName}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">freq = input(1420):</span>
              <span className="text-cyan-400 font-bold">{signalFrequencyMhz} MHz</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">wavelength = computed():</span>
              <span className="text-emerald-400 font-bold">{wavelengthCm} cm</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-slate-400">antenna = model():</span>
              <span className={isAntennaActive ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
                {isAntennaActive ? 'ONLINE (100% Signal)' : 'OFFLINE'}
              </span>
            </div>

            <button
              onClick={handleChildPing}
              className="w-full py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all mt-2"
            >
              (output)="onPing.emit()" → Send Telemetry Ping
            </button>
          </div>

          {/* Telemetry Logs */}
          <div className="space-y-1.5 font-mono text-[11px]">
            <span className="text-slate-500 uppercase text-[10px]">Received Telemetry:</span>
            {telemetryLog.map((log, idx) => (
              <div key={idx} className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-300">
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

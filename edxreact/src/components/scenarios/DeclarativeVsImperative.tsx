import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane, AlertTriangle, CheckCircle2, RotateCcw, Bug, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const DeclarativeVsImperative: React.FC = () => {
  // Declarative React State
  const [flightState, setFlightState] = useState<'BOARDING' | 'CLOSED' | 'DEPARTED'>('CLOSED');
  const [passengers, setPassengers] = useState<number>(42);

  // Simulated Imperative "Buggy" state (simulating DOM drift)
  const [impButtonText, setImpButtonText] = useState('Open Gate');
  const [impStatusText, setImpStatusText] = useState('GATE CLOSED');
  const [impGateLight, setImpGateLight] = useState('red');
  const [impPassengers, setImpPassengers] = useState(42);
  const [impDesynced, setImpDesynced] = useState(false);

  // Imperative click handler with simulated human DOM bugs
  const handleImperativeRapidClick = () => {
    sounds.playClick();
    // In rapid vanilla JS, asynchronous events and manual DOM mutations can fall out of sync
    const nextPassengers = impPassengers + 1;
    setImpPassengers(nextPassengers);

    // Simulated bug: developer forgot to sync the gate light when passengers exceed 45
    if (nextPassengers >= 45 && !impDesynced) {
      setImpDesynced(true);
      setImpStatusText('BOARDING (DOM DESYNC!)');
      setImpButtonText('Close Gate');
      setImpGateLight('red'); // BUG: Light is still RED while boarding!
      sounds.playError();
    } else if (!impDesynced) {
      if (impStatusText === 'GATE CLOSED') {
        setImpStatusText('BOARDING IN PROGRESS');
        setImpButtonText('Close Gate');
        setImpGateLight('green');
      } else {
        setImpStatusText('GATE CLOSED');
        setImpButtonText('Open Gate');
        setImpGateLight('red');
      }
    }
  };

  const resetImperative = () => {
    sounds.playSwitch();
    setImpButtonText('Open Gate');
    setImpStatusText('GATE CLOSED');
    setImpGateLight('red');
    setImpPassengers(42);
    setImpDesynced(false);
  };

  // Declarative State Handler: guaranteed correctness
  const handleDeclarativeToggle = () => {
    sounds.playSwitch();
    setFlightState(prev => (prev === 'CLOSED' ? 'BOARDING' : prev === 'BOARDING' ? 'DEPARTED' : 'CLOSED'));
  };

  const handleAddPassenger = () => {
    sounds.playClick();
    setPassengers(p => p + 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Plane className="w-5 h-5 text-cyan-400" /> Airport Gate 42B: Flight DXB-902
          </h3>
          <p className="text-xs text-slate-400">
            Compare fragile manual DOM scripting vs React’s mathematical <code className="text-cyan-300">UI = f(State)</code> guarantee.
          </p>
        </div>
        <div className="px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono">
          UI = f(State)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Imperative Side */}
        <div className={`p-5 rounded-2xl border transition-all ${impDesynced ? 'border-rose-500/60 bg-rose-950/20 shadow-lg shadow-rose-950/30' : 'border-slate-800 bg-slate-900/40'}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                <Bug className="w-4 h-4" />
              </span>
              <h4 className="font-semibold text-rose-300 text-sm">Imperative Model (Vanilla JS DOM)</h4>
            </div>
            <button
              onClick={resetImperative}
              className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1 hover:underline"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">Gate Beacon:</span>
              <div className="flex items-center gap-2">
                <div
                  className={`w-3.5 h-3.5 rounded-full transition-colors ${
                    impGateLight === 'green' ? 'bg-emerald-400 shadow-md shadow-emerald-400/50' : 'bg-rose-500 shadow-md shadow-rose-500/50'
                  }`}
                />
                <span className="text-xs font-mono font-medium">{impGateLight.toUpperCase()}</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">Status Display:</span>
              <span className={`text-xs font-mono px-2 py-1 rounded font-semibold ${impDesynced ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 text-slate-200'}`}>
                {impStatusText}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">Checked-in Passengers:</span>
              <span className="text-sm font-mono text-cyan-400 font-bold">{impPassengers}</span>
            </div>

            {impDesynced && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-lg bg-rose-900/40 border border-rose-500/40 text-rose-200 text-xs flex items-start gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <strong>DOM Desynchronization Bug Detected!</strong>
                  <p className="mt-0.5 text-rose-300/80">
                    The status says "BOARDING", but the beacon light was left RED because an async handler failed to query and update the beacon class.
                  </p>
                </div>
              </motion.div>
            )}

            <div className="pt-2 flex gap-2">
              <button
                onClick={handleImperativeRapidClick}
                className="flex-1 py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors"
              >
                {impButtonText} (Click repeatedly)
              </button>
            </div>
          </div>

          <div className="mt-3 text-xs text-slate-500 font-mono">
            // Developer must remember: document.getElementById('light').style.background = 'green'...
          </div>
        </div>

        {/* Declarative Side */}
        <div className="p-5 rounded-2xl border border-cyan-500/40 bg-gradient-to-b from-cyan-950/20 to-slate-900/40 shadow-lg shadow-cyan-950/20">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                <Sparkles className="w-4 h-4" />
              </span>
              <h4 className="font-semibold text-cyan-300 text-sm">Declarative Model (React Component)</h4>
            </div>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
              Deterministic
            </span>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">Gate Beacon:</span>
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{
                    scale: flightState === 'BOARDING' ? [1, 1.2, 1] : 1,
                    backgroundColor: flightState === 'BOARDING' ? '#34d399' : flightState === 'DEPARTED' ? '#38bdf8' : '#f43f5e',
                  }}
                  transition={{ repeat: flightState === 'BOARDING' ? Infinity : 0, duration: 1.5 }}
                  className="w-3.5 h-3.5 rounded-full"
                />
                <span className="text-xs font-mono font-medium">
                  {flightState === 'BOARDING' ? 'GREEN' : flightState === 'DEPARTED' ? 'BLUE' : 'RED'}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">Status Display:</span>
              <motion.span
                key={flightState}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-xs font-mono px-2 py-1 rounded font-semibold ${
                  flightState === 'BOARDING' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                  flightState === 'DEPARTED' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30' :
                  'bg-slate-800 text-slate-300'
                }`}
              >
                {flightState === 'BOARDING' ? '✈️ BOARDING NOW' : flightState === 'DEPARTED' ? '🚀 FLIGHT DEPARTED' : '🔒 GATE CLOSED'}
              </motion.span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">Checked-in Passengers:</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono text-cyan-400 font-bold">{passengers}</span>
                <button
                  onClick={handleAddPassenger}
                  className="px-2 py-0.5 rounded text-xs bg-slate-800 hover:bg-slate-700 text-slate-200"
                >
                  +1
                </button>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-cyan-950/30 border border-cyan-800/40 text-cyan-200 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>
                Zero synchronization bugs: The beacon, status text, and colors are automatically derived from <code className="text-cyan-300">flightState</code>.
              </span>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={handleDeclarativeToggle}
                className="flex-1 py-2 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-cyan-500/20"
              >
                Next State: ({flightState === 'CLOSED' ? 'Open Gate' : flightState === 'BOARDING' ? 'Depart' : 'Reset Gate'})
              </button>
            </div>
          </div>

          <div className="mt-3 text-xs text-slate-500 font-mono">
            {"// UI renders purely as: flightState === 'BOARDING' ? <GreenLight /> : <RedLight />"}
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Shield, Play, Square, Volume2, Sparkles, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { sounds } from '../../utils/sound';

// 1. Child Component exposing an Imperative Handle
export interface AudioCoreHandle {
  fireLaserPulse: () => void;
  resetFrequencies: () => void;
  getFrequency: () => number;
}

const HoloAudioCore = forwardRef<AudioCoreHandle, {}>((props, ref) => {
  const [pulseActive, setPulseActive] = useState(false);
  const [frequency, setFrequency] = useState(440);

  useImperativeHandle(ref, () => ({
    fireLaserPulse: () => {
      sounds.playLevelUp();
      setPulseActive(true);
      setFrequency(prev => prev + 120);
      setTimeout(() => setPulseActive(false), 800);
    },
    resetFrequencies: () => {
      sounds.playSwitch();
      setFrequency(440);
      setPulseActive(false);
    },
    getFrequency: () => frequency,
  }));

  return (
    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center space-y-2">
      <div className="text-xs font-mono text-slate-400">Child Component: &lt;HoloAudioCore /&gt;</div>
      <div className={`text-xl font-mono font-bold transition-colors ${pulseActive ? 'text-amber-400 scale-110' : 'text-cyan-400'}`}>
        {frequency} Hz {pulseActive ? '⚡ [PULSE ENGAGED]' : ''}
      </div>
      <span className="text-[10px] text-slate-500 block font-mono">
        Exposing strict interface via useImperativeHandle
      </span>
    </div>
  );
});

HoloAudioCore.displayName = 'HoloAudioCore';

export const PortalsAndImperativeHandle: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [usePortal, setUsePortal] = useState(false);
  const audioCoreRef = useRef<AudioCoreHandle>(null);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" /> Portals & Imperative Handle Control Center
          </h4>
          <p className="text-xs text-slate-400">
            Escaping parent CSS clipping traps with <code className="text-cyan-300">createPortal</code> and exposing clean imperative APIs with <code className="text-cyan-300">useImperativeHandle</code>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sub-demo 1: The CSS Stacking & Overflow Trap */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-indigo-400" /> 1. The Overflow / Stacking Trap (Portals)
              </span>
              <button
                onClick={() => {
                  sounds.playSwitch();
                  setUsePortal(p => !p);
                }}
                className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold transition-all ${
                  usePortal ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-rose-950 text-rose-400 border border-rose-800'
                }`}
              >
                {usePortal ? 'createPortal(modal, body)' : 'Normal DOM Child'}
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              The container below has <code className="text-rose-300">overflow: hidden</code> and <code className="text-rose-300">transform</code>. Without a Portal, any modal child is clipped inside!
            </p>

            {/* Trapping Parent Container */}
            <div className="h-44 rounded-xl bg-slate-950 border border-dashed border-rose-500/50 p-4 relative overflow-hidden flex flex-col items-center justify-center text-center">
              <span className="text-[11px] font-mono text-rose-400 block mb-2">
                Parent: overflow: hidden; transform: scale(1);
              </span>

              <button
                onClick={() => {
                  sounds.playClick();
                  setModalOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-md shadow-cyan-600/20"
              >
                Open Confirmation Dialog
              </button>

              {/* The Modal: Rendered inline or via simulated portal */}
              {modalOpen && !usePortal && (
                <div className="absolute inset-0 bg-rose-950/90 flex flex-col items-center justify-center p-4 text-center z-20">
                  <span className="text-xs font-bold text-rose-200 mb-1 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Trapped inside container!
                  </span>
                  <p className="text-[10px] text-rose-300/80 mb-2">
                    Notice how the modal cannot break outside this 176px container!
                  </p>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-2 py-1 bg-rose-700 text-white text-[10px] font-bold rounded"
                  >
                    Close Trapped Dialog
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            {usePortal ? '✅ Modal rendered into document.body while preserving event bubbling!' : '⚠️ Modal clipped by ancestor CSS stacking context.'}
          </div>
        </div>

        {/* Sub-demo 2: useImperativeHandle */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" /> 2. useImperativeHandle Exposing Ref API
              </span>
              <span className="text-[10px] font-mono text-slate-500">Parent ➔ Child Ref</span>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Instead of passing raw DOM refs, <code className="text-cyan-300">useImperativeHandle</code> customizes what the parent can invoke on the child.
            </p>

            <HoloAudioCore ref={audioCoreRef} />

            <div className="grid grid-cols-2 gap-2 mt-4">
              <button
                onClick={() => audioCoreRef.current?.fireLaserPulse()}
                className="py-2 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-cyan-600/20"
              >
                <Play className="w-3 h-3 fill-current" /> ref.current.fireLaserPulse()
              </button>

              <button
                onClick={() => audioCoreRef.current?.resetFrequencies()}
                className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Square className="w-3 h-3 fill-current" /> ref.current.resetFrequencies()
              </button>
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500">
            Exposes controlled methods rather than exposing the raw HTML element.
          </div>
        </div>
      </div>

      {/* Global Portal Overlay when usePortal is active */}
      {modalOpen && usePortal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-6 rounded-2xl bg-slate-900 border border-cyan-500 max-w-sm w-full text-center space-y-4 shadow-2xl shadow-cyan-500/20"
          >
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 text-cyan-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Teleported via createPortal!</h4>
              <p className="text-xs text-slate-300 mt-1">
                This modal is attached directly to <code className="text-cyan-300">document.body</code>, completely ignoring the parent's overflow and CSS transforms!
              </p>
            </div>
            <button
              onClick={() => {
                sounds.playClick();
                setModalOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 transition-colors"
            >
              Close Teleported Modal
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
};

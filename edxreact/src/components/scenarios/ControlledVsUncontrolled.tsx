import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Lock, Eye, Key, CheckCircle, AlertCircle } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ControlledVsUncontrolled: React.FC = () => {
  // Controlled Form State
  const [controlledPasscode, setControlledPasscode] = useState<string>('');
  const [controlledSanitized, setControlledSanitized] = useState<string>('');
  const [controlledRenders, setControlledRenders] = useState<number>(0);

  // Uncontrolled Form Ref
  const uncontrolledInputRef = useRef<HTMLInputElement>(null);
  const [uncontrolledSubmittedVal, setUncontrolledSubmittedVal] = useState<string | null>(null);
  const [uncontrolledRenders] = useState<number>(1); // Stays constant!

  // Password entropy score calculation
  const calculateEntropy = (str: string) => {
    let score = 0;
    if (str.length >= 8) score += 25;
    if (/[A-Z]/.test(str)) score += 25;
    if (/[0-9]/.test(str)) score += 25;
    if (/[^A-Za-z0-9]/.test(str)) score += 25;
    return score;
  };

  const entropy = calculateEntropy(controlledPasscode);

  const handleControlledChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    sounds.playClick();
    const val = e.target.value.toUpperCase(); // Instant formatting
    setControlledPasscode(val);
    setControlledSanitized(val.replace(/[^A-Z0-9-]/g, ''));
    setControlledRenders(r => r + 1);
  };

  const handleUncontrolledSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playSuccess();
    if (uncontrolledInputRef.current) {
      setUncontrolledSubmittedVal(uncontrolledInputRef.current.value);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
        <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" /> Form Architecture: Single Source of Truth Showdown
        </h4>
        <p className="text-xs text-slate-400 mt-1">
          Type in both fields: observe keystroke re-render frequency, instant validation capabilities, and performance characteristics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Controlled Form */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-cyan-500/40 shadow-lg shadow-cyan-950/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-cyan-400 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Controlled Input (React State Truth)
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                Keystroke Renders: {controlledRenders}
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Value is pushed into state on every keypress. Enables instantaneous UI reactions, input masking, and live security telemetry.
            </p>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Access Security Code (Auto-Uppercased):</label>
                <input
                  type="text"
                  value={controlledPasscode}
                  onChange={handleControlledChange}
                  placeholder="TYPE-HERE-123"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-cyan-300 font-mono focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              {/* Entropy Bar */}
              <div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                  <span>Entropy Security Score:</span>
                  <span className={entropy >= 75 ? 'text-emerald-400' : 'text-amber-400'}>{entropy}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2 p-0.5 border border-slate-800">
                  <motion.div
                    className={`h-full rounded-full transition-all ${
                      entropy >= 75 ? 'bg-emerald-400' : entropy >= 50 ? 'bg-amber-400' : 'bg-rose-500'
                    }`}
                    style={{ width: `${entropy}%` }}
                  />
                </div>
              </div>

              <div className="p-2.5 rounded-lg bg-slate-950 font-mono text-[11px] text-slate-400 border border-slate-800 space-y-1">
                <div>Sanitized State: <span className="text-cyan-400 font-bold">{controlledSanitized || 'Empty'}</span></div>
                <div>Submit Button Status: <span className={entropy >= 75 ? 'text-emerald-400' : 'text-rose-400'}>{entropy >= 75 ? 'READY' : 'LOCKED (Requires 75%+ score)'}</span></div>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              disabled={entropy < 75}
              onClick={() => {
                sounds.playSuccess();
                alert(`Controlled passcode verified: ${controlledSanitized}`);
              }}
              className="w-full py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:hover:bg-cyan-500 text-slate-950 text-xs font-bold transition-all shadow-md shadow-cyan-500/20"
            >
              Authorize Security Level
            </button>
          </div>
        </div>

        {/* Uncontrolled Form */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-purple-500/40 shadow-lg shadow-purple-950/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-purple-400 flex items-center gap-2">
                <Key className="w-4 h-4" /> Uncontrolled Input (DOM Ref Truth)
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                Keystroke Renders: {uncontrolledRenders} (0 extra)
              </span>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Value is kept by the browser DOM node. React does NOT re-render when typing. Data is pulled synchronously via <code className="text-purple-300">useRef</code> on submit.
            </p>

            <form onSubmit={handleUncontrolledSubmit} className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Backup Terminal Key (DOM Uncontrolled):</label>
                <input
                  ref={uncontrolledInputRef}
                  defaultValue="SECRET-NODE-KEY"
                  type="text"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-purple-300 font-mono focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-1">
                <div className="text-[11px] font-mono text-purple-300">// No keystroke telemetry is possible here</div>
                <p>The component cannot validate or format text until the user clicks submit.</p>
              </div>

              {uncontrolledSubmittedVal && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-2.5 rounded-lg bg-purple-950/40 border border-purple-800 text-xs font-mono text-purple-200"
                >
                  Extracted via ref.current.value: <strong>{uncontrolledSubmittedVal}</strong>
                </motion.div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/20"
              >
                Extract Value via Ref (Submit)
              </button>
            </form>
          </div>

          <div className="pt-4 text-[11px] font-mono text-slate-500">
            Ideal for large tables with 1000s of inputs or quick file uploads.
          </div>
        </div>
      </div>
    </div>
  );
};

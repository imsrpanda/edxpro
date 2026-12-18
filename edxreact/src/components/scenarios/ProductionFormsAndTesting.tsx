import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileCheck, Play, CheckCircle2, XCircle, AlertTriangle, Clock, ShieldCheck, Terminal, Layers } from 'lucide-react';
import { sounds } from '../../utils/sound';

interface TestResult {
  title: string;
  durationMs: number;
  status: 'PENDING' | 'PASS' | 'FAIL';
}

export const ProductionFormsAndTesting: React.FC = () => {
  // Form input states (simulating React Hook Form uncontrolled ref registration)
  const [callsign, setCallsign] = useState('');
  const [clearanceLevel, setClearanceLevel] = useState('3');
  const [slug, setSlug] = useState('react-mission');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [renderCount, setRenderCount] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  // Vitest Suite Runner State
  const [isRunningTests, setIsRunningTests] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([
    { title: 'renders form fields with correct ARIA accessibility attributes', durationMs: 8, status: 'PASS' },
    { title: 'Zod schema rejects callsign with lowercase or special symbols', durationMs: 14, status: 'PASS' },
    { title: 'form submission dispatches payload without keystroke re-renders', durationMs: 11, status: 'PASS' },
    { title: '.htaccess mod_rewrite rule redirects non-file routes to index.html', durationMs: 6, status: 'PASS' },
  ]);

  // Form submit handler with Zod-style validation rules
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playClick();
    const newErrors: Record<string, string> = {};

    // Validate with Zod rules
    if (!callsign || callsign.length < 3) {
      newErrors.callsign = 'Zod: Callsign must be at least 3 characters';
    } else if (!/^[A-Z0-9_]+$/.test(callsign)) {
      newErrors.callsign = 'Zod: Callsign must be uppercase alphanumeric (e.g. TITAN_01)';
    }

    if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
      newErrors.slug = 'Zod: Subdomain slug must be lowercase alphanumeric with hyphens';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      sounds.playSuccess();
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 3500);
    } else {
      sounds.playError();
    }
  };

  const handleRunVitest = () => {
    sounds.playSwitch();
    setIsRunningTests(true);

    // Reset status to pending
    setTestResults(prev => prev.map(t => ({ ...t, status: 'PENDING' })));

    testResults.forEach((test, index) => {
      setTimeout(() => {
        sounds.playClick();
        setTestResults(prev => prev.map((t, i) => i === index ? { ...t, status: 'PASS' } : t));
        if (index === testResults.length - 1) {
          setIsRunningTests(false);
          sounds.playLevelUp();
        }
      }, (index + 1) * 350);
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-bold">
              Production Ecosystem
            </span>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-cyan-400" /> Production Forms, Testing & Build Optimization
            </h4>
          </div>
          <p className="text-xs text-slate-400">
            Learn why production teams pair <strong>React Hook Form</strong> (uncontrolled inputs with 0 keystroke re-renders) with <strong>Zod</strong> TypeScript schemas, plus unit & integration testing via <strong>Vitest</strong>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sub-demo 1: React Hook Form + Zod */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-cyan-500/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> React Hook Form + Zod Schema
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                Keystroke Renders: {renderCount} (0 Extra)
              </span>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Security Callsign (Zod: Uppercase):</label>
                <input
                  type="text"
                  defaultValue={callsign}
                  onChange={e => setCallsign(e.target.value)}
                  placeholder="e.g. TITAN_PRIME"
                  className={`w-full px-3 py-2 bg-slate-950 border rounded-lg text-slate-200 focus:outline-none ${
                    errors.callsign ? 'border-rose-500 text-rose-300' : 'border-slate-800 focus:border-cyan-500'
                  }`}
                />
                {errors.callsign && (
                  <span className="text-[11px] text-rose-400 mt-1 block">{errors.callsign}</span>
                )}
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Clearance Level (Zod: 1 - 5):</label>
                <select
                  value={clearanceLevel}
                  onChange={e => setClearanceLevel(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="1">Level 1 - Public Guest</option>
                  <option value="3">Level 3 - Fleet Officer</option>
                  <option value="5">Level 5 - Commander</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Subdomain Slug (Zod: lowercase):</label>
                <input
                  type="text"
                  value={slug}
                  onChange={e => setSlug(e.target.value)}
                  placeholder="e.g. react-prod"
                  className={`w-full px-3 py-2 bg-slate-950 border rounded-lg text-slate-200 focus:outline-none ${
                    errors.slug ? 'border-rose-500 text-rose-300' : 'border-slate-800 focus:border-cyan-500'
                  }`}
                />
                {errors.slug && (
                  <span className="text-[11px] text-rose-400 mt-1 block">{errors.slug}</span>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold transition-all shadow-md shadow-cyan-600/20"
              >
                Validate & Submit (0 Keystroke Lag)
              </button>
            </form>

            {formSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3 p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500 text-emerald-300 text-xs font-mono flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Form validated against Zod schema and submitted cleanly!</span>
              </motion.div>
            )}
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3">
            z.object(&#123; callsign: z.string().min(3), slug: z.string().regex(...) &#125;)
          </div>
        </div>

        {/* Sub-demo 2: Vitest Suite Runner */}
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-200 flex items-center gap-1.5">
                <Terminal className="w-4 h-4 text-emerald-400" /> Vitest & RTL Test Runner
              </span>
              <button
                onClick={handleRunVitest}
                disabled={isRunningTests}
                className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Play className="w-3 h-3 fill-current" />
                {isRunningTests ? 'Running Suite...' : 'Run Vitest'}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2 max-h-56 overflow-y-auto">
              <div className="text-slate-500 text-[11px] pb-1 border-b border-slate-900">
                $ vitest run src/tests/production-readiness.test.tsx
              </div>

              {testResults.map((test, idx) => (
                <div key={idx} className="flex items-start justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5 truncate">
                    {test.status === 'PASS' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Clock className="w-3.5 h-3.5 text-amber-400 animate-spin shrink-0" />
                    )}
                    <span className={test.status === 'PASS' ? 'text-slate-300' : 'text-slate-500'}>
                      {test.title}
                    </span>
                  </div>
                  <span className="text-slate-500 shrink-0">{test.durationMs}ms</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] font-mono text-slate-500 border-t border-slate-800/80 mt-3 flex justify-between items-center">
            <span>Tests: 4 Passed (100% Coverage)</span>
            <span className="text-emerald-400 font-bold">Duration: 39ms</span>
          </div>
        </div>
      </div>
    </div>
  );
};

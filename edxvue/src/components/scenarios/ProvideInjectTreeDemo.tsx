import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, CheckCircle2, RotateCcw, Shield, Layers } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const ProvideInjectTreeDemo: React.FC = () => {
  const [theme, setTheme] = useState<'emerald' | 'cyan' | 'purple'>('emerald');
  const [pulse, setPulse] = useState<boolean>(false);

  const handleUpdateTheme = (t: 'emerald' | 'cyan' | 'purple') => {
    sounds.playSuccess();
    setPulse(true);
    setTheme(t);
    setTimeout(() => setPulse(false), 700);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-400 uppercase">
            Deep Component Tree DI Lab
          </span>
          <p className="text-xs text-slate-300">
            Transmit values through <code className="text-emerald-400">provide(ThemeKey)</code> and receive in deep descendants via <code className="text-emerald-400">inject(ThemeKey)</code>.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {(['emerald', 'cyan', 'purple'] as const).map(t => (
            <button
              key={t}
              onClick={() => handleUpdateTheme(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono capitalize transition-all ${
                theme === t ? 'bg-emerald-500 text-slate-950 font-bold shadow-md' : 'bg-slate-950 text-slate-400 border border-slate-800'
              }`}
            >
              {t} Theme
            </button>
          ))}
        </div>
      </div>

      {/* Component Tree Nodes */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        {/* Level 1: Root Provider */}
        <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center font-mono text-xs text-emerald-300">
          Level 1: &lt;AppRoot&gt; — provide(ThemeKey, '{theme}')
        </div>

        <div className="text-center text-slate-600 text-xs font-mono">▼ Quantum Conduit (Bypasses intermediate props) ▼</div>

        {/* Level 2 & 3: Intermediates */}
        <div className="grid grid-cols-2 gap-3 text-center font-mono text-xs text-slate-500">
          <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800 line-through">
            Level 2: &lt;DashboardLayout&gt; (No Props)
          </div>
          <div className="p-3 rounded-xl bg-slate-900/40 border border-slate-800 line-through">
            Level 3: &lt;UserSidebar&gt; (No Props)
          </div>
        </div>

        <div className="text-center text-slate-600 text-xs font-mono">▼ Injected Directly ▼</div>

        {/* Level 4: Consumer */}
        <motion.div 
          animate={{ scale: pulse ? [1, 1.04, 1] : 1 }}
          className={`p-4 rounded-xl border text-center font-mono text-xs transition-all ${
            theme === 'emerald' ? 'bg-emerald-950/60 border-emerald-500 text-emerald-200' :
            theme === 'cyan' ? 'bg-cyan-950/60 border-cyan-500 text-cyan-200' :
            'bg-purple-950/60 border-purple-500 text-purple-200'
          }`}
        >
          <span className="font-bold">Level 4: &lt;ThemeBadge&gt; — const theme = inject(ThemeKey)!</span>
          <p className="text-[11px] text-slate-400 mt-1">
            Active Theme Applied: <strong className="uppercase text-white">{theme}</strong>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

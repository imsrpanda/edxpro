import React, { useState } from 'react';
import { soundEffects } from '../../utils/sound';

export const WebComponentsShadowDomLab: React.FC = () => {
  const [userName, setUserName] = useState('Ada Lovelace');
  const [userRole, setUserRole] = useState('Principal Web Architect');
  const [themeMode, setThemeMode] = useState<'orange' | 'emerald' | 'purple'>('orange');
  const [shadowBoundaryActive, setShadowBoundaryActive] = useState<boolean>(true);

  const themeColors = {
    orange: {
      accent: '#F97316',
      bg: 'rgba(249, 115, 22, 0.1)',
      border: 'rgba(249, 115, 22, 0.3)',
    },
    emerald: {
      accent: '#10B981',
      bg: 'rgba(16, 185, 129, 0.1)',
      border: 'rgba(16, 185, 129, 0.3)',
    },
    purple: {
      accent: '#A855F7',
      bg: 'rgba(168, 85, 247, 0.1)',
      border: 'rgba(168, 85, 247, 0.3)',
    },
  };

  const currentTheme = themeColors[themeMode];

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-slate-900/80 border border-orange-500/30 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-orange-500/20 text-orange-400 border border-orange-500/30">
            HTML Web Components
          </span>
          <span className="text-slate-400 text-xs font-mono">&lt;template shadowrootmode="open"&gt; &bull; &lt;slot&gt; &bull; :host</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">
          Declarative Shadow DOM & Encapsulated Element Boundary
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Standardized native component encapsulation without node_modules. Declarative Shadow DOM allows full Server-Side Rendering (SSR) of custom elements with isolated internal DOM trees and content slot projection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
            Light DOM Slotted Data & Theme
          </h4>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Slotted Name (&lt;span slot="name"&gt;)</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Slotted Title (&lt;span slot="title"&gt;)</label>
            <input
              type="text"
              value={userRole}
              onChange={(e) => setUserRole(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950/80 border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">CSS Custom Property Piercing (--card-accent)</label>
            <div className="flex gap-2">
              {(['orange', 'emerald', 'purple'] as const).map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    soundEffects.click();
                    setThemeMode(color);
                  }}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-mono capitalize transition-all ${
                    themeMode === color
                      ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50 font-bold'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                soundEffects.switchTab();
                setShadowBoundaryActive(b => !b);
              }}
              className="w-full py-2.5 px-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-mono text-slate-200 flex items-center justify-between"
            >
              <span>Shadow Boundary Insulation</span>
              <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${shadowBoundaryActive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                {shadowBoundaryActive ? 'ISOLATED (True)' : 'LEAK SIMULATED'}
              </span>
            </button>
          </div>
        </div>

        {/* Live Visual Component & DOM Visualizer */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-3 mb-4 border-b border-slate-800">
              <span className="font-mono text-orange-400">&lt;user-card&gt; Web Component Render</span>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-300 font-mono">
                mode="open"
              </span>
            </div>

            {/* Custom Component Presentation */}
            <div
              style={{
                borderColor: currentTheme.border,
                backgroundColor: currentTheme.bg,
              }}
              className="p-5 rounded-2xl border-2 transition-all shadow-xl relative overflow-hidden"
            >
              <div className="flex items-center gap-4">
                <div
                  style={{ backgroundColor: currentTheme.accent }}
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-slate-950 text-2xl font-bold shadow-md shrink-0"
                >
                  {userName.charAt(0) || 'U'}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-white tracking-wide">
                      {userName}
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 bg-black/40 text-orange-400 rounded-full font-mono">
                      #shadow-root
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium">
                    {userRole}
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono">
                    slot="details" &bull; CSS Piercing Active
                  </p>
                </div>
              </div>

              {/* Internal Shadow Tree Badge */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Shadow DOM Scope: <strong className="text-white">:host</strong></span>
                <span>Isolated Stylesheet: <strong className="text-emerald-400">0% CSS Collisions</strong></span>
              </div>
            </div>
          </div>

          {/* Declarative HTML Code View */}
          <div className="bg-slate-900/90 rounded-xl p-4 border border-slate-800 font-mono text-xs text-slate-300 space-y-1 overflow-x-auto">
            <span className="text-slate-500 block mb-1 font-sans font-semibold text-[11px]">Declarative Shadow DOM Output (SSR Compatible):</span>
            <p className="text-orange-400">&lt;user-card&gt;</p>
            <p className="text-slate-400 pl-4">&lt;template shadowrootmode="open"&gt;</p>
            <p className="text-slate-500 pl-8">&lt;style&gt; :host &#123; border-color: var(--card-accent); &#125; &lt;/style&gt;</p>
            <p className="text-amber-300 pl-8">&lt;slot name="avatar"&gt;&lt;/slot&gt;</p>
            <p className="text-amber-300 pl-8">&lt;slot name="name"&gt;&lt;/slot&gt;</p>
            <p className="text-slate-400 pl-4">&lt;/template&gt;</p>
            <p className="text-emerald-300 pl-4">&lt;span slot="name"&gt;{userName}&lt;/span&gt;</p>
            <p className="text-orange-400">&lt;/user-card&gt;</p>
          </div>
        </div>
      </div>
    </div>
  );
};

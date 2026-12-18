import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, ArrowRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const JsxUnderTheHood: React.FC = () => {
  const [tagName, setTagName] = useState<'button' | 'div' | 'h2'>('button');
  const [accentColor, setAccentColor] = useState<'cyan' | 'purple' | 'emerald'>('cyan');
  const [textLabel, setTextLabel] = useState('Launch Mission');
  const [hasIcon, setHasIcon] = useState(true);

  const colors = {
    cyan: { bg: 'bg-cyan-500', text: 'text-cyan-400', border: 'border-cyan-500', hex: '#06b6d4' },
    purple: { bg: 'bg-purple-500', text: 'text-purple-400', border: 'border-purple-500', hex: '#a855f7' },
    emerald: { bg: 'bg-emerald-500', text: 'text-emerald-400', border: 'border-emerald-500', hex: '#10b981' },
  };

  const handleTagChange = (t: 'button' | 'div' | 'h2') => {
    sounds.playSwitch();
    setTagName(t);
  };

  const handleColorChange = (c: 'cyan' | 'purple' | 'emerald') => {
    sounds.playSwitch();
    setAccentColor(c);
  };

  return (
    <div className="space-y-6">
      {/* Interactive Controls */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-cyan-400" /> Live JSX Transpilation Playground
            </h4>
            <p className="text-xs text-slate-400">
              Customize the component below and watch the transpiler generate the <code className="text-cyan-300">React.createElement</code> call and the lightweight element object.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Tag:</span>
            {(['button', 'div', 'h2'] as const).map(t => (
              <button
                key={t}
                onClick={() => handleTagChange(t)}
                className={`px-2.5 py-1 rounded text-xs font-mono font-medium transition-all ${
                  tagName === t ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                &lt;{t}&gt;
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-800/80">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Theme:</span>
            {(['cyan', 'purple', 'emerald'] as const).map(c => (
              <button
                key={c}
                onClick={() => handleColorChange(c)}
                className={`w-5 h-5 rounded-full border-2 transition-transform ${
                  accentColor === c ? 'scale-125 border-white' : 'border-transparent opacity-70'
                } ${colors[c].bg}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <span className="text-xs text-slate-400">Label:</span>
            <input
              type="text"
              value={textLabel}
              onChange={e => {
                setTextLabel(e.target.value);
                sounds.playClick();
              }}
              className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 flex-1"
              placeholder="Button text..."
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={hasIcon}
              onChange={e => {
                sounds.playSwitch();
                setHasIcon(e.target.checked);
              }}
              className="rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-0"
            />
            Include Sparkle Icon
          </label>
        </div>
      </div>

      {/* 3-Stage Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Stage 1: JSX Syntax */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold text-cyan-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span> 1. JSX Syntax (You write)
            </span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto flex-1 flex flex-col justify-center border border-slate-800/80">
            <div className="text-slate-400">// JSX is syntax sugar</div>
            <div className="text-pink-400 mt-1">&lt;{tagName}</div>
            <div className="pl-4 text-amber-300">className=<span className="text-emerald-400">"cyber-{accentColor}"</span></div>
            <div className="pl-4 text-amber-300">id=<span className="text-emerald-400">"telemetry-btn"</span></div>
            <div className="text-pink-400">&gt;</div>
            {hasIcon && <div className="pl-4 text-purple-400">&lt;SparkleIcon /&gt;</div>}
            <div className="pl-4 text-slate-200">{textLabel || 'Empty'}</div>
            <div className="text-pink-400">&lt;/{tagName}&gt;</div>
          </div>
        </div>

        {/* Stage 2: Transpiled Output */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold text-purple-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-400"></span> 2. React.createElement()
            </span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto flex-1 flex flex-col justify-center border border-slate-800/80">
            <div className="text-slate-400">// Transpiler output</div>
            <div className="text-sky-400">React.<span className="text-amber-400 font-semibold">createElement</span>(</div>
            <div className="pl-4 text-emerald-400">'{tagName}',</div>
            <div className="pl-4 text-slate-300">{'{'}</div>
            <div className="pl-8 text-amber-300">className: <span className="text-emerald-400">'cyber-{accentColor}'</span>,</div>
            <div className="pl-8 text-amber-300">id: <span className="text-emerald-400">'telemetry-btn'</span></div>
            <div className="pl-4 text-slate-300">{'}'},</div>
            {hasIcon && <div className="pl-4 text-purple-400">React.createElement(SparkleIcon),</div>}
            <div className="pl-4 text-emerald-400">'{textLabel}'</div>
            <div className="text-sky-400">)</div>
          </div>
        </div>

        {/* Stage 3: Virtual DOM Node Object */}
        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-semibold text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> 3. React Element (Object)
            </span>
          </div>
          <div className="p-3 rounded-lg bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto flex-1 flex flex-col justify-center border border-slate-800/80">
            <div className="text-slate-400">// Plain JS Object in memory</div>
            <div>{'{'}</div>
            <div className="pl-4 text-rose-400 font-semibold flex items-center gap-1">
              $$typeof: <span className="text-yellow-400">Symbol(react.element)</span>
              <ShieldCheck className="w-3 h-3 text-emerald-400 inline" />
            </div>
            <div className="pl-4 text-amber-300">type: <span className="text-emerald-400">'{tagName}'</span>,</div>
            <div className="pl-4 text-amber-300">key: <span className="text-slate-500">null</span>,</div>
            <div className="pl-4 text-amber-300">ref: <span className="text-slate-500">null</span>,</div>
            <div className="pl-4 text-amber-300">props: {'{'}</div>
            <div className="pl-8 text-slate-300">className: <span className="text-emerald-400">'cyber-{accentColor}'</span>,</div>
            <div className="pl-8 text-slate-300">children: <span className="text-slate-400">[{hasIcon ? '[VNode], ' : ''}'{textLabel}']</span></div>
            <div className="pl-4 text-amber-300">{'}'}</div>
            <div>{'}'}</div>
          </div>
        </div>
      </div>

      {/* Live Visual Result */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Final Rendered DOM Element:</span>
          <p className="text-xs text-slate-500">The browser only receives real DOM nodes computed from this object.</p>
        </div>
        <div className="p-2">
          {tagName === 'button' ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => sounds.playClick()}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all ${
                accentColor === 'cyan' ? 'bg-cyan-500 text-slate-950 shadow-cyan-500/25' :
                accentColor === 'purple' ? 'bg-purple-500 text-white shadow-purple-500/25' :
                'bg-emerald-500 text-slate-950 shadow-emerald-500/25'
              }`}
            >
              {hasIcon && <Sparkles className="w-3.5 h-3.5" />}
              {textLabel || 'Button'}
            </motion.button>
          ) : tagName === 'h2' ? (
            <h2 className={`text-xl font-extrabold flex items-center gap-2 ${colors[accentColor].text}`}>
              {hasIcon && <Sparkles className="w-5 h-5" />}
              {textLabel || 'Heading'}
            </h2>
          ) : (
            <div className={`p-3 rounded-lg border flex items-center gap-2 text-xs font-medium bg-slate-950 ${colors[accentColor].border} ${colors[accentColor].text}`}>
              {hasIcon && <Sparkles className="w-4 h-4" />}
              {textLabel || 'Container Div'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Copy, Check, Sparkles, Sliders, Layers, Grid, Move, Eye } from 'lucide-react';

interface LiveCssPlaygroundProps {
  type?: 'boxmodel' | 'flexbox' | 'grid' | 'specificity' | 'position' | 'cascade' | 'animations' | 'has-selector';
}

export const LiveCssPlayground: React.FC<LiveCssPlaygroundProps> = ({ type = 'boxmodel' }) => {
  const [copied, setCopied] = useState(false);

  // Box Model States
  const [boxSizing, setBoxSizing] = useState<'border-box' | 'content-box'>('border-box');
  const [margin, setMargin] = useState(20);
  const [padding, setPadding] = useState(24);
  const [border, setBorder] = useState(4);
  const [width, setWidth] = useState(220);

  // Flexbox States
  const [flexDirection, setFlexDirection] = useState<'row' | 'column' | 'row-reverse'>('row');
  const [justifyContent, setJustifyContent] = useState<'flex-start' | 'center' | 'space-between' | 'space-around' | 'space-evenly'>('space-between');
  const [alignItems, setAlignItems] = useState<'stretch' | 'center' | 'flex-start' | 'flex-end'>('center');
  const [flexGap, setFlexGap] = useState(12);

  // Grid States
  const [gridCols, setGridCols] = useState(3);
  const [gridGap, setGridGap] = useState(16);

  // Positioning States
  const [positionType, setPositionType] = useState<'static' | 'relative' | 'absolute' | 'sticky'>('relative');
  const [posTop, setPosTop] = useState(16);
  const [posLeft, setPosLeft] = useState(20);

  // :has() selector State
  const [hasImage, setHasImage] = useState(true);
  const [isAlert, setIsAlert] = useState(false);

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // Render Box Model Interactive Playground
  if (type === 'boxmodel') {
    const totalRenderedWidth = boxSizing === 'content-box' 
      ? width + (padding * 2) + (border * 2)
      : width;

    const cssCode = `.card {
  box-sizing: ${boxSizing};
  width: ${width}px;
  padding: ${padding}px;
  border: ${border}px solid #38bdf8;
  margin: ${margin}px;
}`;

    return (
      <div className="rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Interactive Box Model Lab
            </h4>
          </div>
          <button
            onClick={() => copyCode(cssCode)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-300 hover:text-white hover:border-cyan-400 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied CSS' : 'Copy CSS'}</span>
          </button>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <label className="text-[11px] font-mono text-slate-400 block mb-1">box-sizing</label>
            <div className="flex gap-1">
              {(['border-box', 'content-box'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setBoxSizing(mode)}
                  className={`flex-1 py-1 px-1.5 rounded text-[10px] font-mono font-semibold transition-all ${
                    boxSizing === mode ? 'bg-cyan-500 text-white shadow-sm' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {mode.replace('-box', '')}
                </button>
              ))}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Padding</span>
              <span className="text-cyan-400 font-bold">{padding}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Border</span>
              <span className="text-amber-400 font-bold">{border}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="16"
              value={border}
              onChange={(e) => setBorder(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Margin</span>
              <span className="text-orange-400 font-bold">{margin}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={margin}
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full accent-orange-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Visual Diagram */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-950 rounded-xl border border-white/5 overflow-x-auto">
          {/* Margin Outer Box */}
          <div
            className="rounded-lg transition-all flex flex-col items-center justify-center relative shadow-inner"
            style={{
              backgroundColor: 'rgba(251, 146, 60, 0.15)',
              border: '1px dashed rgba(251, 146, 60, 0.6)',
              padding: `${margin}px`,
            }}
          >
            <span className="absolute top-1 left-2 text-[9px] font-mono uppercase text-orange-400 font-bold tracking-widest">
              margin: {margin}px
            </span>

            {/* Border Box */}
            <div
              className="rounded-md transition-all flex flex-col items-center justify-center relative"
              style={{
                backgroundColor: 'rgba(250, 204, 21, 0.18)',
                border: `${border}px solid #facc15`,
                padding: `${padding}px`,
              }}
            >
              <span className="absolute top-1 left-2 text-[9px] font-mono uppercase text-yellow-300 font-bold tracking-widest">
                border: {border}px
              </span>

              {/* Content Box */}
              <div
                className="rounded transition-all flex flex-col items-center justify-center p-4 text-center shadow-lg"
                style={{
                  backgroundColor: 'rgba(56, 189, 248, 0.25)',
                  border: '1px solid rgba(56, 189, 248, 0.8)',
                  width: `${width}px`,
                  minHeight: '75px',
                }}
              >
                <span className="text-[10px] font-mono uppercase text-cyan-300 font-bold">
                  Content Box
                </span>
                <span className="text-xs font-bold text-white mt-1">
                  Rendered: {totalRenderedWidth}px Wide
                </span>
                <span className="text-[10px] text-slate-300 font-mono mt-0.5">
                  ({boxSizing})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Flexbox Playground
  if (type === 'flexbox') {
    const cssCode = `.container {
  display: flex;
  flex-direction: ${flexDirection};
  justify-content: ${justifyContent};
  align-items: ${alignItems};
  gap: ${flexGap}px;
}`;

    return (
      <div className="rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Flexbox Alignment Sandbox
            </h4>
          </div>
          <button
            onClick={() => copyCode(cssCode)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-300 hover:text-white hover:border-cyan-400 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied CSS' : 'Copy CSS'}</span>
          </button>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <label className="text-[11px] font-mono text-slate-400 block mb-1">justify-content</label>
            <select
              value={justifyContent}
              onChange={(e) => setJustifyContent(e.target.value as any)}
              className="w-full bg-slate-800 text-xs text-white rounded p-1 border border-white/10"
            >
              <option value="flex-start">flex-start</option>
              <option value="center">center</option>
              <option value="space-between">space-between</option>
              <option value="space-around">space-around</option>
              <option value="space-evenly">space-evenly</option>
            </select>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <label className="text-[11px] font-mono text-slate-400 block mb-1">align-items</label>
            <select
              value={alignItems}
              onChange={(e) => setAlignItems(e.target.value as any)}
              className="w-full bg-slate-800 text-xs text-white rounded p-1 border border-white/10"
            >
              <option value="center">center</option>
              <option value="flex-start">flex-start</option>
              <option value="flex-end">flex-end</option>
              <option value="stretch">stretch</option>
            </select>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <label className="text-[11px] font-mono text-slate-400 block mb-1">flex-direction</label>
            <div className="flex gap-1">
              {(['row', 'column'] as const).map((dir) => (
                <button
                  key={dir}
                  onClick={() => setFlexDirection(dir)}
                  className={`flex-1 py-1 px-1.5 rounded text-[10px] font-mono font-semibold ${
                    flexDirection === dir ? 'bg-cyan-500 text-white' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {dir}
                </button>
              ))}
            </div>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>gap</span>
              <span className="text-cyan-400 font-bold">{flexGap}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="32"
              value={flexGap}
              onChange={(e) => setFlexGap(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Live Container Preview */}
        <div
          className="p-6 rounded-xl bg-slate-950 border border-cyan-500/30 min-h-[180px] transition-all flex"
          style={{
            flexDirection,
            justifyContent,
            alignItems,
            gap: `${flexGap}px`,
          }}
        >
          {['1. Product', '2. Pricing', '3. Reviews', '4. FAQ'].map((item, idx) => (
            <div
              key={item}
              className="px-4 py-3 rounded-xl bg-gradient-to-tr from-cyan-600/40 to-blue-600/30 border border-cyan-400/50 text-white text-xs font-bold shadow-md"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Grid Playground
  if (type === 'grid') {
    const cssCode = `.grid-container {
  display: grid;
  grid-template-columns: repeat(${gridCols}, 1fr);
  gap: ${gridGap}px;
}`;

    return (
      <div className="rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Grid className="w-4 h-4 text-emerald-400" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              CSS Grid Tracks Laboratory
            </h4>
          </div>
          <button
            onClick={() => copyCode(cssCode)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs text-slate-300 hover:text-white hover:border-emerald-400 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied CSS' : 'Copy CSS'}</span>
          </button>
        </div>

        <div className="flex items-center gap-6 mb-6">
          <div className="flex-1 p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Columns: repeat({gridCols}, 1fr)</span>
              <span className="text-emerald-400 font-bold">{gridCols} Cols</span>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              value={gridCols}
              onChange={(e) => setGridCols(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          <div className="flex-1 p-2.5 rounded-xl bg-slate-900/60 border border-white/5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Grid Gap</span>
              <span className="text-emerald-400 font-bold">{gridGap}px</span>
            </div>
            <input
              type="range"
              min="4"
              max="32"
              value={gridGap}
              onChange={(e) => setGridGap(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>
        </div>

        <div
          className="p-5 rounded-xl bg-slate-950 border border-emerald-500/30 transition-all grid"
          style={{
            gridTemplateColumns: `repeat(${gridCols}, 1fr)`,
            gap: `${gridGap}px`,
          }}
        >
          {['Alpha Track', 'Beta Blueprint', 'Gamma Matrix', 'Delta Unit', 'Epsilon Layer', 'Zeta Core'].map((name, i) => (
            <div
              key={name}
              className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold flex flex-col justify-between h-24 shadow"
            >
              <span className="text-[10px] text-slate-400">Cell 0{i + 1}</span>
              <span className="text-white font-bold">{name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Specificity Calculator
  if (type === 'specificity') {
    return (
      <div className="rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          Specificity Weight Comparison
        </h4>
        <div className="space-y-3">
          {[
            { selector: '#hero-banner .title:hover', inline: 0, id: 1, classVal: 2, element: 0, total: '0-1-2-0', winner: true },
            { selector: '.header .nav-list li a', inline: 0, id: 0, classVal: 2, element: 2, total: '0-0-2-2', winner: false },
            { selector: 'body main article p span', inline: 0, id: 0, classVal: 0, element: 5, total: '0-0-0-5', winner: false },
          ].map((item) => (
            <div
              key={item.selector}
              className={`p-3.5 rounded-xl border flex items-center justify-between ${
                item.winner
                  ? 'bg-purple-950/30 border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.2)]'
                  : 'bg-slate-900/50 border-white/5'
              }`}
            >
              <div>
                <span className="font-mono text-xs font-bold text-white">{item.selector}</span>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  ID: {item.id} • Class/Pseudo-class: {item.classVal} • Elements: {item.element}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-purple-300">
                  {item.total}
                </span>
                {item.winner && (
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Highest Priority
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render :has() Relational Selector Demo
  if (type === 'has-selector') {
    return (
      <div className="rounded-2xl border border-white/10 bg-slate-950/80 backdrop-blur-xl p-5 my-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-cyan-400" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              :has() Parent Relational Selector Demo
            </h4>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
            .card:has(img)
          </span>
        </div>

        <div className="flex gap-4 mb-5">
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={hasImage}
              onChange={(e) => setHasImage(e.target.checked)}
              className="accent-cyan-400"
            />
            <span>Include Hero Image Inside Card</span>
          </label>
        </div>

        {/* Card Component Preview */}
        <div
          className={`p-5 rounded-2xl border transition-all duration-300 ${
            hasImage
              ? 'bg-gradient-to-br from-slate-900 to-cyan-950/40 border-cyan-500/50 shadow-xl'
              : 'bg-slate-900/60 border-white/10'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono text-cyan-400">
              {hasImage ? 'Matched: .card:has(img) Applied!' : 'No match: default .card'}
            </span>
          </div>

          {hasImage && (
            <div className="w-full h-24 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 mb-3 flex items-center justify-center text-xs font-mono font-bold text-white">
              [img src="hero.jpg"]
            </div>
          )}

          <h5 className="text-sm font-bold text-white">Dynamic Article Card</h5>
          <p className="text-xs text-slate-300 mt-1">
            Notice how the entire card’s background, border, and elevation transform automatically when the child image is present!
          </p>
        </div>
      </div>
    );
  }

  return null;
};

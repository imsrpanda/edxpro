import React, { useState } from 'react';
import { soundEffects } from '../../utils/sound';

export const ResponsiveImageArtDirectionLab: React.FC = () => {
  const [viewportWidth, setViewportWidth] = useState<number>(1024);
  const [dpr, setDpr] = useState<number>(2);
  const [supportsAvif, setSupportsAvif] = useState<boolean>(true);
  const [supportsWebp, setSupportsWebp] = useState<boolean>(true);
  const [fetchPriority, setFetchPriority] = useState<'high' | 'auto' | 'low'>('high');

  // Determine active media & format chosen
  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  const isDesktop = viewportWidth >= 1024;

  const chosenFormat = supportsAvif ? 'AVIF (Next-Gen 65% smaller)' : supportsWebp ? 'WebP (Modern 30% smaller)' : 'JPEG (Universal Fallback)';
  const cropMode = isMobile ? 'Square 1:1 Portrait Art-Directed Crop' : isTablet ? '4:3 Mid-Shot Banner' : '16:9 Ultra-Wide Cinematic Crop';

  const simulatedEffectiveWidth = Math.round(viewportWidth * dpr);

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-slate-900/80 border border-orange-500/30 rounded-xl p-5 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-orange-500/20 text-orange-400 border border-orange-500/30">
            HTML5 Responsive Images
          </span>
          <span className="text-slate-400 text-xs font-mono">&lt;picture&gt; &bull; &lt;source media/type&gt; &bull; srcset/sizes</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">
          Art Direction & Next-Gen Format Ladders with Zero Layout Shift (CLS)
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          The browser engine selects candidate images before CSS or JavaScript execute. Test how <code className="text-orange-300">&lt;picture&gt;</code> switches image crops based on screen dimensions and serves AVIF/WebP based on format support.
        </p>
      </div>

      {/* Simulator Controls */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2 flex justify-between">
            <span>Simulated Viewport Width</span>
            <span className="text-orange-400 font-mono font-bold">{viewportWidth}px</span>
          </label>
          <input
            type="range"
            min={320}
            max={1440}
            step={10}
            value={viewportWidth}
            onChange={(e) => {
              setViewportWidth(Number(e.target.value));
              soundEffects.tap();
            }}
            className="w-full accent-orange-500 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
            <span>Mobile (320px)</span>
            <span>Tablet (768px)</span>
            <span>Desktop (1440px)</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Device Pixel Ratio (DPR Retina)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((val) => (
              <button
                key={val}
                onClick={() => {
                  soundEffects.click();
                  setDpr(val);
                }}
                className={`py-1.5 px-3 rounded-lg text-xs font-mono font-medium transition-all ${
                  dpr === val
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {val}x {val === 1 ? 'Standard' : val === 2 ? 'Retina' : 'Super'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-2">
            Browser Format Support Emulation
          </label>
          <div className="flex items-center gap-4 text-xs">
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input
                type="checkbox"
                checked={supportsAvif}
                onChange={(e) => {
                  soundEffects.tap();
                  setSupportsAvif(e.target.checked);
                }}
                className="rounded border-slate-700 text-orange-500 focus:ring-orange-500 bg-slate-900 cursor-pointer"
              />
              <span>AVIF</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
              <input
                type="checkbox"
                checked={supportsWebp}
                onChange={(e) => {
                  soundEffects.tap();
                  setSupportsWebp(e.target.checked);
                }}
                className="rounded border-slate-700 text-orange-500 focus:ring-orange-500 bg-slate-900 cursor-pointer"
              />
              <span>WebP</span>
            </label>
            <button
              onClick={() => {
                soundEffects.switchTab();
                setFetchPriority(p => p === 'high' ? 'auto' : p === 'auto' ? 'low' : 'high');
              }}
              className="text-[11px] px-2 py-1 bg-slate-800 hover:bg-slate-700 text-orange-400 rounded border border-orange-500/30 font-mono"
            >
              priority: {fetchPriority}
            </button>
          </div>
        </div>
      </div>

      {/* Live Visual Viewport Canvas */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
          <span className="font-mono">Simulated Render Canvas ({viewportWidth} &times; {Math.round(viewportWidth * 0.56)} px)</span>
          <span className="text-emerald-400 font-mono">DPR Fetch: {simulatedEffectiveWidth}w candidate</span>
        </div>

        {/* Viewport Frame */}
        <div className="flex justify-center bg-slate-900/60 p-4 rounded-lg border border-slate-800 overflow-hidden">
          <div
            style={{ width: `${Math.min(viewportWidth, 720)}px` }}
            className="transition-all duration-300 bg-slate-900 rounded-lg overflow-hidden border-2 border-orange-500/40 shadow-xl"
          >
            {/* The Responsive Visual Image */}
            <div className={`relative flex flex-col items-center justify-center p-8 text-center transition-all ${
              isMobile ? 'h-72 bg-gradient-to-b from-orange-600/30 to-amber-900/40' : isTablet ? 'h-60 bg-gradient-to-r from-orange-600/30 to-rose-900/40' : 'h-52 bg-gradient-to-tr from-amber-600/30 via-orange-600/20 to-slate-900'
            }`}>
              <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center mb-3 shadow-inner">
                {isMobile ? (
                  <span className="text-2xl">📱</span>
                ) : isTablet ? (
                  <span className="text-2xl">💻</span>
                ) : (
                  <span className="text-2xl">🖥️</span>
                )}
              </div>
              <p className="text-white font-bold text-sm mb-1">{cropMode}</p>
              <p className="text-xs text-orange-300 font-mono">{chosenFormat}</p>
              <div className="mt-3 flex gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] bg-black/40 text-slate-300 font-mono">
                  fetchpriority="{fetchPriority}"
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-black/40 text-slate-300 font-mono">
                  loading="eager"
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Active Browser Resolution Tree */}
        <div className="bg-slate-900/90 rounded-lg p-4 border border-slate-800 font-mono text-xs space-y-2">
          <div className="text-slate-400 font-sans font-semibold text-xs border-b border-slate-800 pb-1">
            Browser Pre-Parser Decision Flow:
          </div>
          <div className="space-y-1 text-slate-300">
            <p className={isMobile ? 'text-orange-400 font-bold' : 'text-slate-600'}>
              &lt;source media="(max-width: 639px)" srcset="hero-square.avif, hero-square.webp" /&gt; {isMobile && '← [MATCHED: Mobile Portrait Crop]'}
            </p>
            <p className={isTablet ? 'text-orange-400 font-bold' : 'text-slate-600'}>
              &lt;source media="(max-width: 1023px)" srcset="hero-mid.avif, hero-mid.webp" /&gt; {isTablet && '← [MATCHED: Tablet Mid-Banner]'}
            </p>
            <p className={isDesktop ? 'text-orange-400 font-bold' : 'text-slate-600'}>
              &lt;source media="(min-width: 1024px)" srcset="hero-wide.avif, hero-wide.webp" /&gt; {isDesktop && '← [MATCHED: Desktop Cinematic]'}
            </p>
            <p className="text-slate-500">
              &lt;img src="hero-fallback.jpg" width="1200" height="675" alt="Production Hero" /&gt;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

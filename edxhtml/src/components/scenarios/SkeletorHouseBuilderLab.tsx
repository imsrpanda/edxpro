import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Hammer, 
  Paintbrush, 
  Zap, 
  Sparkles, 
  Eye, 
  RotateCcw, 
  Bell, 
  Lightbulb, 
  CheckCircle2, 
  AlertCircle,
  Code,
  Flame
} from 'lucide-react';
import { sounds } from '../../utils/sound';
import confetti from 'canvas-confetti';

export const SkeletorHouseBuilderLab: React.FC = () => {
  // The 3 Web Pillars
  const [hasHtmlTags, setHasHtmlTags] = useState<boolean>(true);
  const [hasCss, setHasCss] = useState<boolean>(true);
  const [hasJs, setHasJs] = useState<boolean>(true);

  // Interactive Live Features (powered by JS)
  const [doorbellRings, setDoorbellRings] = useState<number>(0);
  const [porchLightOn, setPorchLightOn] = useState<boolean>(true);
  const [activeCodeTab, setActiveCodeTab] = useState<'html' | 'css' | 'js'>('html');

  // Trigger doorbell
  const handleRingDoorbell = () => {
    if (!hasJs) {
      sounds.playError();
      return;
    }
    sounds.playLevelUp();
    setDoorbellRings(prev => prev + 1);
    confetti({ particleCount: 25, spread: 50, origin: { y: 0.7 } });
  };

  // Toggle porch light
  const handleToggleLight = () => {
    if (!hasJs) {
      sounds.playError();
      return;
    }
    sounds.playSwitch();
    setPorchLightOn(prev => !prev);
  };

  // Quick Preset Handlers
  const handleStripCss = () => {
    sounds.playClick();
    setHasHtmlTags(true);
    setHasCss(false);
    setHasJs(true);
  };

  const handleCutPower = () => {
    sounds.playClick();
    setHasHtmlTags(true);
    setHasCss(true);
    setHasJs(false);
  };

  const handleRestoreAll = () => {
    sounds.playSuccess();
    setHasHtmlTags(true);
    setHasCss(true);
    setHasJs(true);
    confetti({ particleCount: 35, spread: 60 });
  };

  const handleRawTextBlob = () => {
    sounds.playError();
    setHasHtmlTags(false);
    setHasCss(false);
    setHasJs(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner: Meet Taggy */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-950/60 via-slate-900 to-amber-950/60 border border-orange-500/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-orange-500/50 shadow-lg shadow-orange-500/30 shrink-0">
            <img src="/images/taggy-blueprint-intro.jpg" alt="Taggy the Web Builder" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-orange-400">
                Lesson 1.1 Interactive Construction Studio
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 font-mono border border-orange-500/30">
                The 3 Web Crafts
              </span>
            </div>
            <h3 className="text-base font-bold text-white">
              Taggy's House Builder: HTML vs CSS vs JavaScript
            </h3>
            <p className="text-xs text-slate-300">
              Flip the switches below to add or strip away Bricks (HTML), Paint (CSS), and Electricity (JS)!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleRestoreAll}
            className="px-3 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-orange-500/20 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" /> Full House (All On)
          </button>
        </div>
      </div>

      {/* 2. Control Switches & Preset Experiments */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Toggle 1: HTML Bricks */}
        <div className={`p-4 rounded-2xl border transition-all ${
          hasHtmlTags 
            ? 'bg-slate-900/80 border-orange-500/40 shadow-lg shadow-orange-500/5' 
            : 'bg-slate-950/40 border-slate-800 opacity-60'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-orange-400 flex items-center gap-1.5 uppercase">
              <Hammer className="w-4 h-4" /> 1. HTML (The Bricks)
            </span>
            <button
              onClick={() => {
                sounds.playSwitch();
                setHasHtmlTags(v => !v);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                hasHtmlTags ? 'bg-orange-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {hasHtmlTags ? 'TAGS ON' : 'RAW TEXT'}
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Lays the foundation, walls, doors, and rooms. Defines headings, text, and buttons.
          </p>
        </div>

        {/* Toggle 2: CSS Paint */}
        <div className={`p-4 rounded-2xl border transition-all ${
          hasCss 
            ? 'bg-slate-900/80 border-amber-500/40 shadow-lg shadow-amber-500/5' 
            : 'bg-slate-950/40 border-slate-800 opacity-60'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5 uppercase">
              <Paintbrush className="w-4 h-4" /> 2. CSS (The Paint)
            </span>
            <button
              onClick={() => {
                sounds.playSwitch();
                setHasCss(v => !v);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                hasCss ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {hasCss ? 'PAINT ON' : 'STRIPPED'}
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Applies wallpaper, colors, layouts, rounded corners, shadows, and responsive sizing.
          </p>
        </div>

        {/* Toggle 3: JS Electricity */}
        <div className={`p-4 rounded-2xl border transition-all ${
          hasJs 
            ? 'bg-slate-900/80 border-emerald-500/40 shadow-lg shadow-emerald-500/5' 
            : 'bg-slate-950/40 border-slate-800 opacity-60'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 uppercase">
              <Zap className="w-4 h-4" /> 3. JS (The Electricity)
            </span>
            <button
              onClick={() => {
                sounds.playSwitch();
                setHasJs(v => !v);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                hasJs ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {hasJs ? 'POWER ON' : 'DEAD WIRE'}
            </button>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Wires the smart doorbell, powers light switches, and calculates visitor metrics.
          </p>
        </div>
      </div>

      {/* Quick Discovery Experiments */}
      <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl flex items-center justify-between flex-wrap gap-2 text-xs font-mono">
        <span className="text-slate-400">Try Classic Experiments:</span>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleStripCss}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 cursor-pointer"
          >
            🚫 Strip CSS Paint
          </button>
          <button
            onClick={handleCutPower}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-500/30 cursor-pointer"
          >
            ⚡ Cut Power (Disable JS)
          </button>
          <button
            onClick={handleRawTextBlob}
            className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-rose-300 border border-rose-500/30 cursor-pointer"
          >
            📄 Raw Unformatted Text
          </button>
        </div>
      </div>

      {/* 3. The Live Rendered Webpage Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Rendered Output */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
            <span className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${hasHtmlTags ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`} />
              Live Browser Viewport Simulation
            </span>
            <span className="text-slate-500">
              {hasCss ? 'Modern CSS Engine' : '1993 User-Agent Stylesheet (Raw Times New Roman)'}
            </span>
          </div>

          {/* Browser Window Chrome */}
          <div className="rounded-2xl border border-slate-800 overflow-hidden shadow-2xl bg-slate-950">
            {/* Browser top bar */}
            <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-2 text-slate-400 text-[11px]">https://skeletor.edxpro.in/my-house.html</span>
              </div>
              <span className="text-[10px] text-orange-400">
                {hasHtmlTags ? 'DOM Parsed ✅' : 'Raw Text Stream ⚠️'}
              </span>
            </div>

            {/* RENDERED CONTENT AREA */}
            <div className="p-6 min-h-[340px] transition-all">
              {!hasHtmlTags ? (
                /* STATE 0: Raw text file with NO HTML tags */
                <div className="font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed p-4 bg-slate-900/60 rounded-xl border border-rose-500/30">
                  <div className="text-[10px] uppercase font-bold text-rose-400 mb-2 font-mono flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> Raw Plain Text File (.txt) — Without HTML Tags!
                  </div>
                  Welcome to Taggy's House About Taggy Master Builder of the World Wide Web. He builds solid structures that never collapse. Features: 3 Bedrooms, 2 Balconies, Superfast Fiber Internet. Click here to ring the smart doorbell. (Because there are no HTML tags, the browser doesn't know what is a heading, what is a paragraph, or what is a clickable button! Everything collapses into a single continuous stream of plain text.)
                </div>
              ) : hasCss ? (
                /* STATE 1: Full Modern HTML + CSS Styling */
                <div className="rounded-2xl p-6 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 border border-orange-500/30 text-white space-y-5 shadow-xl relative overflow-hidden">
                  {/* Porch light ambient aura */}
                  {porchLightOn && (
                    <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
                  )}

                  <div className="flex items-start justify-between">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 text-[10px] font-mono font-bold uppercase mb-1 border border-orange-500/30">
                        🏡 HTML5 Smart House
                      </div>
                      <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        Taggy's Web Estate
                      </h1>
                      <p className="text-xs text-slate-300 mt-1">
                        Master Builder of the World Wide Web &bull; Foundation: Pure HTML5
                      </p>
                    </div>

                    <div className="text-right">
                      <span className={`inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full ${
                        porchLightOn ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-800 text-slate-500'
                      }`}>
                        <Lightbulb className="w-3 h-3" />
                        {porchLightOn ? 'Porch Light ON' : 'Porch Light OFF'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                    <h2 className="text-xs font-bold text-orange-400 uppercase tracking-wider font-mono">
                      Architectural Specs (&lt;ul&gt; &amp; &lt;li&gt;):
                    </h2>
                    <ul className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>3 Solid Bedrooms</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>2 Sun Balconies</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Zero Layout Shift (0 CLS)</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Fiber Web Connection</span>
                      </li>
                    </ul>
                  </div>

                  {/* Interactive Controls (Powered by JavaScript) */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      onClick={handleRingDoorbell}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>Ring Smart Doorbell 🔔</span>
                    </button>

                    <button
                      onClick={handleToggleLight}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                      <span>Toggle Porch Light</span>
                    </button>

                    <div className="text-xs font-mono text-slate-400 flex items-center gap-1.5 self-center sm:ml-auto">
                      <span>Rings:</span>
                      <strong className="text-orange-400 font-bold text-sm">{doorbellRings}</strong>
                    </div>
                  </div>

                  {!hasJs && (
                    <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>JavaScript Power is OFF! Clicking the doorbell or light switch does nothing.</span>
                    </div>
                  )}
                </div>
              ) : (
                /* STATE 2: HTML ON, but CSS Paint is STRIPPED (Raw 1993 Browser Default) */
                <div className="bg-white text-black p-6 rounded-lg font-serif space-y-4 shadow-inner border-2 border-slate-300">
                  <div className="text-[10px] font-mono uppercase bg-yellow-100 text-yellow-800 p-1.5 rounded border border-yellow-300 mb-2">
                    ⚠️ RAW BROWSER DEFAULT SKELETON: All CSS stripped away. Notice the default Times New Roman serif font, blue links, and unstyled buttons!
                  </div>

                  <h1 className="text-2xl font-bold border-b border-black pb-1">
                    Taggy's Web Estate
                  </h1>
                  <p className="text-sm">
                    Master Builder of the World Wide Web &bull; Foundation: Pure HTML5
                  </p>

                  <div>
                    <h2 className="text-lg font-bold">Architectural Specs:</h2>
                    <ul className="list-disc pl-6 text-sm">
                      <li>3 Solid Bedrooms</li>
                      <li>2 Sun Balconies</li>
                      <li>Zero Layout Shift (0 CLS)</li>
                      <li>Fiber Web Connection</li>
                    </ul>
                  </div>

                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={handleRingDoorbell}
                      className="px-3 py-1 bg-gray-200 hover:bg-gray-300 border-2 border-gray-400 active:border-gray-600 text-black text-xs font-sans cursor-pointer"
                    >
                      Ring Smart Doorbell 🔔
                    </button>
                    <button
                      onClick={handleToggleLight}
                      className="px-3 py-1 bg-gray-200 hover:bg-gray-300 border-2 border-gray-400 text-black text-xs font-sans cursor-pointer"
                    >
                      Toggle Porch Light
                    </button>
                    <span className="text-xs font-mono ml-2">Doorbell Rings: {doorbellRings}</span>
                  </div>

                  <p className="text-xs text-blue-700 underline">
                    <a href="#taggy-bio">Learn more about Taggy the Builder ➔</a>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Code Inspector & Conceptual Guide */}
        <div className="lg:col-span-5 space-y-4">
          {/* Tabs for code viewing */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-xl">
            <div className="p-2.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5 text-orange-400" />
                Taggy's Blueprint Files
              </span>

              <div className="flex items-center gap-1 font-mono text-[11px]">
                <button
                  onClick={() => setActiveCodeTab('html')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    activeCodeTab === 'html'
                      ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  index.html
                </button>
                <button
                  onClick={() => setActiveCodeTab('css')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    activeCodeTab === 'css'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  style.css
                </button>
                <button
                  onClick={() => setActiveCodeTab('js')}
                  className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                    activeCodeTab === 'js'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  app.js
                </button>
              </div>
            </div>

            <div className="p-4 font-mono text-xs text-slate-300 bg-slate-950/90 max-h-60 overflow-y-auto leading-relaxed custom-scrollbar">
              {activeCodeTab === 'html' && (
                <pre><code>{`<!-- 🧱 HTML: The Bricks & Rooms -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Taggy's House</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Taggy's Web Estate</h1>
  <p>Master Builder of the Web.</p>

  <h2>Architectural Specs:</h2>
  <ul>
    <li>3 Solid Bedrooms</li>
    <li>2 Sun Balconies</li>
    <li>Fiber Web Connection</li>
  </ul>

  <!-- Button without JS is just an unpowered switch! -->
  <button id="doorbell-btn">Ring Doorbell 🔔</button>

  <script src="app.js"></script>
</body>
</html>`}</code></pre>
              )}

              {activeCodeTab === 'css' && (
                <pre><code>{`/* 🎨 CSS: The Paint & Interior Decor */
body {
  background: #0f172a;
  color: #ffffff;
  font-family: 'Inter', sans-serif;
  padding: 2rem;
}

h1 {
  color: #f97316; /* Flame Orange */
  font-size: 1.75rem;
}

button {
  background: linear-gradient(to right, #f97316, #f59e0b);
  border: none;
  border-radius: 0.75rem;
  padding: 0.75rem 1.25rem;
  font-weight: bold;
  cursor: pointer;
}`}</code></pre>
              )}

              {activeCodeTab === 'js' && (
                <pre><code>{`// ⚡ JavaScript: The Electricity & Logic
let ringCount = 0;
const button = document.getElementById('doorbell-btn');

button.addEventListener('click', () => {
  ringCount++;
  console.log('Ding Dong! Visitor count:', ringCount);
  playChimeSound(); // 🔔 Chime sound
});`}</code></pre>
              )}
            </div>
          </div>

          {/* Taggy's Golden Rule */}
          <div className="p-4 rounded-xl bg-orange-950/20 border border-orange-500/30 text-xs text-orange-200 space-y-1.5 shadow-md">
            <div className="font-bold text-orange-400 flex items-center gap-1.5">
              <span>💡</span> Taggy's Golden Architectural Rule:
            </div>
            <p className="leading-relaxed">
              <strong>"A great house stands even during an electrical blackout."</strong> If a user's slow 3G mobile connection drops the CSS or JS file, a cleanly written HTML structure still displays every heading, sentence, and link legibly. That is the superpower of HTML!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

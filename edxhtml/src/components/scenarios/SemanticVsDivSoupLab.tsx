import React, { useState } from 'react';
import { Layers, CheckCircle2, AlertTriangle, Eye, ShieldCheck } from 'lucide-react';
import { sounds } from '../../utils/sound';

export const SemanticVsDivSoupLab: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'semantic' | 'divsoup'>('semantic');

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
        {/* Toggle Mode */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div>
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-orange-400" />
              Accessibility Tree Audit: Semantic HTML5 vs &lt;div&gt; Soup
            </h4>
            <p className="text-xs text-slate-400">
              Switch between implementations to see how browser accessibility engines map markup into machine-readable landmarks.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sounds.playSuccess();
                setActiveMode('semantic');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeMode === 'semantic'
                  ? 'bg-emerald-600 text-slate-950 font-bold shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              ✅ Semantic HTML5
            </button>
            <button
              onClick={() => {
                sounds.playError();
                setActiveMode('divsoup');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeMode === 'divsoup'
                  ? 'bg-rose-600 text-white font-bold shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              ❌ &lt;div&gt; Soup
            </button>
          </div>
        </div>

        {/* Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Code View */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto space-y-2">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              {activeMode === 'semantic' ? 'HTML5 Markup' : 'Div Soup Markup'}
            </div>
            {activeMode === 'semantic' ? (
              <pre className="text-emerald-300 leading-relaxed">
{`<header>
  <nav aria-label="Main Navigation">
    <a href="/">Home</a>
  </nav>
</header>
<main>
  <article>
    <h1>Architectural Review</h1>
    <section>
      <h2>Executive Summary</h2>
    </section>
  </article>
</main>
<aside aria-label="Related Links"></aside>
<footer><p>&copy; 2026</p></footer>`}
              </pre>
            ) : (
              <pre className="text-rose-300 leading-relaxed">
{`<div class="header">
  <div class="nav">
    <div class="link" onclick="go()">Home</div>
  </div>
</div>
<div class="main-content">
  <div class="article">
    <div class="main-title">Review</div>
    <div class="sub-section">
      <div class="sub-title">Summary</div>
    </div>
  </div>
</div>
<div class="sidebar"></div>
<div class="footer"></div>`}
              </pre>
            )}
          </div>

          {/* Computed Accessibility Tree */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-3">
            <div className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">
              Computed Accessibility Tree (a11y tree)
            </div>

            {activeMode === 'semantic' ? (
              <div className="space-y-1.5 text-xs text-emerald-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>[landmark: banner] (Header)</span>
                </div>
                <div className="pl-4 flex items-center gap-2">
                  <span>└─ [landmark: navigation] "Main Navigation"</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>[landmark: main] (Primary content)</span>
                </div>
                <div className="pl-4 flex items-center gap-2">
                  <span>└─ [article] "Architectural Review"</span>
                </div>
                <div className="pl-8 flex items-center gap-2">
                  <span>└─ [heading level=1] "Architectural Review"</span>
                </div>
                <div className="pl-8 flex items-center gap-2">
                  <span>└─ [heading level=2] "Executive Summary"</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>[landmark: complementary] (Aside)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>[landmark: contentinfo] (Footer)</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 text-xs text-rose-400">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>[generic: group]</span>
                </div>
                <div className="pl-4">
                  <span>└─ [generic: group]</span>
                </div>
                <div className="pl-8">
                  <span>└─ [generic: group] "Home" (NOT clickable by keyboard!)</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>[generic: group]</span>
                </div>
                <div className="pl-4">
                  <span>└─ [text] "Review" (NO heading structure!)</span>
                </div>
                <div className="pl-4">
                  <span>└─ [text] "Summary"</span>
                </div>
                <div className="pt-2 text-[11px] text-rose-300 font-sans italic bg-rose-950/40 p-2 rounded-lg border border-rose-500/30">
                  ⚠️ Screen readers announce: "Group, Group, Group..." Blind users cannot jump to content landmarks or outline headings.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Audio / Screen Reader Simulation */}
        <div className="p-3.5 rounded-xl bg-orange-950/20 border border-orange-500/30 text-xs text-orange-200 flex items-start gap-2.5">
          <Eye className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong>Screen Reader Rotor Outcome:</strong>
            <p className="text-slate-300">
              {activeMode === 'semantic'
                ? 'VoiceOver announces: "Main navigation landmark, 1 link. Main landmark, heading level 1: Architectural Review." Blind engineers can press "H" or "D" to skip directly to work.'
                : 'VoiceOver announces: "Group, text Review, group, text Summary." Pressing "H" says "No headings found". Pressing "D" says "No landmarks found". The website is an impenetrable maze.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

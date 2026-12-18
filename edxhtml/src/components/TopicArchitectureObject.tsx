import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Layers, 
  Eye, 
  Shield, 
  Sparkles, 
  Sliders, 
  Cpu, 
  Zap, 
  Activity, 
  CheckCircle2, 
  AlertTriangle,
  Radio,
  Lock,
  Volume2,
  RefreshCw,
  Search,
  Maximize2,
  FileText,
  Image,
  Compass,
  Smartphone,
  Monitor,
  Code,
  Database,
  Key,
  Server,
  Play,
  Clock,
  Share2,
  Bookmark,
  WifiOff,
  Palette,
  Terminal
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  switch (topicId) {
    // Chapter 1: Foundations & Skeletor/Taggy
    case 'why-html-meet-skeletor-web-builder':
      return <HtmlPillarsVisualizer />;
    case 'anatomy-of-html-page-and-basic-tags':
      return <AnatomyCardVisualizer />;
    case 'links-images-and-paths-connecting-the-web':
      return <HyperlinkPathVisualizer />;
    case 'lists-and-navigation-menus':
      return <ListNavigationHierarchy />;
    case 'clean-structure-semantic-tags-vs-div-soup':
      return <SemanticLandmarksMatrix />;

    // Chapter 2: Built-in Interactive Elements
    case 'native-dialog-and-backdrop':
      return <TopLayerVisualizer initialMode="modal" />;
    case 'the-popover-api':
      return <TopLayerVisualizer initialMode="popover" />;
    case 'details-summary-exclusive-accordions':
      return <ExclusiveAccordionVisualizer />;
    case 'data-displays-meter-progress-tables':
      return <MeterProgressComparativeGauge />;
    case 'canvas-element-vs-inline-svg':
      return <CanvasSvgMatrixInspector />;

    // Chapter 3: Modern Forms & Validation
    case 'modern-form-controls-input-types':
      return <CustomSelectVisualizer />;
    case 'native-constraint-validation-validitystate':
      return <FormValidityStateMatrix />;
    case 'labels-grouping-and-association':
      return <FormFieldGroupingVisualizer />;
    case 'form-submission-encoding-formdata':
      return <FormDataEncodingVisualizer />;
    case 'smart-autocomplete-and-autofill':
      return <MobileAutofillSimulator />;

    // Chapter 4: Media, Responsive Art Direction & Performance
    case 'responsive-images-picture-art-direction':
      return <ResponsiveArtDirectionVisualizer />;
    case 'srcset-sizes-resolution-switching':
      return <SrcsetResolutionCalculator />;
    case 'next-gen-formats-avif-webp-compression':
      return <NextGenFormatsVisualizer />;
    case 'native-lazy-loading-fetchpriority':
      return <FetchPriorityNetworkTimeline />;
    case 'html5-video-audio-webvtt-subtitles':
      return <MediaSubtitlesSyncTimeline />;

    // Chapter 5: Accessibility, ARIA & Keyboard Navigation
    case 'accessibility-tree-and-first-rule-of-aria':
      return <AccessibilityTreeGraph />;
    case 'landmarks-and-aria-roles':
      return <AriaLandmarksRotorNavigator />;
    case 'aria-live-regions-polite-assertive':
      return <AriaLiveRegionQueue />;
    case 'keyboard-navigation-and-focus-management':
      return <KeyboardFocusTrapInertVisualizer />;

    // Chapter 6: Head Architecture, SEO & Metadata
    case 'critical-head-architecture-viewport':
      return <HeadViewportSimulator />;
    case 'open-graph-and-twitter-cards':
      return <SocialGraphCardStudio />;
    case 'json-ld-structured-data-schema':
      return <JsonLdGoogleSnippetPreview />;
    case 'resource-hints-preload-prefetch-preconnect':
      return <SpeculationRulesWaterfall />;

    // Chapter 7: Web Components & Platform Security
    case 'template-and-slot-primitives':
      return <TemplateSlotProjectionVisualizer />;
    case 'shadow-dom-and-custom-elements':
      return <ShadowDomEncapsulationVisualizer />;
    case 'iframe-sandboxing-and-security':
      return <SecuritySandboxDecontaminator />;
    case 'pwa-manifest-and-offline-platform':
      return <PwaServiceWorkerRadar />;

    default:
      return <UniversalPlatformNodeExplorer topicId={topicId} />;
  }
};

// ==========================================
// 1.1 HTML PILLARS VISUALIZER
// ==========================================
const HtmlPillarsVisualizer: React.FC = () => {
  const [hasHtml, setHasHtml] = useState(true);
  const [hasCss, setHasCss] = useState(true);
  const [hasJs, setHasJs] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: The 3 Web Pillars Switchboard
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Core Web Fundamentals
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Toggle the 3 pillars below to test web resilience. Notice how <strong>HTML structure</strong> guarantees the house stands and information survives even when styling (CSS) or dynamic logic (JS) fail!
      </p>

      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => { sounds.playSwitch(); setHasHtml(!hasHtml); }}
          className={`p-3 rounded-xl border text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 ${
            hasHtml ? 'bg-orange-500/20 border-orange-500 text-orange-300 shadow-md shadow-orange-500/20' : 'bg-slate-900 border-slate-800 text-slate-500'
          }`}
        >
          <span>🧱 HTML</span> {hasHtml ? 'ON (Bricks)' : 'OFF (Void)'}
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setHasCss(!hasCss); }}
          className={`p-3 rounded-xl border text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 ${
            hasCss ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-md shadow-cyan-500/20' : 'bg-slate-900 border-slate-800 text-slate-500'
          }`}
        >
          <span>🎨 CSS</span> {hasCss ? 'ON (Paint)' : 'OFF (Raw)'}
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setHasJs(!hasJs); }}
          className={`p-3 rounded-xl border text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 ${
            hasJs ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md shadow-amber-500/20' : 'bg-slate-900 border-slate-800 text-slate-500'
          }`}
        >
          <span>⚡ JS</span> {hasJs ? 'ON (Power)' : 'OFF (Static)'}
        </button>
      </div>

      <div className={`p-6 rounded-2xl border transition-all min-h-[160px] flex flex-col justify-center ${
        !hasHtml 
          ? 'bg-slate-950 border-slate-800 text-slate-600 text-center italic font-mono'
          : hasCss 
            ? 'bg-gradient-to-br from-slate-900 via-orange-950/20 to-slate-950 border-orange-500/40 shadow-xl'
            : 'bg-white text-black font-serif border-slate-400'
      }`}>
        {!hasHtml ? (
          <div>❌ Document has no structure. Browser screen is a total white void.</div>
        ) : (
          <div className="space-y-3">
            <h3 className={hasCss ? "text-lg font-black text-white" : "text-xl font-bold"}>
              Taggy's Architecture Studio
            </h3>
            <p className={hasCss ? "text-xs text-orange-200" : "text-xs text-gray-800"}>
              Structural walls, doorways, and rooms are built with standard HTML tags.
            </p>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  if (hasJs) {
                    sounds.playSuccess();
                    confetti({ particleCount: 20, spread: 35 });
                  } else {
                    sounds.playError();
                  }
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  hasCss 
                    ? 'bg-orange-500 hover:bg-orange-400 text-slate-950 shadow-md shadow-orange-500/30' 
                    : 'border border-black bg-gray-200 text-black'
                }`}
              >
                {hasJs ? '🔔 Ring Smart Doorbell (Active)' : '🔕 Ring Doorbell (JS Power Dead)'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 1.2 ANATOMY OF HTML VISUALIZER
// ==========================================
const AnatomyCardVisualizer: React.FC = () => {
  const [activeZone, setActiveZone] = useState<'doctype' | 'head' | 'body'>('body');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <FileText className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Document Anatomy Inspector
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          HTML5 Living Standard
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setActiveZone('doctype'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            activeZone === 'doctype' ? 'bg-orange-600 text-slate-950 font-bold shadow-md shadow-orange-500/20' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          &lt;!DOCTYPE html&gt;
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setActiveZone('head'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            activeZone === 'head' ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          &lt;head&gt; (Metadata Brain)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setActiveZone('body'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            activeZone === 'body' ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          &lt;body&gt; (Living Body)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        {activeZone === 'doctype' && (
          <div className="space-y-1 text-orange-300">
            <span className="text-white font-bold block">1. The Standards Mode Trigger:</span>
            <p className="text-slate-300">&lt;!DOCTYPE html&gt; tells the browser parser to run in modern Standards Mode, shutting down 1990s legacy Quirks Mode.</p>
          </div>
        )}
        {activeZone === 'head' && (
          <div className="space-y-1 text-amber-300">
            <span className="text-white font-bold block">2. Document Metadata Chamber:</span>
            <p className="text-slate-300">&lt;meta charset="UTF-8"&gt; prevents garbled emojis, &lt;title&gt; names the browser tab, and &lt;meta name="viewport"&gt; controls mobile scaling.</p>
          </div>
        )}
        {activeZone === 'body' && (
          <div className="space-y-1 text-emerald-300">
            <span className="text-white font-bold block">3. The Physical Rendered Canvas:</span>
            <p className="text-slate-300">Everything inside &lt;body&gt; is rendered into pixels on the user viewport: headings (&lt;h1&gt;), paragraphs (&lt;p&gt;), and tags.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 1.3 HYPERLINK & PATH VISUALIZER
// ==========================================
const HyperlinkPathVisualizer: React.FC = () => {
  const [pathType, setPathType] = useState<'relative' | 'absolute' | 'anchor'>('relative');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Compass className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Path Navigation Matrix
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          URI Standards
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setPathType('relative'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            pathType === 'relative' ? 'bg-orange-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Relative: ./assets/logo.png
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setPathType('absolute'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            pathType === 'absolute' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Absolute: https://edxpro.in
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setPathType('anchor'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            pathType === 'anchor' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Anchor: #contact
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        {pathType === 'relative' && (
          <div className="text-orange-300">
            <strong>Internal Asset Navigation:</strong> Resolves relative to current directory. Safe for local deployments and CDN relocations.
          </div>
        )}
        {pathType === 'absolute' && (
          <div className="text-cyan-300">
            <strong>Cross-Origin Link:</strong> Always include <code>rel="noopener noreferrer"</code> when using <code>target="_blank"</code> to block reverse-tabnabbing exploits!
          </div>
        )}
        {pathType === 'anchor' && (
          <div className="text-amber-300">
            <strong>In-Page Smooth Scroll:</strong> Browser jumps directly to element matching <code>id="contact"</code> with zero network roundtrips.
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 1.4 LIST & NAV HIERARCHY
// ==========================================
const ListNavigationHierarchy: React.FC = () => {
  const [listMode, setListMode] = useState<'ul' | 'ol' | 'dl'>('ul');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: List Semantics Engine
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Screen Reader Rotor Ready
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setListMode('ul'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            listMode === 'ul' ? 'bg-orange-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          &lt;ul&gt; Unordered (Navbar)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setListMode('ol'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            listMode === 'ol' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          &lt;ol&gt; Ordered (Recipe)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setListMode('dl'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            listMode === 'dl' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          &lt;dl&gt; Definition (Glossary)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        {listMode === 'ul' && (
          <ul className="list-disc list-inside space-y-1 text-orange-300">
            <li>Home Landmark</li>
            <li>Curriculum Catalog</li>
            <li>Interactive Sandbox</li>
          </ul>
        )}
        {listMode === 'ol' && (
          <ol className="list-decimal list-inside space-y-1 text-amber-300">
            <li>Write Semantic &lt;!DOCTYPE html&gt;</li>
            <li>Add &lt;header&gt;, &lt;main&gt;, &lt;footer&gt;</li>
            <li>Deploy to production edge</li>
          </ol>
        )}
        {listMode === 'dl' && (
          <dl className="space-y-2 text-emerald-300">
            <div>
              <dt className="font-bold text-white">&lt;dt&gt; DOM Tree</dt>
              <dd className="pl-4 text-slate-300">&lt;dd&gt; In-memory tree structure of parsed HTML elements.</dd>
            </div>
            <div>
              <dt className="font-bold text-white">&lt;dt&gt; a11y Tree</dt>
              <dd className="pl-4 text-slate-300">&lt;dd&gt; Filtered accessible representation for assistive tech.</dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 1.5 SEMANTIC LANDMARKS MATRIX
// ==========================================
const SemanticLandmarksMatrix: React.FC = () => {
  const [selectedLandmark, setSelectedLandmark] = useState<'header' | 'nav' | 'main' | 'footer'>('main');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive D3-Style Architecture: HTML5 Semantic Landmarks vs &lt;div&gt; Soup
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          ARIA Mapping
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 font-mono text-xs">
        {(['header', 'nav', 'main', 'footer'] as const).map(tag => (
          <button
            key={tag}
            onClick={() => { sounds.playClick(); setSelectedLandmark(tag); }}
            className={`py-2 rounded-xl border transition-all uppercase font-bold ${
              selectedLandmark === tag ? 'bg-orange-600 text-slate-950 border-orange-500' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            &lt;{tag}&gt;
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-orange-500/30 font-mono text-xs space-y-2">
        <div className="flex justify-between items-center text-slate-400">
          <span>ARIA Landmark Role:</span>
          <span className="text-emerald-400 font-bold">
            role="{selectedLandmark === 'header' ? 'banner' : selectedLandmark === 'nav' ? 'navigation' : selectedLandmark === 'main' ? 'main' : 'contentinfo'}"
          </span>
        </div>
        <div className="flex justify-between items-center text-slate-400">
          <span>Screen Reader Rotor Key:</span>
          <span className="text-orange-400 font-bold">Key "D" (Direct Landmark Jump)</span>
        </div>
        <p className="text-slate-300 text-[11px] pt-1">
          Blind users press a single key to jump right into &lt;{selectedLandmark}&gt;, skipping hundreds of repetitive links!
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 2.1 & 2.2 TOP LAYER VISUALIZER
// ==========================================
interface TopLayerVisualizerProps {
  initialMode?: 'modal' | 'popover';
}

const TopLayerVisualizer: React.FC<TopLayerVisualizerProps> = ({ initialMode = 'modal' }) => {
  const [activeLayer, setActiveLayer] = useState<'normal' | 'modal' | 'popover'>(initialMode);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Native Top Layer &amp; Stacking Context
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          WHATWG 2026 Baseline
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Click the buttons to promote elements to the browser's <strong>Top Layer</strong>. Elements in the Top Layer render above all <code className="text-orange-300">z-index</code> layers, completely bypassing parent overflow clipping.
      </p>

      {/* Layer selector */}
      <div className="flex gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono">
        <button
          onClick={() => { sounds.playSwitch(); setActiveLayer('normal'); }}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            activeLayer === 'normal' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          Normal DOM Flow (z-index)
        </button>
        <button
          onClick={() => { sounds.playLevelUp(); setActiveLayer('modal'); }}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            activeLayer === 'modal' ? 'bg-orange-600 text-slate-950 font-bold shadow-md shadow-orange-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          &lt;dialog .showModal()&gt;
        </button>
        <button
          onClick={() => { sounds.playLevelUp(); setActiveLayer('popover'); }}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            activeLayer === 'popover' ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          popover="auto" (Light Dismiss)
        </button>
      </div>

      {/* 3D Visual Diagram */}
      <div className="relative h-64 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-6 flex flex-col items-center justify-center overflow-hidden">
        {/* Layer 1: Document Root */}
        <motion.div
          animate={{ scale: activeLayer === 'normal' ? 1.05 : 0.95, opacity: activeLayer === 'normal' ? 1 : 0.5 }}
          className="w-full max-w-md p-3 rounded-xl bg-slate-800 border border-slate-700 text-center text-xs font-mono text-slate-300 shadow-md"
        >
          📄 Normal Document Flow (Body Content &bull; z-index: 1 to 999999)
        </motion.div>

        {/* Layer 2: Backdrop (Only for showModal) */}
        <AnimatePresence>
          {activeLayer === 'modal' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full max-w-lg my-2 p-2.5 rounded-xl bg-black/75 backdrop-blur-md border border-orange-500/40 text-center text-xs font-mono text-orange-300 shadow-xl"
            >
              🔒 ::backdrop Pseudo-Element (Inert background &bull; traps keyboard Tab key)
            </motion.div>
          )}
        </AnimatePresence>

        {/* Layer 3: Top Layer (dialog or popover) */}
        <AnimatePresence>
          {activeLayer !== 'normal' && (
            <motion.div
              initial={{ y: 20, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 20 }}
              className={`w-full max-w-sm p-4 rounded-2xl border-2 text-center text-xs font-mono font-bold shadow-2xl ${
                activeLayer === 'modal'
                  ? 'bg-orange-950/90 border-orange-500 text-orange-200 shadow-orange-500/30'
                  : 'bg-amber-950/90 border-amber-400 text-amber-200 shadow-amber-500/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-950 border border-orange-500/40">
                  TOP LAYER PROMOTED
                </span>
                <span className="text-[10px] text-slate-400">Esc to Close</span>
              </div>
              <div className="text-sm font-black text-white mb-1">
                {activeLayer === 'modal' ? '<dialog id="user-modal">' : '<div popover="auto">'}
              </div>
              <p className="text-[11px] text-slate-300 font-sans">
                {activeLayer === 'modal'
                  ? 'Bypasses all parent CSS transforms & overflow. Top Layer stack #1.'
                  : 'Promoted above all z-indexes. Auto light-dismiss when clicking outside.'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ==========================================
// 2.3 EXCLUSIVE ACCORDION VISUALIZER
// ==========================================
const ExclusiveAccordionVisualizer: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { title: 'What is HTML5 Living Standard?', desc: 'A continuously evolving platform spec maintained by WHATWG.' },
    { title: 'How does name="faq" make it exclusive?', desc: 'When you open one <details>, the browser automatically collapses siblings sharing that name!' },
    { title: 'Is any JavaScript required?', desc: 'Zero! It is 100% native HTML Baseline functionality.' }
  ];

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Exclusive &lt;details name="..."&gt; Accordion
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Zero-JS Exclusive Grouping
        </span>
      </div>

      <div className="space-y-2">
        {faqs.map((faq, idx) => (
          <div key={idx} className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden font-mono text-xs">
            <button
              onClick={() => {
                sounds.playSwitch();
                setOpenIndex(openIndex === idx ? null : idx);
              }}
              className="w-full p-3.5 flex items-center justify-between text-left font-bold text-orange-300 hover:bg-slate-800/60"
            >
              <span>▶ &lt;details name="faq" {openIndex === idx ? 'open' : ''}&gt; &bull; {faq.title}</span>
              <span className="text-[10px] text-slate-500">{openIndex === idx ? 'COLLAPSE' : 'EXPAND'}</span>
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="p-3.5 bg-slate-950 text-slate-300 border-t border-slate-800 text-[11px]"
                >
                  {faq.desc}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 2.4 METER VS PROGRESS VISUALIZER
// ==========================================
const MeterProgressComparativeGauge: React.FC = () => {
  const [meterVal, setMeterVal] = useState<number>(85);
  const [progressVal, setProgressVal] = useState<number>(45);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;meter&gt; vs &lt;progress&gt;
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Scalar Gauge vs Task Flow
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Meter */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center">
            <span className="font-bold text-orange-400">&lt;meter&gt; (SSD Storage Gauge)</span>
            <span className="text-white font-bold">{meterVal}%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-950 overflow-hidden p-0.5 border border-slate-800">
            <div 
              className={`h-full rounded-full transition-all duration-300 ${
                meterVal > 80 ? 'bg-rose-500' : meterVal > 50 ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${meterVal}%` }}
            />
          </div>
          <input 
            type="range" min="0" max="100" value={meterVal} 
            onChange={(e) => setMeterVal(Number(e.target.value))}
            className="w-full accent-orange-500"
          />
          <p className="text-[10px] text-slate-400">Known scalar range with low/high/optimum thresholds.</p>
        </div>

        {/* Progress */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center">
            <span className="font-bold text-cyan-400">&lt;progress&gt; (Task Download)</span>
            <span className="text-white font-bold">{progressVal}%</span>
          </div>
          <div className="h-4 rounded-full bg-slate-950 overflow-hidden p-0.5 border border-slate-800">
            <div 
              className="h-full rounded-full bg-cyan-500 transition-all duration-300"
              style={{ width: `${progressVal}%` }}
            />
          </div>
          <input 
            type="range" min="0" max="100" value={progressVal} 
            onChange={(e) => setProgressVal(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
          <p className="text-[10px] text-slate-400">Completion progress of an active asynchronous operation.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2.5 CANVAS VS SVG INSPECTOR
// ==========================================
const CanvasSvgMatrixInspector: React.FC = () => {
  const [mode, setMode] = useState<'svg' | 'canvas'>('svg');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Sliders className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;canvas&gt; vs Inline SVG
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Retained DOM vs Immediate Raster
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setMode('svg'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'svg' ? 'bg-orange-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          Inline SVG (Retained Vector DOM)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setMode('canvas'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'canvas' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          &lt;canvas&gt; (Immediate Pixel Raster)
        </button>
      </div>

      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center min-h-[160px]">
        {mode === 'svg' ? (
          <div className="text-center space-y-2">
            <svg viewBox="0 0 100 100" className="w-20 h-20 mx-auto fill-orange-500 hover:scale-110 transition-transform cursor-pointer">
              <polygon points="50 15, 100 100, 0 100" />
            </svg>
            <p className="text-xs font-mono text-orange-300">DOM node accessible &bull; Infinite vector crispness &bull; CSS hoverable</p>
          </div>
        ) : (
          <div className="text-center space-y-2">
            <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-cyan-600 to-blue-900 rounded-lg flex items-center justify-center font-mono text-xs text-white border border-cyan-400">
              [Pixels]
            </div>
            <p className="text-xs font-mono text-cyan-300">Direct memory raster &bull; 100,000 particles at 60 FPS &bull; No DOM nodes</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 3.1 CUSTOM SELECT VISUALIZER
// ==========================================
const CustomSelectVisualizer: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('enterprise');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Modern 2026 Customizable &lt;select&gt;
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          &lt;selectedcontent&gt; Baseline
        </span>
      </div>

      <p className="text-xs text-slate-300">
        HTML Baseline now allows rich markup (icons, badges, avatars) inside &lt;option&gt; elements paired with <code>&lt;selectedcontent&gt;</code> without requiring heavy React dropdown libraries!
      </p>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-orange-500/40">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-orange-500/20 text-orange-400">⚡</span>
            <div>
              <div className="font-bold text-white uppercase">{selectedPlan} ARCHITECTURE TIER</div>
              <div className="text-[10px] text-slate-400">&lt;selectedcontent&gt; Synchronized</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px]">Active</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => { sounds.playClick(); setSelectedPlan('starter'); }}
            className={`p-2.5 rounded-xl border text-left transition-all ${
              selectedPlan === 'starter' ? 'bg-orange-500/20 border-orange-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            <div>Starter Plan</div>
            <span className="text-[10px] text-slate-500">10k requests/mo</span>
          </button>
          <button
            onClick={() => { sounds.playClick(); setSelectedPlan('enterprise'); }}
            className={`p-2.5 rounded-xl border text-left transition-all ${
              selectedPlan === 'enterprise' ? 'bg-orange-500/20 border-orange-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            <div>Enterprise Plan</div>
            <span className="text-[10px] text-slate-500">Unlimited edge ops</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3.2 FORM VALIDITYSTATE MATRIX
// ==========================================
const FormValidityStateMatrix: React.FC = () => {
  const [val, setVal] = useState<string>('hello@edxpro.in');

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  const flags = {
    valueMissing: val.length === 0,
    typeMismatch: val.length > 0 && !isEmail,
    tooShort: val.length > 0 && val.length < 5,
    valid: val.length >= 5 && isEmail
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Realtime ValidityState Explorer
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          HTML5 Constraint Validation
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Type in the field below to inspect how the browser engine computes the native <strong>ValidityState</strong> 8-bit boolean flags in real-time.
      </p>

      <div className="space-y-1">
        <label className="text-xs font-mono text-orange-400 font-bold">&lt;input type="email" required minlength="5"&gt;</label>
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Type an email..."
          className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs focus:border-orange-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
        <div className={`p-3 rounded-xl border ${flags.valueMissing ? 'bg-rose-950/40 border-rose-500 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
          <div className="text-[10px] uppercase">valueMissing</div>
          <div className="font-bold text-sm">{flags.valueMissing ? 'true' : 'false'}</div>
        </div>
        <div className={`p-3 rounded-xl border ${flags.typeMismatch ? 'bg-rose-950/40 border-rose-500 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
          <div className="text-[10px] uppercase">typeMismatch</div>
          <div className="font-bold text-sm">{flags.typeMismatch ? 'true' : 'false'}</div>
        </div>
        <div className={`p-3 rounded-xl border ${flags.tooShort ? 'bg-rose-950/40 border-rose-500 text-rose-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
          <div className="text-[10px] uppercase">tooShort</div>
          <div className="font-bold text-sm">{flags.tooShort ? 'true' : 'false'}</div>
        </div>
        <div className={`p-3 rounded-xl border ${flags.valid ? 'bg-emerald-950/40 border-emerald-500 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
          <div className="text-[10px] uppercase">valid</div>
          <div className="font-bold text-sm">{flags.valid ? 'true' : 'false'}</div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 3.3 FIELD GROUPING & LABEL HIT-TARGETS
// ==========================================
const FormFieldGroupingVisualizer: React.FC = () => {
  const [hasFor, setHasFor] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Eye className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;label for="..."&gt; Touch Target Multiplier
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          WCAG Touch Area
        </span>
      </div>

      <button
        onClick={() => { sounds.playSwitch(); setHasFor(!hasFor); }}
        className={`w-full py-2 rounded-xl border font-mono text-xs font-bold transition-all ${
          hasFor ? 'bg-emerald-600 text-slate-950' : 'bg-rose-600 text-white'
        }`}
      >
        {hasFor ? '✅ Semantic <label for="toc"> Connected (Large 48px Touch Target)' : '❌ Broken Disconnected Label (Tiny 12px Touch Target)'}
      </button>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        <p className="text-slate-300">
          When <code>&lt;label for="terms"&gt;</code> matches <code>&lt;input id="terms"&gt;</code>, tapping anywhere on the text toggles the checkbox, preventing frustrating mobile mis-clicks!
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 3.4 FORMDATA STREAM ENCODING
// ==========================================
const FormDataEncodingVisualizer: React.FC = () => {
  const [encType, setEncType] = useState<'url' | 'multipart'>('multipart');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Database className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: FormData &amp; HTTP Enctype Streams
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          HTTP Boundary Streams
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setEncType('multipart'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            encType === 'multipart' ? 'bg-orange-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          multipart/form-data (File Uploads)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setEncType('url'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            encType === 'url' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          application/x-www-form-urlencoded
        </button>
      </div>

      <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs overflow-x-auto text-orange-300">
        {encType === 'multipart' ? (
          <pre><code>{`--WebKitFormBoundary7MA4YWxkTrZu0gW
Content-Disposition: form-data; name="avatar"; filename="taggy.png"
Content-Type: image/png

[Binary PNG byte stream chunks...]`}</code></pre>
        ) : (
          <pre><code>{`username=taggy_builder&role=senior_architect&framework=html5`}</code></pre>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 3.5 SMART AUTOCOMPLETE SIMULATOR
// ==========================================
const MobileAutofillSimulator: React.FC = () => {
  const [mode, setMode] = useState<'numeric' | 'email' | 'tel'>('numeric');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Smartphone className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Mobile Virtual Keyboard &amp; Autofill
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          inputmode Spec
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setMode('numeric'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'numeric' ? 'bg-orange-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          inputmode="numeric" (2FA PIN)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setMode('email'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'email' ? 'bg-cyan-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          inputmode="email" (@ key)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setMode('tel'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            mode === 'tel' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          inputmode="tel" (Dialpad)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs text-center">
        {mode === 'numeric' && <div className="text-orange-300 font-bold text-lg">[ 1 ] [ 2 ] [ 3 ] &bull; Big Ten-Key Number Pad</div>}
        {mode === 'email' && <div className="text-cyan-300 font-bold text-lg">[ @ ] [ .com ] &bull; One-tap email shortcuts</div>}
        {mode === 'tel' && <div className="text-amber-300 font-bold text-lg">[ + ] [ * ] [ # ] &bull; Direct phone dialing keypad</div>}
      </div>
    </div>
  );
};

// ==========================================
// 4.1 RESPONSIVE ART DIRECTION VISUALIZER
// ==========================================
const ResponsiveArtDirectionVisualizer: React.FC = () => {
  const [viewportWidth, setViewportWidth] = useState<number>(768);

  const getActiveSource = () => {
    if (viewportWidth < 640) return { format: 'AVIF (Mobile Portrait)', size: '38 KB', crop: 'Tight Face Crop' };
    if (viewportWidth < 1024) return { format: 'AVIF (Tablet Landscape)', size: '84 KB', crop: 'Medium Half-Body Crop' };
    return { format: 'AVIF (Widescreen 4K Hero)', size: '142 KB', crop: 'Cinematic Panoramic Crop' };
  };

  const active = getActiveSource();

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Sliders className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;picture&gt; Art Direction Simulator
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Viewport: {viewportWidth}px
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-mono text-slate-400">
          <span>Mobile (320px)</span>
          <span>Tablet (768px)</span>
          <span>Desktop (1440px)</span>
        </div>
        <input
          type="range"
          min="320"
          max="1440"
          value={viewportWidth}
          onChange={(e) => setViewportWidth(Number(e.target.value))}
          className="w-full accent-orange-500 cursor-ew-resize"
        />
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 grid grid-cols-3 gap-2 font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-500 uppercase block">Selected Source:</span>
          <span className="text-orange-400 font-bold">{active.format}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 uppercase block">Payload Weight:</span>
          <span className="text-emerald-400 font-bold">{active.size}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-500 uppercase block">Art Direction:</span>
          <span className="text-cyan-400 font-bold">{active.crop}</span>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4.2 SRCSET RESOLUTION SWITCHER
// ==========================================
const SrcsetResolutionCalculator: React.FC = () => {
  const [dpr, setDpr] = useState<1 | 2 | 3>(2);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Monitor className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: srcset &amp; Retina DPR Resolution Switcher
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          DPR {dpr}x Active
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        {[1, 2, 3].map(val => (
          <button
            key={val}
            onClick={() => { sounds.playSwitch(); setDpr(val as 1 | 2 | 3); }}
            className={`flex-1 py-2 rounded-xl border transition-all ${
              dpr === val ? 'bg-orange-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            {val}x Standard ({val * 400}w Image)
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        <span className="text-slate-400 block mb-1">Browser Engine Selection:</span>
        <div className="text-emerald-400 font-bold">
          hero-{dpr * 400}w.webp &bull; Perfectly matching hardware Device Pixel Ratio without over-downloading!
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4.3 NEXT-GEN FORMATS (AVIF vs WEBP vs JPEG)
// ==========================================
const NextGenFormatsVisualizer: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: AVIF vs WebP vs Legacy JPEG Weight Comparison
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          83% Byte Reduction
        </span>
      </div>

      <div className="space-y-3 font-mono text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>Legacy JPEG (Baseline 1992)</span>
            <span className="text-rose-400 font-bold">184 KB</span>
          </div>
          <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-rose-500 w-full" />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>WebP (Google 2010)</span>
            <span className="text-amber-400 font-bold">58 KB (-68%)</span>
          </div>
          <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-amber-500 w-[32%]" />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>AVIF (AOMedia 2026 Baseline)</span>
            <span className="text-emerald-400 font-bold">29 KB (-84%)</span>
          </div>
          <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-emerald-500 w-[16%]" />
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4.4 FETCHPRIORITY NETWORK SCHEDULER
// ==========================================
const FetchPriorityNetworkTimeline: React.FC = () => {
  const [priority, setPriority] = useState<'high' | 'auto' | 'low'>('high');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: fetchpriority="high" Network Scheduler
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Largest Contentful Paint (LCP)
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        {(['high', 'auto', 'low'] as const).map(p => (
          <button
            key={p}
            onClick={() => { sounds.playSwitch(); setPriority(p); }}
            className={`flex-1 py-2 rounded-xl border transition-all uppercase font-bold ${
              priority === p ? 'bg-orange-600 text-slate-950' : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            fetchpriority="{p}"
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        {priority === 'high' && (
          <div className="text-emerald-400">
            <strong>Stream Prioritization:</strong> Hero banner jumps to the front of HTTP/2 multiplex stream, cutting LCP by 600ms!
          </div>
        )}
        {priority === 'auto' && (
          <div className="text-slate-400">
            <strong>Default Heuristic:</strong> Browser queues image behind render-blocking CSS stylesheets.
          </div>
        )}
        {priority === 'low' && (
          <div className="text-amber-400">
            <strong>Background Asset:</strong> Below-the-fold image yields network bandwidth to critical user interactions.
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 4.5 WEBVTT SUBTITLE TIMELINE
// ==========================================
const MediaSubtitlesSyncTimeline: React.FC = () => {
  const [time, setTime] = useState(2);

  const cues = [
    { start: 0, end: 3, text: 'Welcome to modern HTML5 Architecture!' },
    { start: 3, end: 6, text: 'WebVTT coordinates real-time multi-language captions.' },
    { start: 6, end: 10, text: 'Fully accessible to screen readers and automated indexing bots.' }
  ];

  const currentCue = cues.find(c => time >= c.start && time < c.end)?.text || '';

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Play className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;track kind="subtitles"&gt; WebVTT Sync
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Timestamp: 00:0{time}.000
        </span>
      </div>

      <input
        type="range" min="0" max="9" value={time}
        onChange={(e) => setTime(Number(e.target.value))}
        className="w-full accent-orange-500"
      />

      <div className="p-4 rounded-2xl bg-slate-900 border border-orange-500/40 text-center font-mono text-sm text-orange-300 shadow-xl">
        "{currentCue}"
      </div>
    </div>
  );
};

// ==========================================
// 5.1 ACCESSIBILITY TREE GRAPH
// ==========================================
const AccessibilityTreeGraph: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<'header' | 'nav' | 'main' | 'button'>('main');

  const nodes = {
    header: {
      tag: '<header>',
      accRole: 'banner',
      accName: 'Main Site Header',
      screenReaderSpeech: '"Banner, Main Site Header"',
      rotorKey: 'H or D'
    },
    nav: {
      tag: '<nav aria-label="Main">',
      accRole: 'navigation',
      accName: 'Main Navigation',
      screenReaderSpeech: '"Navigation, Main, 4 items"',
      rotorKey: 'D'
    },
    main: {
      tag: '<main>',
      accRole: 'main',
      accName: 'Primary Article Content',
      screenReaderSpeech: '"Main landmark, Primary Article Content"',
      rotorKey: 'D (Skip to Main)'
    },
    button: {
      tag: '<button aria-expanded="false">',
      accRole: 'button',
      accName: 'Toggle Menu',
      screenReaderSpeech: '"Toggle Menu, button, collapsed"',
      rotorKey: 'B'
    }
  };

  const curr = nodes[selectedNode];

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Interactive D3-Style Architecture: The Accessibility Tree (a11y tree)
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          WCAG 2.2 AAA &bull; accname 1.3
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Click any HTML DOM node below to see how the browser translates semantic tags into the <strong>Accessibility Tree</strong>, computes its accessible name (accname), and speaks it to blind users via VoiceOver / NVDA.
      </p>

      {/* Nodes selection */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(Object.keys(nodes) as (keyof typeof nodes)[]).map(key => (
          <button
            key={key}
            onClick={() => { sounds.playClick(); setSelectedNode(key); }}
            className={`p-2.5 rounded-xl border text-xs font-mono transition-all text-left ${
              selectedNode === key
                ? 'bg-orange-500/20 border-orange-500 text-orange-300 font-bold shadow-md shadow-orange-500/20'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {nodes[key].tag}
          </button>
        ))}
      </div>

      {/* Translation Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
        {/* Step 1: DOM Tag */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
            1. Raw HTML DOM Node
          </span>
          <div className="text-sm font-mono text-orange-400 font-bold">{curr.tag}</div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Written by the web developer in markup.
          </p>
        </div>

        {/* Step 2: a11y Node */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-orange-500/40 space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-400 block">
            2. Computed a11y Node
          </span>
          <div className="space-y-1 text-xs font-mono">
            <div><span className="text-slate-500">role:</span> <span className="text-emerald-400 font-bold">"{curr.accRole}"</span></div>
            <div><span className="text-slate-500">name:</span> <span className="text-cyan-400 font-bold">"{curr.accName}"</span></div>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Derived by the browser's accname algorithm.
          </p>
        </div>

        {/* Step 3: Screen Reader Speech */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-950/40 to-slate-900 border border-orange-500/50 space-y-2 shadow-xl">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
            <Volume2 className="w-3.5 h-3.5" /> 3. Screen Reader Speech
          </span>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-orange-500/30 text-xs font-mono text-orange-200">
            {curr.screenReaderSpeech}
          </div>
          <div className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
            <span>Rotor Key:</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-white font-bold">{curr.rotorKey}</kbd>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5.2 ARIA LANDMARKS ROTOR
// ==========================================
const AriaLandmarksRotorNavigator: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Eye className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: VoiceOver / NVDA Rotor Navigator
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          ARIA Rotor 3.0
        </span>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        <span className="text-orange-400 font-bold block">VoiceOver Landmarks Menu:</span>
        <div className="space-y-1 text-slate-300">
          <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
            <span>1. banner (Top Header)</span>
            <span className="text-emerald-400">role="banner"</span>
          </div>
          <div className="p-2 rounded-lg bg-orange-950/40 border border-orange-500/50 flex justify-between text-orange-200 font-bold">
            <span>2. main (Core Article)</span>
            <span className="text-emerald-400">role="main"</span>
          </div>
          <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex justify-between">
            <span>3. contentinfo (Footer)</span>
            <span className="text-emerald-400">role="contentinfo"</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 5.3 ARIA LIVE REGIONS (POLITE vs ASSERTIVE)
// ==========================================
const AriaLiveRegionQueue: React.FC = () => {
  const [liveType, setLiveType] = useState<'polite' | 'assertive'>('polite');

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Volume2 className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: aria-live Speech Queue
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Screen Reader Interrupt Protocol
        </span>
      </div>

      <div className="flex gap-2 font-mono text-xs">
        <button
          onClick={() => { sounds.playSwitch(); setLiveType('polite'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            liveType === 'polite' ? 'bg-emerald-600 text-slate-950 font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          aria-live="polite" (Waits for idle pause)
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setLiveType('assertive'); }}
          className={`flex-1 py-2 rounded-xl border transition-all ${
            liveType === 'assertive' ? 'bg-rose-600 text-white font-bold' : 'bg-slate-900 border-slate-800 text-slate-400'
          }`}
        >
          aria-live="assertive" (Interrupts immediately!)
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs">
        {liveType === 'polite' ? (
          <p className="text-emerald-300">
            <strong>polite:</strong> Browser queues the notification and speaks it only when the user finishes reading current sentences. Ideal for chat messages and search counts.
          </p>
        ) : (
          <p className="text-rose-300">
            <strong>assertive:</strong> Screen reader immediately cuts off current speech to announce emergency status. Reserve strictly for session timeouts and server disconnections!
          </p>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 5.4 KEYBOARD FOCUS & INERT ATTRIBUTE
// ==========================================
const KeyboardFocusTrapInertVisualizer: React.FC = () => {
  const [isInert, setIsInert] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Lock className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Native HTML inert Attribute
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Focus Lockdown
        </span>
      </div>

      <button
        onClick={() => { sounds.playSwitch(); setIsInert(!isInert); }}
        className={`w-full py-2 rounded-xl border font-mono text-xs font-bold transition-all ${
          isInert ? 'bg-emerald-600 text-slate-950' : 'bg-rose-600 text-white'
        }`}
      >
        {isInert ? '🔒 Background Content inert="true" (Focus Trapped in Drawer)' : '⚠️ Background Unlocked (Keyboard Can Tab Into Background)'}
      </button>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        <p className="text-slate-300">
          The native <code>inert</code> attribute prevents all clicks, keyboard focus, and screen reader text selection on obscured background regions with a single HTML attribute!
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 6.1 HEAD VIEWPORT SIMULATOR
// ==========================================
const HeadViewportSimulator: React.FC = () => {
  const [hasViewport, setHasViewport] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Smartphone className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;meta name="viewport"&gt; Simulator
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Mobile Scale Engine
        </span>
      </div>

      <button
        onClick={() => { sounds.playSwitch(); setHasViewport(!hasViewport); }}
        className={`w-full py-2 rounded-xl border font-mono text-xs font-bold transition-all ${
          hasViewport ? 'bg-emerald-600 text-slate-950' : 'bg-rose-600 text-white'
        }`}
      >
        {hasViewport ? '📱 width=device-width, initial-scale=1.0 (Crisp Responsive)' : '🔬 Missing Viewport Meta (Simulates 980px Desktop Tiny Zoom)'}
      </button>

      <div className={`p-4 rounded-2xl border text-center font-mono transition-all ${
        hasViewport ? 'bg-slate-900 border-slate-700 text-xs text-emerald-300' : 'bg-slate-950 border-rose-500 text-[8px] text-rose-300'
      }`}>
        {hasViewport 
          ? 'Modern 1:1 CSS pixel ratio matching physical display.' 
          : '⚠️ Microscopic font rendering! User is forced to double-tap and pinch-zoom to read.'}
      </div>
    </div>
  );
};

// ==========================================
// 6.2 SOCIAL GRAPH CARD STUDIO
// ==========================================
const SocialGraphCardStudio: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Share2 className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Open Graph &amp; Twitter Card Preview
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          og:image &bull; twitter:card
        </span>
      </div>

      <div className="max-w-md mx-auto rounded-2xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl font-mono text-xs">
        <div className="h-36 bg-gradient-to-tr from-orange-600 to-amber-700 flex items-center justify-center font-bold text-white text-base">
          edxpro &bull; HTML Living Standard
        </div>
        <div className="p-4 space-y-1">
          <div className="text-[10px] text-slate-400 uppercase">html.edxpro.in</div>
          <div className="font-bold text-white text-sm">HTMLverse: Master Web Platform Engineering</div>
          <p className="text-slate-300 text-[11px]">32 interactive lessons from zero tags to platform architectural mastery.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 6.3 JSON-LD GOOGLE SNIPPET PREVIEW
// ==========================================
const JsonLdGoogleSnippetPreview: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Search className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: JSON-LD Google Rich Results Preview
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          schema.org/Course
        </span>
      </div>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-1 font-sans text-xs">
        <div className="flex items-center gap-2 text-slate-400 font-mono text-[10px]">
          <span className="font-bold text-white">Google Search</span> &bull; https://html.edxpro.in
        </div>
        <div className="text-sm font-bold text-blue-400 hover:underline cursor-pointer">
          HTMLverse — 32 Production HTML Architecture Modules
        </div>
        <div className="flex items-center gap-2 text-[11px] text-amber-400">
          <span>★★★★★ 5.0 (1,420 ratings)</span> &bull; <span>Free Masterclass</span>
        </div>
        <p className="text-slate-300 text-xs">
          Learn native &lt;dialog&gt;, Popover API, FormData, Accessibility Tree, and Web Components with Taggy the Builder.
        </p>
      </div>
    </div>
  );
};

// ==========================================
// 6.4 SPECULATION RULES WATERFALL
// ==========================================
const SpeculationRulesWaterfall: React.FC = () => {
  const [useSpeculation, setUseSpeculation] = useState<boolean>(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Speculation Rules vs Cold Navigation
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Instantaneous Navigations
        </span>
      </div>

      <div className="flex gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono">
        <button
          onClick={() => { sounds.playSwitch(); setUseSpeculation(false); }}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            !useSpeculation ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          Cold Link Click (850ms TTFB)
        </button>
        <button
          onClick={() => { sounds.playLevelUp(); setUseSpeculation(true); confetti({ particleCount: 20, spread: 45 }); }}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            useSpeculation ? 'bg-orange-600 text-slate-950 font-bold shadow-md shadow-orange-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Speculation Rules Prerender (0ms Instant!)
        </button>
      </div>

      <div className="space-y-3 font-mono text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>DNS + TLS Handshake</span>
            <span className={useSpeculation ? 'text-emerald-400' : 'text-slate-400'}>{useSpeculation ? '0ms (Preconnected)' : '180ms'}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <motion.div 
              animate={{ width: useSpeculation ? '0%' : '35%' }}
              className="h-full bg-cyan-500" 
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>HTML Download &amp; Parsing</span>
            <span className={useSpeculation ? 'text-emerald-400' : 'text-slate-400'}>{useSpeculation ? '0ms (Prerendered)' : '420ms'}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <motion.div 
              animate={{ width: useSpeculation ? '0%' : '75%' }}
              className="h-full bg-amber-500" 
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>Perceived Navigation Latency</span>
            <span className={useSpeculation ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
              {useSpeculation ? '⚡ 0ms (INSTANTANEOUS)' : '🐢 850ms (White Screen Flash)'}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <motion.div 
              animate={{ width: useSpeculation ? '2%' : '100%' }}
              className={`h-full ${useSpeculation ? 'bg-emerald-500' : 'bg-rose-500'}`} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7.1 TEMPLATE & SLOT PROJECTION
// ==========================================
const TemplateSlotProjectionVisualizer: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Code className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: &lt;template&gt; &amp; &lt;slot&gt; Projection
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Inert Blueprint Cloning
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-orange-400 font-bold block">&lt;template id="card"&gt;</span>
          <p className="text-slate-400 text-[11px]">Inert DOM. Scripts do not execute and images do not load until cloned via <code>document.importNode()</code>.</p>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-orange-500/40 space-y-1">
          <span className="text-emerald-400 font-bold block">&lt;slot name="title"&gt;</span>
          <p className="text-slate-400 text-[11px]">Projects outer user content directly into the shadow template without breaking encapsulation.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7.2 SHADOW DOM ENCAPSULATION
// ==========================================
const ShadowDomEncapsulationVisualizer: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Shield className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Shadow DOM Encapsulation Boundary
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Soundproof Style Boundary
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Outer Light DOM */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 space-y-2 font-mono text-xs">
          <div className="text-[10px] text-slate-500 uppercase font-bold">LIGHT DOM (Outer Page)</div>
          <span className="font-mono text-cyan-400">button {'{ background: red; }'}</span>
          <button className="w-full py-2 rounded-xl font-bold text-white bg-rose-600">
            Outer Global Button (Red)
          </button>
          <p className="text-[11px] text-slate-400">Global styles pollute everything in the outer document.</p>
        </div>

        {/* Shadow Root */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-950/40 to-slate-900 border border-orange-500/60 space-y-2 font-mono text-xs shadow-xl relative">
          <div className="absolute top-2 right-2 text-[10px] px-2 py-0.5 rounded-full bg-orange-500 text-slate-950 font-bold">
            SHADOW ROOT (Soundproof)
          </div>
          <span className="font-mono text-orange-300 uppercase font-bold block">&lt;custom-user-card&gt;:</span>
          <button className="w-full py-2 rounded-xl font-bold text-slate-950 bg-orange-500 shadow-lg shadow-orange-500/30">
            Encapsulated Button (:host Scoped)
          </button>
          <p className="text-[11px] text-orange-200">Unaffected by page CSS! Styles are 100% soundproof and scoped.</p>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7.3 SECURITY SANDBOX DECONTAMINATOR
// ==========================================
const SecuritySandboxDecontaminator: React.FC = () => {
  const [hasSanitized, setHasSanitized] = useState<boolean>(true);

  const rawPayload = '<img src=x onerror=alert("XSS Hack!")> <p>Safe Text</p>';
  const cleanPayload = '<img src="x"> <p>Safe Text</p>';

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Shield className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: HTML Sanitizer API &amp; &lt;iframe sandbox&gt;
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Defense in Depth
        </span>
      </div>

      <div className="flex gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono">
        <button
          onClick={() => { sounds.playError(); setHasSanitized(false); }}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            !hasSanitized ? 'bg-rose-600 text-white font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          Raw Untrusted Input (Dangerous XSS!)
        </button>
        <button
          onClick={() => { sounds.playSuccess(); setHasSanitized(true); confetti({ particleCount: 25, spread: 50 }); }}
          className={`flex-1 py-1.5 rounded-lg transition-all ${
            hasSanitized ? 'bg-emerald-600 text-slate-950 font-bold shadow-md shadow-emerald-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Sanitizer API Clean Room (XSS Stripped)
        </button>
      </div>

      <div className={`p-4 rounded-2xl border font-mono text-xs space-y-2 ${
        hasSanitized ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/30 border-rose-500/50 text-rose-200'
      }`}>
        <div className="flex items-center justify-between">
          <span>{hasSanitized ? '✅ Sanitized Safe DOM:' : '⚠️ Dangerous Raw String:'}</span>
          <span>{hasSanitized ? '0 Vulnerabilities' : 'CRITICAL XSS ATTACK'}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs overflow-x-auto">
          <code>{hasSanitized ? cleanPayload : rawPayload}</code>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 7.4 PWA & OFFLINE RADAR
// ==========================================
const PwaServiceWorkerRadar: React.FC = () => {
  const [isOnline, setIsOnline] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <WifiOff className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Service Worker &amp; Offline Cache Radar
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300 border border-orange-500/40 font-mono">
          Cache Storage API
        </span>
      </div>

      <button
        onClick={() => { sounds.playSwitch(); setIsOnline(!isOnline); }}
        className={`w-full py-2 rounded-xl border font-mono text-xs font-bold transition-all ${
          isOnline ? 'bg-emerald-600 text-slate-950' : 'bg-amber-600 text-slate-950'
        }`}
      >
        {isOnline ? '🟢 Network Online (Edge Server Active)' : '🔴 Network Severed (Simulating Offline Tunnel)'}
      </button>

      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs space-y-2">
        <p className="text-slate-300">
          {isOnline 
            ? 'Serving assets from fast edge CDN while updating Cache Storage in background.' 
            : '⚡ Service Worker intercepting fetch event: Serving complete HTML app instantly from Cache Storage! Zero downtime.'}
        </p>
      </div>
    </div>
  );
};

// ==========================================
// DEFAULT UNIVERSAL PLATFORM NODE EXPLORER
// ==========================================
const UniversalPlatformNodeExplorer: React.FC<{ topicId: string }> = ({ topicId }) => {
  const [pulseCount, setPulseCount] = useState<number>(1);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-orange-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-sm tracking-wide uppercase">
          <Activity className="w-4 h-4 animate-pulse" /> Animated Architecture Object: WHATWG Web Platform Pipeline
        </div>
        <button
          onClick={() => {
            sounds.playLevelUp();
            setPulseCount(p => p + 1);
            confetti({ particleCount: 20, spread: 40 });
          }}
          className="px-2.5 py-1 rounded-full bg-orange-500/20 hover:bg-orange-500/30 text-orange-300 border border-orange-500/40 font-mono text-xs flex items-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="w-3 h-3 text-orange-400" /> Pulse Telemetry (#{pulseCount})
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Input Token</span>
          <div className="font-bold text-orange-400">&lt;HTML Stream&gt;</div>
          <p className="text-[10px] text-slate-400">Byte stream decoded</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Tree Construction</span>
          <div className="font-bold text-amber-400">DOM Tree</div>
          <p className="text-[10px] text-slate-400">Nodes linked in memory</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Accessibility</span>
          <div className="font-bold text-emerald-400">a11y Tree</div>
          <p className="text-[10px] text-slate-400">accname computed</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase">Rendering Pipeline</span>
          <div className="font-bold text-cyan-400">60 FPS Paint</div>
          <p className="text-[10px] text-slate-400">Hardware accelerated</p>
        </div>
      </div>
    </div>
  );
};

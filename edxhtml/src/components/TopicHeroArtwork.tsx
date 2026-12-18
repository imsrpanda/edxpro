import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Flame, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle,
  FileCode2,
  Terminal,
  Smartphone,
  Sliders,
  Lock,
  Zap,
  Film,
  Monitor,
  Eye,
  Radio,
  Share2,
  Database,
  Box,
  Compass,
  Gauge
} from 'lucide-react';
import { VisualStory } from '../types';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
  // If a real 3D raster image is provided, display it gracefully
  if (story.imageUrl) {
    return (
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-orange-500/40 shadow-2xl bg-slate-950 group ${className}`}>
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-300 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-orange-500/40 shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-orange-400" /> Taggy 3D Illustrated
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            WHATWG 2026
          </span>
        </div>
      </div>
    );
  }

  // Render a specialized, animated, topic-specific architectural schematic
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-orange-950/50 border-2 border-orange-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber Blueprint Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#f97316 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Ambient Top Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* 1. Header Bar: Topic Category & Live Pulse */}
      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-orange-300">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-ping" />
          <span>{getHtmlTopicCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '🧱'}
        </span>
      </div>

      {/* 2. Center: Dedicated Animated Topic Concept Visualizer */}
      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderHtmlTopicSchematic(topicId)}
      </div>

      {/* 3. Footer Bar: Topic Label & Mascot Signature */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-orange-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          {/* Mini Taggy Builder Avatar */}
          <div className="w-5 h-5 rounded-lg bg-orange-500/20 border border-orange-400/40 flex items-center justify-center shrink-0">
            <span className="text-xs">👷</span>
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[170px]">
            {getTopicCleanTitle(topicId, story.title)}
          </span>
        </div>

        <span className="text-[9px] font-mono text-orange-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-orange-950/60 border border-orange-500/30">
          {getHtmlArchitectureTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

// ==========================================
// TOPIC SCHEMATIC RENDERER
// Dedicated visual illustration for HTML topics!
// ==========================================
function renderHtmlTopicSchematic(id: string) {
  // 3.2 Constraint Validation API
  if (id.includes('constraint') || id.includes('validity') || id.includes('validation')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-emerald-500/50 text-center">
          <span className="text-[8px] font-mono text-emerald-300 block">ValidityState</span>
          <span className="text-[9px] font-mono text-emerald-200 font-bold">valid: true</span>
        </div>
        <span className="text-orange-400 font-mono text-xs">|</span>
        <div className="p-2 rounded-xl bg-rose-950/80 border border-rose-500/50 text-center">
          <span className="text-[8px] font-mono text-rose-300 block">:user-invalid</span>
          <span className="text-[9px] font-mono text-rose-200 font-bold">Custom Error</span>
        </div>
      </div>
    );
  }

  // 3.3 Modern Mobile Autofill
  if (id.includes('autofill') || id.includes('autocomplete') || id.includes('inputmode')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-orange-500/40 text-center">
          <Smartphone className="w-3.5 h-3.5 text-orange-400 mx-auto mb-0.5" />
          <span className="text-[8px] font-mono text-orange-300 font-bold block">inputmode="numeric"</span>
        </div>
        <span className="text-orange-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-orange-950 border border-orange-400 text-[8px] font-mono text-white font-bold shadow-md shadow-orange-500/20">
          autocomplete="one-time-code"
        </div>
      </div>
    );
  }

  // 3.4 Specialized Input Types: color, range, datalist
  if (id.includes('specialized') || id.includes('datalist') || id.includes('color') || id.includes('range')) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 p-1.5 rounded-lg bg-slate-900 border border-slate-700">
          <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-rose-500 via-amber-400 to-cyan-400 border border-white/40" />
          <span className="text-[8px] font-mono text-slate-300">type="color"</span>
        </div>
        <div className="p-1.5 rounded-lg bg-slate-900 border border-orange-500/40">
          <span className="text-[8px] font-mono text-orange-300 font-bold">&lt;datalist /&gt;</span>
        </div>
      </div>
    );
  }

  // 3.5 Multipart Uploads & Security
  if (id.includes('multipart') || id.includes('upload') || id.includes('form-security')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center">
          <Lock className="w-3.5 h-3.5 text-amber-400 mx-auto mb-0.5" />
          <span className="text-[8px] font-mono text-slate-300 block">multipart/form-data</span>
        </div>
        <span className="text-orange-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-orange-950 border border-orange-400 text-center shadow-md shadow-orange-500/20">
          <span className="text-[8px] font-mono text-orange-200 font-bold block">Secure CSRF</span>
          <span className="text-[7px] text-orange-300">Binary Payload</span>
        </div>
      </div>
    );
  }

  // 4.2 Modern Image Formats & fetchpriority
  if (id.includes('fetchpriority') || id.includes('avif') || id.includes('formats')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-gradient-to-tr from-orange-950 to-amber-900 border border-orange-400 text-center shadow-lg shadow-orange-500/20">
          <Zap className="w-3.5 h-3.5 text-amber-300 mx-auto mb-0.5 animate-pulse" />
          <span className="text-[9px] font-mono text-orange-200 font-bold block">fetchpriority="high"</span>
          <span className="text-[7px] text-orange-300">Zero LCP Delay</span>
        </div>
        <div className="text-[8px] font-mono text-slate-400 bg-slate-900 p-1.5 rounded border border-slate-700">
          AVIF / WebP
        </div>
      </div>
    );
  }

  // 4.3 Accessible Video & WebVTT
  if (id.includes('video') || id.includes('audio') || id.includes('webvtt')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center">
          <Film className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-0.5" />
          <span className="text-[8px] font-mono text-slate-300 block">&lt;video&gt;</span>
        </div>
        <span className="text-orange-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-orange-950 border border-orange-400 text-center shadow-md shadow-orange-500/20">
          <span className="text-[8px] font-mono text-orange-200 font-bold block">&lt;track kind="subtitles"&gt;</span>
          <span className="text-[7px] text-orange-300">WebVTT Captions</span>
        </div>
      </div>
    );
  }

  // 4.4 Resolution Switching: srcset & sizes
  if (id.includes('resolution') || id.includes('srcset') || id.includes('sizes')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          1x (720p)
        </div>
        <div className="px-2 py-1 rounded bg-slate-900 border border-orange-500/40 text-[8px] font-mono text-orange-300">
          2x (1080p)
        </div>
        <div className="px-2 py-1 rounded bg-orange-950 border border-orange-400 text-[8px] font-mono text-orange-200 font-bold shadow-sm shadow-orange-500/20">
          3x (4K Retina)
        </div>
      </div>
    );
  }

  // 5.4 Focus Management & inert
  if (id.includes('inert') || id.includes('focus') || id.includes('trap')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 opacity-40 text-center">
          <span className="text-[8px] font-mono text-slate-500 block">inert</span>
          <span className="text-[7px] text-slate-600">Unfocusable</span>
        </div>
        <span className="text-orange-400 font-mono">⚡</span>
        <div className="p-2 rounded-xl bg-orange-950 border border-orange-400 text-center shadow-lg shadow-orange-500/20">
          <span className="text-[9px] font-mono text-orange-200 font-bold block">&lt;dialog.showModal()&gt;</span>
          <span className="text-[7px] text-orange-300">Focus Trapped</span>
        </div>
      </div>
    );
  }

  // 6.4 Speculation Rules API
  if (id.includes('speculation') || id.includes('prerender')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-center">
          <span className="text-[8px] font-mono text-cyan-300 block">&lt;script type="speculationrules"&gt;</span>
          <span className="text-[7px] text-slate-400">Prerender Rule</span>
        </div>
        <span className="text-orange-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-gradient-to-tr from-orange-950 to-amber-900 border border-orange-400 text-center shadow-lg shadow-orange-500/20">
          <span className="text-[9px] font-mono text-orange-200 font-bold block">0ms Navigation</span>
          <span className="text-[7px] text-orange-300">Near-Instant</span>
        </div>
      </div>
    );
  }

  // 7.2 Shadow DOM
  if (id.includes('shadow') || id.includes('encapsulation')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center">
          <span className="text-[8px] font-mono text-slate-400 block">Light DOM</span>
          <span className="text-[7px] text-slate-500">Global Styles</span>
        </div>
        <span className="text-orange-400 font-mono">🛡️</span>
        <div className="p-2 rounded-xl bg-orange-950 border border-orange-400 text-center shadow-lg shadow-orange-500/20">
          <span className="text-[9px] font-mono text-orange-200 font-bold block">#shadow-root</span>
          <span className="text-[7px] text-orange-300">Scoped Sandbox</span>
        </div>
      </div>
    );
  }

  // Universal HTML5 Baseline Fallback
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-400 flex items-center justify-center text-orange-300">
        <FileCode2 className="w-5 h-5 animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono font-bold text-white">WHATWG 2026</span>
        <span className="text-[8px] font-mono text-orange-400">Baseline Web Platform</span>
      </div>
    </div>
  );
}

function getHtmlTopicCategory(topicId: string): string {
  if (topicId.startsWith('why') || topicId.includes('anatomy') || topicId.includes('links') || topicId.includes('lists') || topicId.includes('clean')) {
    return 'CH 01 • SKELETON BASICS';
  }
  if (topicId.includes('dialog') || topicId.includes('popover') || topicId.includes('details') || topicId.includes('meter') || topicId.includes('canvas')) {
    return 'CH 02 • INTERACTIVE PRIMITIVES';
  }
  if (topicId.includes('form') || topicId.includes('validation') || topicId.includes('autofill') || topicId.includes('select')) {
    return 'CH 03 • MODERN FORMS';
  }
  if (topicId.includes('media') || topicId.includes('image') || topicId.includes('picture') || topicId.includes('video')) {
    return 'CH 04 • RESPONSIVE MEDIA';
  }
  if (topicId.includes('access') || topicId.includes('aria') || topicId.includes('inert') || topicId.includes('semantic')) {
    return 'CH 05 • ACCESSIBILITY & A11Y';
  }
  if (topicId.includes('seo') || topicId.includes('speculation') || topicId.includes('meta') || topicId.includes('json-ld')) {
    return 'CH 06 • SEO & SPEED';
  }
  return 'CH 07 • WEB COMPONENTS & SECURITY';
}

function getTopicCleanTitle(topicId: string, fullTitle: string): string {
  return fullTitle.replace(/[🧱🎨⚡🧬🍍⚛️🛡️🚀💡]/g, '').split(' In Plain English')[0].trim();
}

function getHtmlArchitectureTag(topicId: string): string {
  if (topicId.includes('dialog') || topicId.includes('popover')) return 'ZERO-JS UI';
  if (topicId.includes('select')) return 'BASE SELECT';
  if (topicId.includes('inert')) return 'INERT A11Y';
  if (topicId.includes('speculation')) return 'PRERENDER';
  if (topicId.includes('shadow')) return 'SHADOW DOM';
  if (topicId.includes('fetchpriority')) return 'FETCHPRIORITY';
  return 'BASELINE 2026';
}

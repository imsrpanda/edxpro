import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Zap, 
  Cpu, 
  ShieldCheck, 
  Activity, 
  RefreshCw, 
  Lock, 
  Database,
  ArrowRightLeft,
  GitBranch,
  Split,
  Eye,
  Flame,
  Radio,
  FileCode2,
  Workflow,
  Sliders,
  CheckCircle2,
  Shield,
  Clock,
  Sparkle
} from 'lucide-react';
import { VisualStory } from '../types';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
  // If a real raster image was provided, display it gracefully
  if (story.imageUrl) {
    return (
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-rose-500/40 shadow-2xl bg-slate-950 group ${className}`}>
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-300 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-rose-500/40 shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-rose-400" /> Angulus Illustrated
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            Angular 19+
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
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-rose-950/50 border-2 border-rose-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber Angular Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#f43f5e 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Ambient Top Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* 1. Header Bar: Topic Category & Live Pulse */}
      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-rose-300">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping" />
          <span>{getAngularTopicCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '🛡️'}
        </span>
      </div>

      {/* 2. Center: Dedicated Animated Topic Concept Visualizer */}
      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderAngularTopicSchematic(topicId)}
      </div>

      {/* 3. Footer Bar: Topic Label & Mascot Signature */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-rose-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          {/* Mini Angulus Avatar */}
          <div className="w-5 h-5 rounded-lg bg-rose-500/20 border border-rose-400/40 flex items-center justify-center shrink-0">
            <Shield className="w-3.5 h-3.5 text-rose-400" />
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[170px]">
            {getTopicCleanTitle(topicId, story.title)}
          </span>
        </div>

        <span className="text-[9px] font-mono text-rose-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-rose-950/60 border border-rose-500/30">
          {getAngularArchitectureTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

// ==========================================
// TOPIC SCHEMATIC RENDERER
// Dedicated visual illustration for all 30 Angular 19 topics!
// ==========================================
function renderAngularTopicSchematic(id: string) {
  // 1.1 Angular 19 Mental Model: Standalone & Zoneless
  if (id.includes('zoneless') || id.includes('mental-model')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center opacity-60">
          <span className="text-[8px] font-mono text-slate-400 block line-through">Zone.js</span>
          <span className="text-[7px] text-slate-500">Monkey Patching</span>
        </div>
        <span className="text-rose-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-gradient-to-tr from-rose-950 to-red-900 border border-rose-400 text-center shadow-lg shadow-rose-500/20">
          <span className="text-[9px] font-mono text-rose-200 font-bold block">Zoneless Engine</span>
          <span className="text-[7px] text-rose-300">Microtask Turbo</span>
        </div>
      </div>
    );
  }

  // 1.2 Modern Control Flow: @if, @for, @switch
  if (id.includes('control-flow') || id.includes('template') || id.includes('@if')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-rose-950 border border-rose-500/50 text-[9px] font-mono text-rose-300 font-bold">
          @if (user())
        </div>
        <span className="text-slate-600 font-mono">|</span>
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-amber-300">
          @for (item of items(); track item.id)
        </div>
      </div>
    );
  }

  // 1.3 Signal-Based Reactivity: signal(), computed(), effect()
  if (id.includes('signal') && !id.includes('store')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-rose-950 border border-rose-400 text-[9px] font-mono text-rose-300 font-bold">
          signal(0)
        </div>
        <motion.div 
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-rose-400"
        >
          ➔
        </motion.div>
        <div className="px-2 py-1 rounded bg-gradient-to-r from-red-950 to-rose-900 border border-rose-400 text-[9px] font-mono text-white font-bold shadow-md shadow-rose-500/20">
          computed()
        </div>
        <span className="text-rose-400 text-xs">➔</span>
        <div className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          effect()
        </div>
      </div>
    );
  }

  // 1.4 Component Communication: input(), output(), model()
  if (id.includes('communication') || id.includes('input') || id.includes('model()')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-lg bg-slate-900 border border-rose-500/40 text-center">
          <span className="text-[8px] font-mono text-rose-300 font-bold block">input.required()</span>
          <span className="text-[7px] text-slate-400">Signal In</span>
        </div>
        <span className="text-rose-400 font-mono">⇄</span>
        <div className="p-1.5 rounded-lg bg-rose-950 border border-rose-400 text-center shadow-md shadow-rose-500/20">
          <span className="text-[8px] font-mono text-rose-200 font-bold block">model()</span>
          <span className="text-[7px] text-rose-300">2-Way Signal</span>
        </div>
      </div>
    );
  }

  // 2.1 Hierarchical Dependency Injection
  if (id.includes('dependency-injection') || id.includes('di') || id.includes('inject')) {
    return (
      <div className="flex flex-col items-center gap-1">
        <div className="px-2 py-0.5 rounded bg-rose-950 border border-rose-500/50 text-[8px] font-mono text-rose-300">
          Root Injector (Singleton)
        </div>
        <div className="h-3 w-0.5 bg-gradient-to-b from-rose-500 to-amber-500" />
        <div className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-amber-300">
          Environment / Node Injector
        </div>
      </div>
    );
  }

  // 3.1 Content Projection & @let
  if (id.includes('content-projection') || id.includes('ng-content') || id.includes('@let')) {
    return (
      <div className="flex items-center gap-2">
        <div className="w-16 h-10 rounded border-2 border-dashed border-rose-400/60 flex items-center justify-center bg-rose-950/30 text-[8px] font-mono text-rose-300 font-bold">
          &lt;ng-content&gt;
        </div>
        <span className="text-xs text-rose-400">⇦</span>
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          @let total = sum()
        </div>
      </div>
    );
  }

  // 3.4 @defer Blocks & Lazy Hydration
  if (id.includes('defer') || id.includes('lazy') || id.includes('hydration')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-amber-500/40 text-center">
          <Clock className="w-3.5 h-3.5 text-amber-400 mx-auto mb-0.5" />
          <span className="text-[8px] font-mono text-amber-300 font-bold block">@placeholder</span>
          <span className="text-[7px] text-slate-400">Lightweight Shell</span>
        </div>
        <motion.div 
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-rose-400 text-xs font-mono"
        >
          ➔
        </motion.div>
        <div className="p-2 rounded-xl bg-rose-950 border border-rose-400 text-center shadow-lg shadow-rose-500/20">
          <span className="text-[8px] font-mono text-rose-200 font-bold block">@defer (on viewport)</span>
          <span className="text-[7px] text-rose-300">Streaming Chunk</span>
        </div>
      </div>
    );
  }

  // 4.2 NgRx SignalStore
  if (id.includes('signalstore') || id.includes('store') || id.includes('ngrx')) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/20 border-2 border-rose-400 flex items-center justify-center text-rose-300 text-lg shadow-lg shadow-rose-500/20">
          🛡️
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-mono text-white font-bold">signalStore()</span>
          <span className="text-[8px] font-mono text-rose-400">withState • withMethods</span>
        </div>
      </div>
    );
  }

  // Universal Angular 19 Core Fallback
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-400 flex items-center justify-center text-rose-300">
        <Shield className="w-5 h-5 animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono font-bold text-white">Angular 19 Paladin</span>
        <span className="text-[8px] font-mono text-rose-400">Zoneless &amp; Signals</span>
      </div>
    </div>
  );
}

function getAngularTopicCategory(topicId: string): string {
  if (topicId.startsWith('ch01') || topicId.includes('zoneless') || topicId.includes('control') || topicId.includes('signals')) {
    return 'CH 01 • SIGNALS & ZONELESS';
  }
  if (topicId.startsWith('ch02') || topicId.includes('dependency') || topicId.includes('inject')) {
    return 'CH 02 • DEPENDENCY INJECTION';
  }
  if (topicId.startsWith('ch03') || topicId.includes('defer') || topicId.includes('content') || topicId.includes('viewchild')) {
    return 'CH 03 • ADVANCED TEMPLATES';
  }
  if (topicId.startsWith('ch04') || topicId.includes('signalstore') || topicId.includes('rxjs')) {
    return 'CH 04 • SIGNALSTORE & RXJS';
  }
  if (topicId.startsWith('ch05') || topicId.includes('form')) {
    return 'CH 05 • TYPED FORMS';
  }
  if (topicId.startsWith('ch06') || topicId.includes('router') || topicId.includes('guard')) {
    return 'CH 06 • FUNCTIONAL ROUTER';
  }
  return 'CH 07 • ENTERPRISE & SSR';
}

function getTopicCleanTitle(topicId: string, fullTitle: string): string {
  return fullTitle.replace(/[🛡️⚡🧬🍍⚛️🚀💡]/g, '').split(' In Plain English')[0].trim();
}

function getAngularArchitectureTag(topicId: string): string {
  if (topicId.includes('zoneless')) return 'ZONELESS';
  if (topicId.includes('signal') && !topicId.includes('store')) return 'SIGNALS';
  if (topicId.includes('defer')) return '@DEFER';
  if (topicId.includes('signalstore')) return 'SIGNALSTORE';
  if (topicId.includes('inject')) return 'FUNCTIONAL DI';
  if (topicId.includes('router')) return 'STANDALONE';
  return 'ANGULAR 19';
}

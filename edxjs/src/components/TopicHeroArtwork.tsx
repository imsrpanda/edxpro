import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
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
  AlertTriangle,
  Clock,
  Layers,
  Terminal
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
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-2xl bg-slate-950 group ${className}`}>
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-amber-500/40 shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-amber-400" /> Javy Illustrated
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            ES2026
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
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/50 border-2 border-amber-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber JavaScript Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#f59e0b 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Ambient Top Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* 1. Header Bar: Topic Category & Live Pulse */}
      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span>{getJsTopicCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '⚡'}
        </span>
      </div>

      {/* 2. Center: Dedicated Animated Topic Concept Visualizer */}
      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderJsTopicSchematic(topicId)}
      </div>

      {/* 3. Footer Bar: Topic Label & Mascot Signature */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-amber-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          {/* Mini Javy Wizard Avatar */}
          <div className="w-5 h-5 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
            <span className="text-xs">⚡</span>
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[170px]">
            {getTopicCleanTitle(topicId, story.title)}
          </span>
        </div>

        <span className="text-[9px] font-mono text-amber-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/30">
          {getJsArchitectureTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

// ==========================================
// TOPIC SCHEMATIC RENDERER
// Dedicated visual illustration for all 31 JS topics!
// ==========================================
function renderJsTopicSchematic(id: string) {
  // 1.1 V8 Engine Execution Pipeline
  if (id.includes('v8') || id.includes('engine') || id.includes('jit')) {
    return (
      <div className="flex items-center gap-2 w-full justify-center">
        <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-center">
          <span className="text-[7px] font-mono text-slate-400 block">AST</span>
          <span className="text-[9px] font-mono text-amber-300 font-bold">Ignition</span>
        </div>
        <motion.div 
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="text-amber-400 text-xs font-mono"
        >
          ➔
        </motion.div>
        <div className="p-2 rounded-xl bg-gradient-to-tr from-amber-950 to-yellow-900 border border-amber-400 text-center shadow-lg shadow-amber-500/20">
          <span className="text-[8px] font-mono text-amber-300 block">TurboFan JIT</span>
          <span className="text-[10px] font-mono text-white font-bold">Raw Assembly</span>
        </div>
      </div>
    );
  }

  // 1.2 Temporal Dead Zone & Variables
  if (id.includes('tdz') || id.includes('variables')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-center">
          <span className="text-[8px] font-mono text-rose-300 block">TDZ Phase</span>
          <span className="text-[7px] text-rose-400">ReferenceError!</span>
        </div>
        <span className="text-amber-400 font-mono text-xs">➔</span>
        <div className="p-2 rounded-xl bg-amber-950 border border-amber-400 text-center shadow-md shadow-amber-500/20">
          <span className="text-[8px] font-mono text-amber-300 block">const x = 42</span>
          <span className="text-[7px] text-amber-200">Initialized</span>
        </div>
      </div>
    );
  }

  // 1.3 Coercion Matrix
  if (id.includes('coercion') || id.includes('types')) {
    return (
      <div className="flex items-center gap-3">
        <div className="px-2 py-1.5 rounded bg-slate-900 border border-slate-700 text-[9px] font-mono text-slate-400">
          '5' - 3 = <span className="text-amber-300 font-bold">2</span>
        </div>
        <span className="text-slate-600 font-mono">|</span>
        <div className="px-2 py-1.5 rounded bg-amber-950 border border-amber-400 text-[9px] font-mono text-amber-300 font-bold shadow-sm shadow-amber-500/20">
          0 === '' (false)
        </div>
      </div>
    );
  }

  // 1.3 Loops & Control Flow
  if (id.includes('loop') || id.includes('control')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-amber-500/40 text-[8px] font-mono text-amber-300">
          for...of [values]
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-amber-950 border border-amber-400 text-[8px] font-mono text-white font-bold">
          switch(state)
        </div>
      </div>
    );
  }

  // 1.4 Functions, Scope & Modern Objects
  if (id.includes('functions') || id.includes('objects')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-amber-500/40 text-[8px] font-mono text-amber-300">
          () =&gt; &#123; &#125;
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-amber-950 border border-amber-400 text-[8px] font-mono text-white font-bold">
          user?.avatar ?? fallback
        </div>
      </div>
    );
  }

  // 2.1 Closures & Variable Backpack
  if (id.includes('closure')) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 text-lg shadow-lg shadow-amber-500/20">
          🎒
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-mono text-white font-bold">Lexical Scope</span>
          <span className="text-[8px] font-mono text-amber-400">Heap Persistence</span>
        </div>
      </div>
    );
  }

  // 2.2 Demystifying `this`
  if (id.includes('this')) {
    return (
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          obj.method()
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2.5 py-1.5 rounded-lg bg-amber-950 border border-amber-400 text-[9px] font-mono text-amber-300 font-bold shadow-md shadow-amber-500/20">
          this = obj
        </div>
      </div>
    );
  }

  // 2.3 Prototype Chain
  if (id.includes('prototype')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">instance</div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-amber-950 border border-amber-500/50 text-[8px] font-mono text-amber-300">prototype</div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-400">Object ➔ null</div>
      </div>
    );
  }

  // 3.1 Event Loop & Call Stack
  if (id.includes('event-loop') || id.includes('call-stack')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded bg-slate-900 border border-cyan-500/40 text-center">
          <span className="text-[7px] font-mono text-cyan-300 block">Call Stack</span>
          <span className="text-[8px] font-mono text-slate-200">1 Frame</span>
        </div>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="text-amber-400 text-xs"
        >
          🔄
        </motion.div>
        <div className="p-1.5 rounded bg-amber-950 border border-amber-400 text-center shadow-md shadow-amber-500/20">
          <span className="text-[7px] font-mono text-amber-300 block">Microtasks</span>
          <span className="text-[8px] font-mono text-white font-bold">Promises</span>
        </div>
      </div>
    );
  }

  // 3.2 Promises & 3.3 Async/Await
  if (id.includes('promise') || id.includes('async')) {
    return (
      <div className="flex items-center gap-3">
        <div className="px-2 py-1.5 rounded bg-slate-900 border border-amber-500/40 text-[9px] font-mono text-amber-300">
          Pending
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1.5 rounded bg-emerald-950 border border-emerald-500 text-[9px] font-mono text-emerald-300 font-bold shadow-md shadow-emerald-500/20">
          Fulfilled
        </div>
      </div>
    );
  }

  // 3.5 fetch & Streams & AbortController
  if (id.includes('fetch') || id.includes('stream') || id.includes('abort')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-amber-500/40 text-[8px] font-mono text-amber-300">
          fetch() ReadableStream
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-rose-950 border border-rose-500 text-[8px] font-mono text-rose-300 font-bold">
          AbortSignal.timeout(5s)
        </div>
      </div>
    );
  }

  // 5.1 Object.groupBy & Immutability
  if (id.includes('group') || id.includes('immutability')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          Object.groupBy()
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-amber-950 border border-amber-400 text-[8px] font-mono text-amber-300 font-bold">
          toSorted() Pure
        </div>
      </div>
    );
  }

  // 5.2 Symbols & Explicit Resource Management
  if (id.includes('symbol') || id.includes('iterator') || id.includes('dispose')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          [Symbol.iterator]
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-emerald-950 border border-emerald-500 text-[8px] font-mono text-emerald-300 font-bold">
          using (Symbol.dispose)
        </div>
      </div>
    );
  }

  // 4.3 Modern Observers
  if (id.includes('observer')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-amber-500/40 text-center">
          <Eye className="w-3.5 h-3.5 text-amber-400 mx-auto mb-0.5" />
          <span className="text-[8px] font-mono text-amber-300 block font-bold">IntersectionObserver</span>
          <span className="text-[7px] text-slate-400">Zero Main-Thread Scroll Lag</span>
        </div>
      </div>
    );
  }

  // 6.4 Proxies & Metaprogramming
  if (id.includes('proxy') || id.includes('reflect')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center">
          <span className="text-[8px] font-mono text-slate-400 block">Target Object</span>
        </div>
        <span className="text-amber-400 font-mono">🛡️</span>
        <div className="p-2 rounded-xl bg-amber-950 border border-amber-400 text-center shadow-md shadow-amber-500/20">
          <span className="text-[9px] font-mono text-amber-200 font-bold block">Proxy Traps</span>
          <span className="text-[7px] text-amber-300">Reflect API</span>
        </div>
      </div>
    );
  }

  // 7.4 Temporal API
  if (id.includes('temporal')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 opacity-50 text-center">
          <span className="text-[8px] font-mono text-rose-400 block line-through">Date (1995)</span>
          <span className="text-[7px] text-slate-500">0-indexed</span>
        </div>
        <span className="text-amber-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-amber-950 border border-amber-400 text-center shadow-lg shadow-amber-500/20">
          <span className="text-[9px] font-mono text-amber-200 font-bold block">Temporal API</span>
          <span className="text-[7px] text-amber-300">Immutable &amp; Exact</span>
        </div>
      </div>
    );
  }

  // Universal JavaScript Core Engine Fallback
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400 flex items-center justify-center text-amber-300">
        <Zap className="w-5 h-5 animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono font-bold text-white">JavaScript 2026</span>
        <span className="text-[8px] font-mono text-amber-400">ECMAScript Baseline</span>
      </div>
    </div>
  );
}

function getJsTopicCategory(topicId: string): string {
  if (topicId.startsWith('js-engine') || topicId.includes('variables') || topicId.includes('coercion') || topicId.includes('functions') || topicId.includes('objects')) {
    return 'CH 01 • CORE FOUNDATIONS';
  }
  if (topicId.includes('closure') || topicId.includes('this') || topicId.includes('prototype') || topicId.includes('classes') || topicId.includes('garbage')) {
    return 'CH 02 • CLOSURES & OBJECTS';
  }
  if (topicId.includes('event-loop') || topicId.includes('promise') || topicId.includes('async') || topicId.includes('abort')) {
    return 'CH 03 • ASYNC & EVENT LOOP';
  }
  if (topicId.includes('dom') || topicId.includes('bubbling') || topicId.includes('observer') || topicId.includes('storage')) {
    return 'CH 04 • DOM & WEB PLATFORM';
  }
  if (topicId.includes('array') || topicId.includes('iterator') || topicId.includes('generator') || topicId.includes('currying')) {
    return 'CH 05 • FUNCTIONAL & ITERATION';
  }
  if (topicId.includes('modules') || topicId.includes('debounce') || topicId.includes('workers') || topicId.includes('proxy')) {
    return 'CH 06 • PERFORMANCE & PROXIES';
  }
  return 'CH 07 • SECURITY & ENTERPRISE';
}

function getTopicCleanTitle(topicId: string, fullTitle: string): string {
  return fullTitle.replace(/[🏎️🦖🛂🎒☕⚡🧬🍍⚛️🛡️🚀💡]/g, '').split(' In Plain English')[0].trim();
}

function getJsArchitectureTag(topicId: string): string {
  if (topicId.includes('v8')) return 'V8 JIT';
  if (topicId.includes('tdz')) return 'TDZ SCOPE';
  if (topicId.includes('closure')) return 'CLOSURE';
  if (topicId.includes('event-loop')) return 'EVENT LOOP';
  if (topicId.includes('promise')) return 'PROMISES';
  if (topicId.includes('observer')) return 'OBSERVER';
  if (topicId.includes('temporal')) return 'TEMPORAL';
  if (topicId.includes('proxy')) return 'METAPROGRAM';
  return 'ECMASCRIPT';
}

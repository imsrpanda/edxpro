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
  AlertTriangle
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
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl bg-slate-950 group ${className}`}>
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-emerald-500/40 shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-emerald-400" /> Vuelie Illustrated
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            Vue 3.5+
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
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/50 border-2 border-emerald-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Ambient Top Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* 1. Header Bar: Topic Category & Live Pulse */}
      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>{getTopicCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '⚡'}
        </span>
      </div>

      {/* 2. Center: Dedicated Animated Topic Concept Visualizer */}
      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderTopicSchematic(topicId)}
      </div>

      {/* 3. Footer Bar: Topic Label & Mascot Signature */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-emerald-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          {/* Mini Vuelie Avatar */}
          <div className="w-5 h-5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
            <svg viewBox="0 0 100 100" className="w-3.5 h-3.5">
              <polygon points="50,15 20,40 32,45 50,28 68,45 80,40" fill="#34d399" />
              <rect x="25" y="35" width="50" height="45" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="4" />
              <rect x="35" y="45" width="30" height="15" rx="6" fill="#022c22" />
              <path d="M 40 52 Q 45 48 50 52" stroke="#34d399" strokeWidth="3" fill="none" />
              <path d="M 50 52 Q 55 48 60 52" stroke="#34d399" strokeWidth="3" fill="none" />
            </svg>
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[170px]">
            {getTopicCleanTitle(topicId, story.title)}
          </span>
        </div>

        <span className="text-[9px] font-mono text-emerald-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
          {getTopicArchitectureTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

// ==========================================
// TOPIC SCHEMATIC RENDERER
// Dedicated visual illustration for all 31+ Vue topics!
// ==========================================
function renderTopicSchematic(id: string) {
  // 1.1 Options API vs Modern <script setup>
  if (id.includes('options-vs-script') || id.includes('mental-model')) {
    return (
      <div className="flex items-center gap-4 w-full justify-center">
        {/* Old Options API Drawer */}
        <div className="flex flex-col items-center gap-1 opacity-60">
          <div className="w-14 h-14 rounded-xl bg-slate-900 border border-slate-700 p-1 flex flex-col justify-around">
            <div className="h-1.5 bg-slate-800 rounded px-1 flex items-center"><div className="w-2 h-0.5 bg-slate-500 rounded" /></div>
            <div className="h-1.5 bg-slate-800 rounded px-1 flex items-center"><div className="w-2 h-0.5 bg-slate-500 rounded" /></div>
            <div className="h-1.5 bg-slate-800 rounded px-1 flex items-center"><div className="w-2 h-0.5 bg-slate-500 rounded" /></div>
          </div>
          <span className="text-[8px] font-mono text-slate-500">4 Drawers</span>
        </div>

        <motion.div 
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-emerald-400 text-xs font-mono"
        >
          ➔
        </motion.div>

        {/* Modern <script setup> Workbench */}
        <div className="flex flex-col items-center gap-1">
          <motion.div 
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-20 h-14 rounded-xl bg-gradient-to-tr from-emerald-950 to-slate-900 border-2 border-emerald-400/60 p-1.5 shadow-lg shadow-emerald-500/20 flex flex-col justify-between"
          >
            <div className="text-[9px] font-mono font-bold text-emerald-300 flex items-center gap-1">
              <FileCode2 className="w-3 h-3 text-emerald-400" /> &lt;script setup&gt;
            </div>
            <div className="flex gap-1">
              <span className="text-[7px] font-mono px-1 py-0.5 bg-emerald-500/30 text-emerald-200 rounded">ref</span>
              <span className="text-[7px] font-mono px-1 py-0.5 bg-teal-500/30 text-teal-200 rounded">fn()</span>
              <span className="text-[7px] font-mono px-1 py-0.5 bg-cyan-500/30 text-cyan-200 rounded">computed</span>
            </div>
          </motion.div>
          <span className="text-[8px] font-mono text-emerald-400 font-bold">Colocated</span>
        </div>
      </div>
    );
  }

  // 1.2 Template Syntax: v-bind, v-on, mustache
  if (id.includes('template-syntax') || id.includes('mustache')) {
    return (
      <div className="flex items-center gap-3 w-full justify-center">
        <div className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-cyan-400 font-mono text-xs font-bold">
          &#123;&#123; state &#125;&#125;
        </div>
        <motion.div 
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="text-emerald-400"
        >
          <Zap className="w-4 h-4 animate-pulse" />
        </motion.div>
        <div className="px-3 py-2 rounded-xl bg-emerald-950/80 border border-emerald-400 text-emerald-300 font-mono text-xs font-bold shadow-md shadow-emerald-500/20">
          &lt;DOM /&gt;
        </div>
      </div>
    );
  }

  // 1.3 Two-Way Binding & defineModel()
  if (id.includes('model') || id.includes('two-way') || id.includes('binding')) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-4">
          <div className="px-2.5 py-1.5 rounded-lg bg-emerald-950 border border-emerald-500/50 text-[10px] font-mono font-bold text-emerald-300">
            Parent: v-model
          </div>
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300"
          >
            <ArrowRightLeft className="w-3.5 h-3.5" />
          </motion.div>
          <div className="px-2.5 py-1.5 rounded-lg bg-teal-950 border border-teal-500/50 text-[10px] font-mono font-bold text-teal-300">
            Child: defineModel()
          </div>
        </div>
        <span className="text-[9px] font-mono text-emerald-400/90 font-semibold">Bidirectional Sync Loop</span>
      </div>
    );
  }

  // 1.4 Conditional & List Rendering (v-if / v-for)
  if (id.includes('conditional') || id.includes('list') || id.includes('v-for')) {
    return (
      <div className="flex items-center gap-3">
        <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-amber-500/40 text-[10px] font-mono text-amber-300 flex items-center gap-1">
          <Split className="w-3 h-3 text-amber-400" /> v-if="ok"
        </div>
        <span className="text-slate-600 font-mono">|</span>
        <div className="flex flex-col gap-1">
          <div className="px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-[8px] font-mono text-emerald-300">:key="item.id"</div>
          <div className="px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/40 text-[8px] font-mono text-emerald-300">:key="item.id"</div>
        </div>
      </div>
    );
  }

  // 1.5 Component Composition: defineProps, defineEmits
  if (id.includes('composition') || id.includes('defineprops') || id.includes('defineemits')) {
    return (
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-slate-900 border border-emerald-500/30 text-center">
          <span className="text-[9px] font-mono text-emerald-400 block font-bold">defineProps()</span>
          <span className="text-[7px] text-slate-400">Downward Flow ⬇</span>
        </div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-cyan-400"
        >
          ⇄
        </motion.div>
        <div className="p-2 rounded-xl bg-slate-900 border border-cyan-500/30 text-center">
          <span className="text-[9px] font-mono text-cyan-400 block font-bold">defineEmits()</span>
          <span className="text-[7px] text-slate-400">Upward Signal ⬆</span>
        </div>
      </div>
    );
  }

  // 2.1 ref() vs reactive() & ES6 Proxy Trap
  if (id.includes('ref-vs-reactive') || id.includes('proxy-trap')) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-400/60 flex items-center justify-center font-mono text-[11px] font-bold text-cyan-300 shadow-md shadow-cyan-500/20">
            .value
          </div>
          <span className="text-[8px] font-mono text-cyan-400 mt-1">ref() Pedestal</span>
        </div>
        <span className="text-slate-600 font-mono text-xs">vs</span>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-xl bg-emerald-950/60 border border-emerald-400/60 flex items-center justify-center font-mono text-[11px] font-bold text-emerald-300 relative shadow-md shadow-emerald-500/20">
            Proxy
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute inset-0 border border-emerald-400 rounded-xl"
            />
          </div>
          <span className="text-[8px] font-mono text-emerald-400 mt-1">reactive() Lasers</span>
        </div>
      </div>
    );
  }

  // 2.2 computed(): Memoized Getters
  if (id.includes('computed') || id.includes('memoized')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center">
          <span className="text-[8px] font-mono text-slate-400 block">Dep Change</span>
          <span className="text-[10px] font-mono text-amber-400 font-bold">dirty = true</span>
        </div>
        <span className="text-emerald-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-400 text-center shadow-lg shadow-emerald-500/20">
          <span className="text-[8px] font-mono text-emerald-300 block">Cached Memory</span>
          <span className="text-[10px] font-mono text-emerald-200 font-bold">O(1) Return</span>
        </div>
      </div>
    );
  }

  // 2.3 watch() vs watchEffect()
  if (id.includes('watch')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-center">
          <Eye className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-0.5" />
          <span className="text-[9px] font-mono text-cyan-300 font-bold block">watch()</span>
          <span className="text-[7px] text-slate-400">Explicit Target</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-900 border border-emerald-500/40 text-center">
          <Radio className="w-3.5 h-3.5 text-emerald-400 mx-auto mb-0.5 animate-pulse" />
          <span className="text-[9px] font-mono text-emerald-300 font-bold block">watchEffect()</span>
          <span className="text-[7px] text-slate-400">Ambient Sensor</span>
        </div>
      </div>
    );
  }

  // 2.4 shallowRef, triggerRef, toRaw
  if (id.includes('shallow') || id.includes('trigger') || id.includes('raw')) {
    return (
      <div className="flex items-center gap-3">
        <div className="px-3 py-2 rounded-xl bg-gradient-to-r from-slate-900 to-emerald-950 border border-emerald-400/50 flex flex-col items-center">
          <span className="text-[10px] font-mono text-emerald-300 font-bold">shallowRef()</span>
          <span className="text-[8px] text-slate-400">Root-Only Reactivity</span>
        </div>
        <div className="px-2 py-1.5 rounded-lg bg-rose-950/80 border border-rose-500/50 text-rose-300 text-[9px] font-mono font-bold flex items-center gap-1">
          <Flame className="w-3 h-3 text-rose-400" /> triggerRef()
        </div>
      </div>
    );
  }

  // 2.5 Reactivity Internals: track() & trigger()
  if (id.includes('track') || id.includes('internals') || id.includes('dependency')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          targetMap
        </div>
        <span className="text-emerald-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-emerald-950 border border-emerald-500/50 text-[8px] font-mono text-emerald-300">
          depsMap
        </div>
        <span className="text-emerald-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-cyan-950 border border-cyan-500/50 text-[8px] font-mono text-cyan-300 font-bold">
          Dep Set
        </div>
      </div>
    );
  }

  // 3.1 Slots & Scoped Slots
  if (id.includes('slot')) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-16 h-12 rounded-xl border-2 border-dashed border-emerald-400/60 flex items-center justify-center bg-emerald-950/30">
          <span className="text-[9px] font-mono text-emerald-300 font-bold">&lt;slot /&gt;</span>
        </div>
        <span className="text-xs text-emerald-400">⇦</span>
        <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[9px] font-mono text-slate-300">
          #header="props"
        </div>
      </div>
    );
  }

  // 3.2 Provide / Inject
  if (id.includes('provide') || id.includes('inject')) {
    return (
      <div className="flex flex-col items-center gap-1.5">
        <div className="px-2.5 py-1 rounded-md bg-purple-950 border border-purple-500/50 text-[9px] font-mono text-purple-300">
          provide('key', state)
        </div>
        <div className="h-4 w-0.5 bg-gradient-to-b from-purple-400 to-emerald-400" />
        <div className="px-2.5 py-1 rounded-md bg-emerald-950 border border-emerald-500/50 text-[9px] font-mono text-emerald-300">
          inject('key')
        </div>
      </div>
    );
  }

  // 3.3 Teleport
  if (id.includes('teleport')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-400">
          Deep Nested
        </div>
        <motion.div 
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-cyan-400 font-mono text-xs"
        >
          ⚡══➔
        </motion.div>
        <div className="p-1.5 rounded bg-cyan-950 border border-cyan-400 text-[8px] font-mono text-cyan-300 font-bold shadow-md shadow-cyan-500/20">
          #modal-root
        </div>
      </div>
    );
  }

  // 3.4 KeepAlive
  if (id.includes('keepalive') || id.includes('keep-alive')) {
    return (
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-blue-950/80 border border-blue-400/60 text-center">
          <span className="text-[10px] font-mono text-blue-300 font-bold block">&lt;KeepAlive&gt;</span>
          <span className="text-[8px] text-blue-200">State Preserved</span>
        </div>
        <div className="text-[8px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-1 rounded border border-emerald-500/30">
          onActivated()
        </div>
      </div>
    );
  }

  // 3.5 Template Refs & defineExpose()
  if (id.includes('template-ref') || id.includes('expose')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          useTemplateRef()
        </div>
        <span className="text-emerald-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-emerald-950 border border-emerald-400 text-[9px] font-mono text-emerald-300 font-bold flex items-center gap-1 shadow-md shadow-emerald-500/20">
          <Lock className="w-3 h-3 text-emerald-400" /> defineExpose()
        </div>
      </div>
    );
  }

  // 3.6 Transitions & Animation FLIP
  if (id.includes('transition') || id.includes('flip') || id.includes('animation')) {
    return (
      <div className="flex items-center gap-2">
        <motion.div 
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-500 text-slate-950 font-bold text-[9px] font-mono shadow-lg shadow-emerald-500/30"
        >
          &lt;Transition&gt;
        </motion.div>
        <span className="text-[9px] font-mono text-emerald-400">FLIP Curves</span>
      </div>
    );
  }

  // 5. Pinia State Management
  if (id.includes('pinia') || id.includes('store')) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-300 text-lg shadow-lg shadow-amber-500/20">
          🍍
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-mono text-white font-bold">defineStore()</span>
          <span className="text-[8px] font-mono text-emerald-400">State • Getters • Actions</span>
        </div>
      </div>
    );
  }

  // 6. Vue Router
  if (id.includes('router') || id.includes('route') || id.includes('navigation')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2.5 py-1 rounded-lg bg-slate-900 border border-emerald-500/40 text-[9px] font-mono text-emerald-300">
          /users/:id
        </div>
        <motion.div 
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-emerald-400 font-mono text-xs"
        >
          ➔
        </motion.div>
        <div className="px-2.5 py-1 rounded-lg bg-emerald-950 border border-emerald-400 text-[9px] font-mono text-white font-bold shadow-md shadow-emerald-500/20">
          &lt;RouterView /&gt;
        </div>
      </div>
    );
  }

  // 7. Vapor Mode & Performance
  if (id.includes('vapor') || id.includes('memo') || id.includes('performance')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-center">
          <span className="text-[8px] font-mono text-cyan-300 block">v-memo</span>
          <span className="text-[7px] text-slate-400">Subtree Cache</span>
        </div>
        <span className="text-slate-600 font-mono text-xs">⚡</span>
        <div className="p-2 rounded-xl bg-gradient-to-tr from-emerald-950 to-teal-900 border border-emerald-400 text-center shadow-lg shadow-emerald-500/20">
          <span className="text-[9px] font-mono text-emerald-200 font-bold block">Vapor Mode</span>
          <span className="text-[7px] text-emerald-300">No V-DOM Speed</span>
        </div>
      </div>
    );
  }

  // Universal Vue Engine Fallback
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300">
        <Cpu className="w-5 h-5 animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono font-bold text-white">Vue 3.5 Engine</span>
        <span className="text-[8px] font-mono text-emerald-400">Reactive Architecture</span>
      </div>
    </div>
  );
}

function getTopicCategory(topicId: string): string {
  if (topicId.startsWith('ch01') || topicId.includes('options') || topicId.includes('syntax') || topicId.includes('model')) {
    return 'CH 01 • SYNTAX & COMPOSITION';
  }
  if (topicId.startsWith('ch02') || topicId.includes('ref') || topicId.includes('reactive') || topicId.includes('proxy') || topicId.includes('track')) {
    return 'CH 02 • REACTIVITY CORE';
  }
  if (topicId.startsWith('ch03') || topicId.includes('slot') || topicId.includes('teleport') || topicId.includes('transition') || topicId.includes('expose')) {
    return 'CH 03 • ADVANCED COMPONENTS';
  }
  if (topicId.startsWith('ch04') || topicId.includes('composable') || topicId.includes('directive')) {
    return 'CH 04 • COMPOSABLES';
  }
  if (topicId.startsWith('ch05') || topicId.includes('pinia') || topicId.includes('store')) {
    return 'CH 05 • STATE VAULT';
  }
  if (topicId.startsWith('ch06') || topicId.includes('router') || topicId.includes('guard')) {
    return 'CH 06 • VUE ROUTER';
  }
  return 'CH 07 • ENTERPRISE & VAPOR';
}

function getTopicCleanTitle(topicId: string, fullTitle: string): string {
  // Strip emojis and suffixes for a clean badge
  return fullTitle.replace(/[🎨⚡🧬🍍🛡️🚀💡]/g, '').split(' In Plain English')[0].trim();
}

function getTopicArchitectureTag(topicId: string): string {
  if (topicId.includes('script-setup')) return 'SFC SCOPE';
  if (topicId.includes('model')) return '2-WAY BIND';
  if (topicId.includes('proxy') || topicId.includes('ref')) return 'ES6 PROXY';
  if (topicId.includes('computed')) return 'MEMOIZED';
  if (topicId.includes('pinia')) return 'PINIA STORE';
  if (topicId.includes('router')) return 'TYPED ROUTE';
  if (topicId.includes('vapor')) return 'VAPOR SPEED';
  if (topicId.includes('teleport')) return 'PORTAL';
  if (topicId.includes('transition')) return 'FLIP MOTION';
  return 'PRODUCTION';
}

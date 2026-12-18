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
  Atom,
  Server,
  Gauge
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
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-cyan-500/40 shadow-2xl bg-slate-950 group ${className}`}>
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-cyan-500/40 shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-cyan-400" /> Rea Illustrated
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            React 19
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
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/50 border-2 border-cyan-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber Atomic Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#06b6d4 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Ambient Top Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* 1. Header Bar: Topic Category & Live Pulse */}
      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>{getReactTopicCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '⚛️'}
        </span>
      </div>

      {/* 2. Center: Dedicated Animated Topic Concept Visualizer */}
      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderReactTopicSchematic(topicId)}
      </div>

      {/* 3. Footer Bar: Topic Label & Mascot Signature */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-cyan-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          {/* Mini Rea Avatar */}
          <div className="w-5 h-5 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0">
            <Atom className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[170px]">
            {getTopicCleanTitle(topicId, story.title)}
          </span>
        </div>

        <span className="text-[9px] font-mono text-cyan-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
          {getReactArchitectureTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

// ==========================================
// TOPIC SCHEMATIC RENDERER
// Dedicated visual illustration for all 30 React 19 topics!
// ==========================================
function renderReactTopicSchematic(id: string) {
  // 1.1 Thinking in React 19: Imperative vs Declarative
  if (id.includes('thinking-in-react') || id.includes('declarative')) {
    return (
      <div className="flex items-center gap-4">
        <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-center">
          <span className="text-[8px] font-mono text-slate-500 block">State</span>
          <span className="text-[10px] font-mono text-cyan-300 font-bold">f(State)</span>
        </div>
        <motion.div 
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-cyan-400 text-xs font-mono"
        >
          ➔
        </motion.div>
        <div className="px-3 py-2 rounded-xl bg-cyan-950 border border-cyan-400 text-center shadow-lg shadow-cyan-500/20">
          <span className="text-[8px] font-mono text-cyan-300 block">Declarative UI</span>
          <span className="text-[10px] font-mono text-white font-bold">&lt;DOM Mirror /&gt;</span>
        </div>
      </div>
    );
  }

  // 1.2 JSX & Virtual DOM
  if (id.includes('jsx') || id.includes('virtual-dom') || id.includes('transpilation')) {
    return (
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-cyan-400">
          &lt;Button /&gt;
        </div>
        <span className="text-cyan-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-[8px] font-mono text-slate-300">
          createElement()
        </div>
        <span className="text-cyan-400 text-xs">➔</span>
        <div className="px-2 py-1 rounded bg-cyan-950 border border-cyan-400 text-[8px] font-mono text-cyan-300 font-bold shadow-sm shadow-cyan-500/20">
          Fiber Node
        </div>
      </div>
    );
  }

  // 1.3 Props, State & Immutability
  if (id.includes('immutability') || id.includes('props-state')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-rose-950/60 border border-rose-500/40 text-center">
          <span className="text-[8px] font-mono text-rose-400 block line-through">state.count++</span>
          <span className="text-[7px] text-rose-300">Direct Mutation</span>
        </div>
        <span className="text-cyan-400 font-mono text-xs">VS</span>
        <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-400 text-center shadow-lg shadow-cyan-500/20">
          <span className="text-[9px] font-mono text-cyan-300 font-bold block">&#123; ...prev &#125;</span>
          <span className="text-[7px] text-cyan-200">New Snapshot</span>
        </div>
      </div>
    );
  }

  // 1.4 Event Handling & Synthetic Events
  if (id.includes('event-handling') || id.includes('synthetic')) {
    return (
      <div className="flex items-center gap-3">
        <div className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[9px] font-mono text-slate-300">
          DOM Event
        </div>
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-cyan-400"
        >
          ⚡
        </motion.div>
        <div className="px-2.5 py-1.5 rounded-lg bg-cyan-950 border border-cyan-400 text-[9px] font-mono text-cyan-300 font-bold shadow-md shadow-cyan-500/20">
          Synthetic Event Bus
        </div>
      </div>
    );
  }

  // 2.1 useState vs useReducer
  if (id.includes('usereducer') || id.includes('usestate')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-center">
          <span className="text-[9px] font-mono text-cyan-300 font-bold block">useState()</span>
          <span className="text-[7px] text-slate-400">Atomic Value</span>
        </div>
        <span className="text-slate-600 font-mono">|</span>
        <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-400 text-center shadow-lg shadow-cyan-500/20">
          <span className="text-[9px] font-mono text-cyan-200 font-bold block">useReducer()</span>
          <span className="text-[7px] text-cyan-300">State Machine</span>
        </div>
      </div>
    );
  }

  // 2.4 React 19 Compiler vs useMemo
  if (id.includes('compiler') || id.includes('usememo') || id.includes('usecallback')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center opacity-60">
          <span className="text-[8px] font-mono text-slate-400 block line-through">useMemo([deps])</span>
          <span className="text-[7px] text-slate-500">Manual Arrays</span>
        </div>
        <span className="text-cyan-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-950 to-blue-900 border border-cyan-400 text-center shadow-lg shadow-cyan-500/20">
          <span className="text-[9px] font-mono text-cyan-200 font-bold block">React Compiler</span>
          <span className="text-[7px] text-cyan-300">Auto-Memoized</span>
        </div>
      </div>
    );
  }

  // 3.4 useOptimistic
  if (id.includes('optimistic')) {
    return (
      <div className="flex flex-col items-center gap-1.5">
        <div className="flex items-center gap-3">
          <div className="px-2 py-1 rounded bg-cyan-950 border border-cyan-400 text-[9px] font-mono text-cyan-300 font-bold">
            useOptimistic()
          </div>
          <span className="text-cyan-400 text-xs animate-pulse">0ms UI Commit</span>
        </div>
        <span className="text-[8px] font-mono text-slate-400">Rolls back if server fails</span>
      </div>
    );
  }

  // 4.1 useActionState Forms
  if (id.includes('actionstate') || id.includes('action')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-slate-900 border border-cyan-500/40 text-center">
          <span className="text-[8px] font-mono text-cyan-300 block">action(formData)</span>
          <span className="text-[7px] text-slate-400">Server Action</span>
        </div>
        <span className="text-cyan-400 text-xs">➔</span>
        <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-400 text-center shadow-lg shadow-cyan-500/20">
          <span className="text-[9px] font-mono text-cyan-200 font-bold block">isPending: true</span>
          <span className="text-[7px] text-cyan-300">Auto State Lock</span>
        </div>
      </div>
    );
  }

  // 5.1 Fiber Priority Lanes
  if (id.includes('fiber') || id.includes('priority') || id.includes('lane')) {
    return (
      <div className="flex flex-col gap-1 w-full max-w-[200px]">
        <div className="flex items-center justify-between px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/40 text-[7px] font-mono text-rose-300">
          <span>Sync / Input Lane</span>
          <span className="font-bold">Priority 1</span>
        </div>
        <div className="flex items-center justify-between px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-[7px] font-mono text-cyan-300">
          <span>Transition Lane</span>
          <span className="font-bold">Priority 2</span>
        </div>
        <div className="flex items-center justify-between px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[7px] font-mono text-slate-400">
          <span>Idle Lane</span>
          <span>Priority 3</span>
        </div>
      </div>
    );
  }

  // 7.1 RSC Server vs Client Boundary
  if (id.includes('rsc') || id.includes('server-component') || id.includes('boundary')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-indigo-950/80 border border-indigo-400/60 text-center">
          <Server className="w-3.5 h-3.5 text-indigo-400 mx-auto mb-0.5" />
          <span className="text-[8px] font-mono text-indigo-300 font-bold block">Server Component</span>
          <span className="text-[7px] text-indigo-200">0kB Bundle</span>
        </div>
        <span className="text-slate-600 font-mono">⚡</span>
        <div className="p-2 rounded-xl bg-cyan-950/80 border border-cyan-400/60 text-center">
          <Cpu className="w-3.5 h-3.5 text-cyan-400 mx-auto mb-0.5" />
          <span className="text-[8px] font-mono text-cyan-300 font-bold block">'use client'</span>
          <span className="text-[7px] text-cyan-200">Interactive Island</span>
        </div>
      </div>
    );
  }

  // Universal React 19 Core Fallback
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300">
        <Atom className="w-5 h-5 animate-pulse" />
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-mono font-bold text-white">React 19 Engine</span>
        <span className="text-[8px] font-mono text-cyan-400">Concurrent Architecture</span>
      </div>
    </div>
  );
}

function getReactTopicCategory(topicId: string): string {
  if (topicId.startsWith('ch01') || topicId.includes('thinking') || topicId.includes('jsx') || topicId.includes('props')) {
    return 'CH 01 • FOUNDATIONS';
  }
  if (topicId.startsWith('ch02') || topicId.includes('hook') || topicId.includes('state') || topicId.includes('compiler')) {
    return 'CH 02 • HOOKS & COMPILER';
  }
  if (topicId.startsWith('ch03') || topicId.includes('context') || topicId.includes('zustand') || topicId.includes('optimistic')) {
    return 'CH 03 • STATE ARCHITECTURE';
  }
  if (topicId.startsWith('ch04') || topicId.includes('action') || topicId.includes('form')) {
    return 'CH 04 • ACTIONS & FORMS';
  }
  if (topicId.startsWith('ch05') || topicId.includes('fiber') || topicId.includes('transition') || topicId.includes('virtual')) {
    return 'CH 05 • FIBER CONCURRENCY';
  }
  if (topicId.startsWith('ch06') || topicId.includes('router') || topicId.includes('loader')) {
    return 'CH 06 • ROUTING ARCHITECTURE';
  }
  return 'CH 07 • RSC & ENTERPRISE';
}

function getTopicCleanTitle(topicId: string, fullTitle: string): string {
  return fullTitle.replace(/[⚛️⚡🧬🍍🛡️🚀💡]/g, '').split(' In Plain English')[0].trim();
}

function getReactArchitectureTag(topicId: string): string {
  if (topicId.includes('action')) return 'ACTION STATE';
  if (topicId.includes('optimistic')) return 'OPTIMISTIC UI';
  if (topicId.includes('compiler')) return 'REACT COMPILER';
  if (topicId.includes('fiber')) return 'PRIORITY LANES';
  if (topicId.includes('rsc')) return 'RSC BOUNDARY';
  if (topicId.includes('zustand')) return 'ZUSTAND STORE';
  if (topicId.includes('router')) return 'CLIENT ROUTE';
  return 'REACT 19';
}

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
  Terminal,
  Shield,
  Code2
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
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-blue-500/40 shadow-2xl bg-slate-950 group ${className}`}>
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-300 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-blue-500/40 shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-blue-400" /> Typer Illustrated
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            TS 5.8+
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
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950/50 border-2 border-blue-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber TypeScript Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Ambient Top Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* 1. Header Bar: Topic Category & Live Pulse */}
      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-blue-300">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
          <span>{getTsTopicCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '🛡️'}
        </span>
      </div>

      {/* 2. Center: Dedicated Animated Topic Concept Visualizer */}
      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderTsTopicSchematic(topicId)}
      </div>

      {/* 3. Footer Bar: Topic Label & Signature */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-blue-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-5 h-5 rounded-lg bg-blue-600/30 border border-blue-400/40 flex items-center justify-center shrink-0">
            <span className="text-xs">🛡️</span>
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[170px]">
            {story.title}
          </span>
        </div>

        <span className="text-[9px] font-mono text-blue-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-blue-950/60 border border-blue-500/30">
          {getTsArchitectureTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

function renderTsTopicSchematic(id: string) {
  if (id.includes('static-vs-dynamic') || id.includes('compiler') || id.includes('tsc')) {
    return (
      <div className="flex items-center gap-2 w-full justify-center">
        <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-center">
          <span className="text-[7px] font-mono text-slate-400 block">Source</span>
          <span className="text-[9px] font-mono text-blue-300 font-bold">.ts Code</span>
        </div>
        <motion.div 
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="text-blue-400 text-xs font-mono"
        >
          ➔
        </motion.div>
        <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-950 to-indigo-900 border border-blue-400 text-center shadow-lg shadow-blue-500/20">
          <span className="text-[8px] font-mono text-blue-300 block">Type Check</span>
          <span className="text-[10px] font-mono text-white font-bold">0 TypeErrors</span>
        </div>
      </div>
    );
  }

  if (id.includes('unknown') || id.includes('never') || id.includes('any')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-sky-950/60 border border-sky-500/40 text-center">
          <span className="text-[8px] font-mono text-sky-300 block">Top Type</span>
          <span className="text-[10px] font-mono font-bold text-white">unknown</span>
        </div>
        <span className="text-blue-400 font-mono text-xs">▼</span>
        <div className="p-2 rounded-xl bg-indigo-950/60 border border-indigo-500/40 text-center">
          <span className="text-[8px] font-mono text-indigo-300 block">Bottom Type</span>
          <span className="text-[10px] font-mono font-bold text-white">never</span>
        </div>
      </div>
    );
  }

  if (id.includes('union') || id.includes('exhaustiveness')) {
    return (
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-lg bg-slate-900 border border-blue-500/30 text-center">
          <span className="text-[8px] font-mono text-blue-400">'idle' | 'loading'</span>
        </div>
        <span className="text-slate-500 font-mono text-xs">+</span>
        <div className="p-1.5 rounded-lg bg-slate-900 border border-indigo-500/30 text-center">
          <span className="text-[8px] font-mono text-indigo-400">'success' | 'error'</span>
        </div>
        <span className="text-emerald-400 font-mono text-xs">➔ Exhaustive</span>
      </div>
    );
  }

  if (id.includes('generic') || id.includes('keyof')) {
    return (
      <div className="flex items-center gap-2">
        <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-center font-mono">
          <span className="text-[8px] text-slate-400 block">Param</span>
          <span className="text-xs text-blue-400">&lt;T, K extends keyof T&gt;</span>
        </div>
        <span className="text-emerald-400 font-mono text-xs">➔ T[K]</span>
      </div>
    );
  }

  if (id.includes('infer') || id.includes('conditional')) {
    return (
      <div className="flex items-center gap-2 font-mono">
        <div className="p-1.5 rounded-lg bg-slate-900 border border-blue-500/30 text-center">
          <span className="text-[8px] text-blue-300">T extends Promise&lt;infer U&gt;</span>
        </div>
        <span className="text-sky-400 text-xs">?</span>
        <div className="p-1.5 rounded-lg bg-slate-900 border border-emerald-500/40 text-center">
          <span className="text-[8px] text-emerald-300 font-bold">U : T</span>
        </div>
      </div>
    );
  }

  if (id.includes('zod') || id.includes('schema')) {
    return (
      <div className="flex items-center gap-2 font-mono">
        <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-center">
          <span className="text-[7px] text-slate-400 block">Raw Data</span>
          <span className="text-[9px] text-amber-300">unknown</span>
        </div>
        <span className="text-blue-400 text-xs">➔</span>
        <div className="p-1.5 rounded-lg bg-blue-950/60 border border-blue-400 text-center">
          <span className="text-[7px] text-blue-300 block">Zod Validate</span>
          <span className="text-[9px] text-white font-bold">.parse()</span>
        </div>
        <span className="text-emerald-400 text-xs">➔</span>
        <div className="p-1.5 rounded-lg bg-emerald-950/60 border border-emerald-400 text-center">
          <span className="text-[7px] text-emerald-300 block">Static Type</span>
          <span className="text-[9px] text-emerald-200 font-bold">z.infer&lt;T&gt;</span>
        </div>
      </div>
    );
  }

  // Default schematic fallback
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
        <Code2 className="w-6 h-6 animate-pulse" />
      </div>
      <div className="space-y-1">
        <div className="text-xs font-mono font-bold text-white">Strict Static Typing</div>
        <div className="text-[10px] text-slate-400">100% Zero Runtime Overhead</div>
      </div>
    </div>
  );
}

function getTsTopicCategory(id: string): string {
  if (id.includes('static') || id.includes('primitive') || id.includes('any-unknown') || id.includes('structural')) return 'Foundations';
  if (id.includes('interface') || id.includes('modifier') || id.includes('record') || id.includes('intersection')) return 'Object Architecture';
  if (id.includes('discriminated') || id.includes('guard') || id.includes('predicate') || id.includes('exhaustiveness')) return 'Control Flow & Unions';
  if (id.includes('generic') || id.includes('keyof') || id.includes('utility')) return 'Generics & Utilities';
  if (id.includes('conditional') || id.includes('infer') || id.includes('mapped') || id.includes('template')) return 'Type-Level Programming';
  if (id.includes('satisfies') || id.includes('const') || id.includes('tsconfig') || id.includes('verbatim')) return 'TS 5.8+ Modern Standards';
  return 'Enterprise Architecture';
}

function getTsArchitectureTag(id: string): string {
  if (id.includes('infer') || id.includes('conditional')) return 'Pattern Matching';
  if (id.includes('satisfies')) return 'Type Assertion Free';
  if (id.includes('discriminat')) return 'Exhaustive Union';
  if (id.includes('predicate') || id.includes('guard')) return 'Control-Flow Narrow';
  if (id.includes('generic')) return 'Polymorphic Contract';
  if (id.includes('tsconfig')) return 'Compiler Target';
  if (id.includes('branded')) return 'Nominal Safety';
  return 'TS 5.8 Spec';
}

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
  Server,
  Terminal,
  Binary,
  Gauge,
  Box,
  TestTube2
} from 'lucide-react';
import { VisualStory } from '../types';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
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
            <Sparkles className="w-2.5 h-2.5 text-emerald-400" /> Node.js Engine Schematic
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            V8 &amp; Libuv
          </span>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/50 border-2 border-emerald-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber Matrix Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Ambient Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>{getNodeCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '⚡'}
        </span>
      </div>

      {/* Center: Dedicated Animated Topic Concept Visualizer */}
      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderNodeTopicSchematic(topicId)}
      </div>

      {/* Footer Bar */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-emerald-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-5 h-5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
            <Server className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[170px]">
            {story.title.split(' ')[0]} {story.title.split(' ')[1] || 'Engine'}
          </span>
        </div>

        <span className="text-[9px] font-mono text-emerald-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30">
          {getNodeArchitectureTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

function getNodeCategory(id: string): string {
  if (id.includes('env') || id.includes('npm') || id.includes('typescript')) return 'Runtime Bootstrap';
  if (id.includes('event-loop') || id.includes('libuv') || id.includes('architecture')) return 'Libuv Runtime';
  if (id.includes('fs') || id.includes('path') || id.includes('buffer') || id.includes('binary')) return 'File System & Slab';
  if (id.includes('stream') || id.includes('pipe') || id.includes('backpressure')) return 'Streaming I/O';
  if (id.includes('eventemitter') || id.includes('error') || id.includes('fetch') || id.includes('async')) return 'Async Patterns';
  if (id.includes('http') || id.includes('framework') || id.includes('websocket') || id.includes('test')) return 'HTTP & Testing';
  if (id.includes('child') || id.includes('worker') || id.includes('cluster')) return 'Multithreading & IPC';
  if (id.includes('permission') || id.includes('security') || id.includes('queue') || id.includes('shutdown')) return 'Hardening & Queues';
  if (id.includes('logging') || id.includes('profiling') || id.includes('flamegraph') || id.includes('heap')) return 'V8 Observability';
  return 'Node.js Core';
}

function getNodeArchitectureTag(id: string): string {
  if (id.includes('env')) return 'Native --env-file';
  if (id.includes('npm')) return 'Lockfile Integrity';
  if (id.includes('typescript')) return '--strip-types';
  if (id.includes('event-loop')) return '6-Phase Poller';
  if (id.includes('buffer')) return 'Raw 8KB Slab';
  if (id.includes('stream')) return 'Backpressure Hydros';
  if (id.includes('async')) return 'AsyncLocalStorage';
  if (id.includes('permission')) return '--permission Jail';
  if (id.includes('queue')) return 'BullMQ + Redis';
  if (id.includes('websocket')) return 'Full-Duplex ws';
  if (id.includes('test')) return 'node:test Runner';
  if (id.includes('child')) return 'child_process IPC';
  if (id.includes('worker')) return 'Parallel V8 Isolate';
  if (id.includes('cluster')) return 'Multi-Core SO_REUSEPORT';
  if (id.includes('heap')) return '.heapsnapshot Scan';
  if (id.includes('flamegraph')) return 'V8 CPU Sampler';
  if (id.includes('fastify') || id.includes('framework')) return 'Zod Schema Gateway';
  return 'Production V8';
}

function renderNodeTopicSchematic(id: string) {
  // 1. Native TypeScript & Bootstrap
  if (id.includes('typescript') || id.includes('env') || id.includes('npm')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-blue-950/70 border border-blue-400/50 flex flex-col items-center">
          <FileCode2 className="w-5 h-5 text-blue-400 mb-1" />
          <span className="text-[8px] font-mono text-blue-300 font-bold">.ts Input</span>
        </div>
        <div className="flex flex-col items-center">
          <Zap className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="text-[7px] font-mono text-emerald-400">strip-types</span>
        </div>
        <div className="p-2.5 rounded-xl bg-emerald-950/70 border border-emerald-400/50 flex flex-col items-center">
          <Cpu className="w-5 h-5 text-emerald-400 mb-1" />
          <span className="text-[8px] font-mono text-emerald-300 font-bold">V8 Bytecode</span>
        </div>
      </div>
    );
  }

  // 2. Event Loop & Libuv: 6-Phase Radar Clock
  if (id.includes('event-loop') || id.includes('libuv') || id.includes('architecture')) {
    return (
      <div className="relative w-28 h-24 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border-2 border-emerald-500/40 flex items-center justify-center relative animate-[spin_10s_linear_infinite]">
          <span className="absolute -top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" title="Timers" />
          <span className="absolute top-3 -right-1 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" title="Pending I/O" />
          <span className="absolute bottom-3 -right-1 w-2 h-2 rounded-full bg-slate-500" title="Idle/Prepare" />
          <span className="absolute -bottom-1 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" title="Poll Phase" />
          <span className="absolute bottom-3 -left-1 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" title="Check (setImmediate)" />
          <span className="absolute top-3 -left-1 w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_8px_#f43f5e]" title="Close" />
        </div>
        <div className="absolute w-10 h-0.5 bg-gradient-to-r from-transparent to-emerald-400 origin-left animate-[spin_2.5s_linear_infinite]" />
        <div className="absolute w-6 h-6 rounded-full bg-emerald-500/30 border border-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <Activity className="w-3.5 h-3.5 text-emerald-300 animate-pulse" />
        </div>
      </div>
    );
  }

  // 3. Streams & Backpressure: Hydro Pipe Valve
  if (id.includes('stream') || id.includes('pipe') || id.includes('backpressure')) {
    return (
      <div className="relative w-44 h-16 flex items-center justify-between px-2 bg-slate-900/80 rounded-xl border border-emerald-500/30">
        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
            <span className="text-[10px] font-mono font-bold text-cyan-300">IN</span>
          </div>
          <span className="text-[8px] font-mono text-slate-400 mt-1">Reader</span>
        </div>

        <div className="flex-1 mx-2 relative h-5 bg-slate-950 rounded-full border border-slate-800 flex items-center px-1 overflow-hidden">
          <motion.div
            animate={{ x: [0, 85, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]"
          />
          <div className="absolute right-4 top-0.5 text-[8px] font-mono text-emerald-400/80 font-bold">
            64KB
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400 flex items-center justify-center">
            <span className="text-[10px] font-mono font-bold text-emerald-300">OUT</span>
          </div>
          <span className="text-[8px] font-mono text-slate-400 mt-1">Drain</span>
        </div>
      </div>
    );
  }

  // 4. Permission Model Sandboxing
  if (id.includes('permission')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/50 flex flex-col items-center shadow-lg">
          <ShieldCheck className="w-6 h-6 text-emerald-400 animate-pulse" />
          <span className="text-[8px] font-mono text-emerald-300 font-bold mt-1">--permission</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">✓ --allow-fs-read=/app</div>
          <div className="text-rose-400">✗ --allow-child-process (DENIED)</div>
          <div className="text-emerald-400">✓ --allow-net=stripe.com</div>
        </div>
      </div>
    );
  }

  // 5. WebSockets & SSE Realtime
  if (id.includes('websocket') || id.includes('sse')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/40 flex flex-col items-center">
          <Radio className="w-5 h-5 text-cyan-400 animate-pulse mb-1" />
          <span className="text-[8px] font-mono text-cyan-300 font-bold">Full-Duplex</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-cyan-300">HTTP/1.1 101 Switching</div>
          <div className="text-emerald-400">Ping / Pong (30s)</div>
          <div className="text-purple-300">text/event-stream</div>
        </div>
      </div>
    );
  }

  // 6. Native node:test Runner
  if (id.includes('test') || id.includes('assert')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/40 flex flex-col items-center">
          <TestTube2 className="w-5 h-5 text-emerald-400 mb-1" />
          <span className="text-[8px] font-mono text-emerald-300 font-bold">node:test</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400 font-bold">✔ 28 passing (1.2s)</div>
          <div className="text-slate-400">mock.fn() &amp; mock.timers</div>
          <div className="text-cyan-400">100% V8 Coverage</div>
        </div>
      </div>
    );
  }

  // 7. Background Queues (BullMQ + Redis)
  if (id.includes('queue') || id.includes('bullmq') || id.includes('redis')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/40 flex flex-col items-center">
          <Box className="w-5 h-5 text-amber-400 mb-1" />
          <span className="text-[8px] font-mono text-amber-300 font-bold">Redis Queue</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-amber-300 font-bold">HTTP 202 Accepted</div>
          <div className="text-emerald-400">BullMQ Consumer Active</div>
          <div className="text-purple-300">Exponential Backoff</div>
        </div>
      </div>
    );
  }

  // 8. CPU Flamegraph Profiling
  if (id.includes('flamegraph') || id.includes('profiling') || id.includes('lag')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-rose-500/40 flex flex-col items-center">
          <Flame className="w-5 h-5 text-rose-400 animate-pulse mb-1" />
          <span className="text-[8px] font-mono text-rose-300 font-bold">CPU Profiler</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-rose-400 font-bold">node --cpu-prof</div>
          <div className="text-emerald-400">p99 lag: 0.8ms</div>
          <div className="text-slate-400">Call stack sampled 1ms</div>
        </div>
      </div>
    );
  }

  // Default Universal Reactor
  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      <div className="w-16 h-16 rounded-2xl border-2 border-emerald-500/40 rotate-45 flex items-center justify-center animate-pulse">
        <Server className="w-7 h-7 text-emerald-400 -rotate-45" />
      </div>
    </div>
  );
}

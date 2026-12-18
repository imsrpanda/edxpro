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
  Flame,
  Radio,
  FileCode2,
  Workflow,
  CheckCircle2,
  Server,
  Binary,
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
      <div className={`relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-amber-500/40 shadow-2xl bg-slate-950 group ${className}`}>
        <img
          src={story.imageUrl}
          alt={story.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between pointer-events-none">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300 px-2.5 py-0.5 rounded-full bg-slate-950/85 border border-amber-500/40 shadow-sm flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-amber-400" /> Java Platform Schematic
          </span>
          <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2 py-0.5 rounded-full border border-slate-800">
            HotSpot &amp; JVM
          </span>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-amber-950/50 border-2 border-amber-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      {/* Background Cyber Matrix Grid */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(245, 158, 11, 0.4) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Dynamic Graphic Stage for Topic Category */}
      <div className="relative z-10 flex-1 flex items-center justify-center">
        {renderTopicGraphic(topicId)}
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-amber-500/20 text-[10px] font-mono">
        <span className="flex items-center gap-1.5 text-amber-300 font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          {getTopicCategoryBadge(topicId)}
        </span>
        <span className="text-slate-400">
          Java 21-25 LTS
        </span>
      </div>
    </motion.div>
  );
};

function getTopicCategoryBadge(topicId: string): string {
  if (topicId.includes('jit') || topicId.includes('bytecode') || topicId.includes('records') || topicId.includes('sealed')) {
    return 'HotSpot JIT & Modern Core';
  }
  if (topicId.includes('vtable') || topicId.includes('generics') || topicId.includes('lambdas') || topicId.includes('streams')) {
    return 'Polymorphism & Streams';
  }
  if (topicId.includes('memory') || topicId.includes('gc') || topicId.includes('leak') || topicId.includes('panama')) {
    return 'JVM Memory & ZGC';
  }
  if (topicId.includes('volatile') || topicId.includes('cas') || topicId.includes('loom') || topicId.includes('thread')) {
    return 'Project Loom Concurrency';
  }
  if (topicId.includes('nio') || topicId.includes('http') || topicId.includes('serialization') || topicId.includes('netty')) {
    return 'NIO & Netty Sockets';
  }
  if (topicId.includes('spring') || topicId.includes('jpa') || topicId.includes('kafka')) {
    return 'Spring Boot 3 & Cloud';
  }
  return 'GraalVM Native & Tuning';
}

function renderTopicGraphic(topicId: string) {
  // 1. HotSpot JIT & Bytecode
  if (topicId.includes('jit') || topicId.includes('bytecode')) {
    return (
      <div className="w-full flex items-center justify-center gap-3">
        <div className="p-3 rounded-xl bg-slate-900/90 border border-amber-500/40 text-center space-y-1">
          <FileCode2 className="w-6 h-6 text-amber-400 mx-auto" />
          <div className="text-[10px] font-mono text-slate-300">.class Bytecode</div>
        </div>
        <motion.div 
          animate={{ x: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-amber-400 font-bold font-mono text-xs"
        >
          ➔ C1/C2 JIT ➔
        </motion.div>
        <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-400/80 text-center space-y-1 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
          <Cpu className="w-6 h-6 text-amber-300 mx-auto animate-pulse" />
          <div className="text-[10px] font-mono text-amber-200 font-bold">x86_64 Machine</div>
        </div>
      </div>
    );
  }

  // 2. Project Loom Virtual Threads
  if (topicId.includes('loom') || topicId.includes('thread')) {
    return (
      <div className="w-full flex flex-col items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs font-mono text-purple-300 font-bold">
          <Zap className="w-4 h-4 text-purple-400 animate-bounce" /> 1,000,000 Virtual Threads
        </div>
        <div className="grid grid-cols-4 gap-2 w-48">
          {[1, 2, 3, 4].map(idx => (
            <div key={idx} className="p-1.5 rounded-lg bg-purple-950/80 border border-purple-500/40 text-center">
              <span className="text-[9px] font-mono text-purple-200">Carrier #{idx}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3. JVM Memory Slab & ZGC
  if (topicId.includes('memory') || topicId.includes('gc') || topicId.includes('leak') || topicId.includes('zgc')) {
    return (
      <div className="w-full flex items-center justify-center gap-2">
        <div className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-center w-24">
          <span className="text-[10px] font-mono text-emerald-300 block font-bold">Eden Space</span>
          <span className="text-[8px] text-slate-400">Young Gen</span>
        </div>
        <div className="p-2 rounded-xl bg-teal-950/80 border border-teal-500/40 text-center w-24">
          <span className="text-[10px] font-mono text-teal-300 block font-bold">Survivors</span>
          <span className="text-[8px] text-slate-400">S0 / S1</span>
        </div>
        <div className="p-2 rounded-xl bg-blue-950/80 border border-blue-500/40 text-center w-24">
          <span className="text-[10px] font-mono text-blue-300 block font-bold">Tenured</span>
          <span className="text-[8px] text-slate-400">Old Gen</span>
        </div>
      </div>
    );
  }

  // 4. Spring Boot 3 & Persistence
  if (topicId.includes('spring') || topicId.includes('jpa') || topicId.includes('kafka')) {
    return (
      <div className="w-full flex items-center justify-center gap-4">
        <div className="p-3 rounded-2xl bg-slate-900 border border-amber-500/30 text-center">
          <Layers className="w-6 h-6 text-amber-400 mx-auto" />
          <span className="text-[10px] font-mono text-slate-300 block mt-1">IoC Container</span>
        </div>
        <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
          <Database className="w-7 h-7 text-emerald-400" />
        </motion.div>
        <div className="p-3 rounded-2xl bg-slate-900 border border-amber-500/30 text-center">
          <Workflow className="w-6 h-6 text-amber-400 mx-auto" />
          <span className="text-[10px] font-mono text-slate-300 block mt-1">Kafka Cluster</span>
        </div>
      </div>
    );
  }

  // Default Universal Java Telemetry
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-400 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)]">
        <Server className="w-6 h-6 text-amber-300 animate-pulse" />
      </div>
      <div>
        <div className="text-sm font-bold text-white font-mono">JVM Runtime Engine</div>
        <div className="text-xs text-amber-400 font-mono">Low-Latency Managed Runtime</div>
      </div>
    </div>
  );
}

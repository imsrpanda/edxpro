const fs = require('fs');
const path = require('path');

const compDir = path.resolve(__dirname, '../edxdotnet/src/components');

// 1. ComicStoryAnimator.tsx
fs.writeFileSync(path.join(compDir, 'ComicStoryAnimator.tsx'), `import React, { useState, useEffect } from 'react';
import { VisualStory } from '../types';
import { Play, Pause, RotateCcw, AlertTriangle, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ComicStoryAnimatorProps {
  story: VisualStory;
}

export const ComicStoryAnimator: React.FC<ComicStoryAnimatorProps> = ({ story }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [simulatedFailure, setSimulatedFailure] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStep((prev) => {
          if (prev >= story.visualSteps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          sounds.playSwitch();
          return prev + 1;
        });
      }, 2200);
    }
    return () => clearInterval(timer);
  }, [isPlaying, story.visualSteps.length]);

  const handleReset = () => {
    setIsPlaying(false);
    setActiveStep(0);
    setSimulatedFailure(false);
    sounds.playClick();
  };

  const handleStepClick = (index: number) => {
    setActiveStep(index);
    sounds.playClick();
  };

  const togglePlay = () => {
    if (activeStep >= story.visualSteps.length - 1) {
      setActiveStep(0);
    }
    setIsPlaying(!isPlaying);
    sounds.playClick();
  };

  return (
    <div className="rounded-2xl border border-purple-500/20 bg-slate-950/80 backdrop-blur-xl p-5 space-y-5">
      {/* Comic Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">{story.emoji}</span>
            <h3 className="text-base font-bold text-white">{story.title}</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">{story.tagline}</p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => {
              setSimulatedFailure(!simulatedFailure);
              sounds.playClick();
            }}
            className={\`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer \${
              simulatedFailure
                ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                : 'bg-slate-900 text-slate-400 border border-white/10 hover:text-white'
            }\`}
            title="Simulate Anti-Pattern Crash / Gen 2 GC Pause"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{simulatedFailure ? 'Simulating Fault' : 'Simulate Fault'}</span>
          </button>

          <button
            onClick={togglePlay}
            className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-purple-600/20"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Pause' : 'Play Comic'}</span>
          </button>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Restart Comic"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Simulated Fault Alert Banner */}
      {simulatedFailure && (
        <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/40 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
          <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <span className="font-bold text-red-300">RUNTIME BOTTLENECK DETECTED:</span>
            <p className="text-red-200/80 font-mono text-[11px]">
              {story.theProblemWithoutIt.description}
            </p>
          </div>
        </div>
      )}

      {/* Comic Storyboard Panels (4-Step Pipeline) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {story.visualSteps.map((step, idx) => {
          const isActive = activeStep === idx;
          const isPassed = activeStep > idx;

          return (
            <div
              key={idx}
              onClick={() => handleStepClick(idx)}
              className={\`relative p-4 rounded-xl border transition-all cursor-pointer \${
                isActive
                  ? 'bg-purple-950/40 border-purple-500/80 shadow-lg shadow-purple-950/50 scale-[1.02]'
                  : isPassed
                  ? 'bg-slate-900/40 border-purple-500/20 opacity-80 hover:opacity-100'
                  : 'bg-slate-950/40 border-white/5 opacity-50 hover:opacity-75'
              }\`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase font-bold text-purple-400">
                  Panel {idx + 1}
                </span>
                {isPassed ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-purple-500/40" />
                )}
              </div>
              <h4 className="text-xs font-bold text-white mb-1">{step.label}</h4>
              <p className="text-[11px] text-slate-400 leading-snug">{step.sublabel}</p>
            </div>
          );
        })}
      </div>

      {/* Active Panel Detailed Focus */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-bold text-white">
            Current Stage: {story.visualSteps[activeStep]?.label}
          </span>
        </div>
        <p className="text-xs text-slate-300">
          {story.visualSteps[activeStep]?.sublabel}
        </p>
      </div>
    </div>
  );
};
`);

// 2. VisualStoryExplainer.tsx
fs.writeFileSync(path.join(compDir, 'VisualStoryExplainer.tsx'), `import React from 'react';
import { VisualStory } from '../types';
import { ComicStoryAnimator } from './ComicStoryAnimator';
import { AlertCircle, CheckCircle2, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

interface VisualStoryExplainerProps {
  story: VisualStory;
}

export const VisualStoryExplainer: React.FC<VisualStoryExplainerProps> = ({ story }) => {
  return (
    <div className="space-y-6">
      {/* 4-Panel Comic Animator */}
      <ComicStoryAnimator story={story} />

      {/* Side-by-side Problem vs Idiomatic Solution Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Anti-Pattern Box */}
        <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/30 space-y-3">
          <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
            <AlertCircle className="w-4 h-4" />
            <span>Anti-Pattern / Naive Bottleneck</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theProblemWithoutIt.description}
          </p>
          <div className="rounded-xl bg-black/60 border border-red-500/20 p-3 overflow-x-auto">
            <pre className="text-[11px] font-mono text-red-200/90 leading-relaxed">
              <code>{story.theProblemWithoutIt.codeSnippet}</code>
            </pre>
          </div>
        </div>

        {/* Idiomatic .NET 9 Pattern Box */}
        <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Idiomatic .NET 9 & C# 13 Architecture</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            {story.theSolution.description}
          </p>
          <div className="rounded-xl bg-black/60 border border-emerald-500/20 p-3 overflow-x-auto">
            <pre className="text-[11px] font-mono text-emerald-200/90 leading-relaxed">
              <code>{story.theSolution.codeSnippet}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Real-World Production Impacts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {story.realLifeExamples.map((item, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-900/50 border border-white/5 space-y-1.5"
          >
            <div className="text-xl">{item.icon}</div>
            <h5 className="text-xs font-bold text-white">{item.title}</h5>
            <p className="text-[11px] text-slate-400 leading-tight">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Core Engineering Takeaway */}
      <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 flex items-start gap-3">
        <Zap className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-purple-200 leading-relaxed">
          <span className="font-bold text-purple-300">Architect's Takeaway: </span>
          {story.teachingTakeaway}
        </div>
      </div>
    </div>
  );
};
`);

// 3. TopicHeroArtwork.tsx
fs.writeFileSync(path.join(compDir, 'TopicHeroArtwork.tsx'), `import React from 'react';
import { VisualStory } from '../types';
import { Sparkles, Cpu, Layers, Zap, Activity } from 'lucide-react';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
  return (
    <div className={\`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-950 via-[#130924] to-[#0c0d20] border-2 border-purple-500/30 shadow-2xl p-5 flex flex-col justify-between overflow-hidden group \${className}\`}>
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(168, 85, 247, 0.4) 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="text-xs font-mono font-bold uppercase text-purple-400 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 border border-purple-500/30">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          .NET 9 CLR & Roslyn Execution Schematic
        </span>
        <span className="text-[11px] font-mono text-indigo-400 bg-indigo-950/60 border border-indigo-500/30 px-2 py-0.5 rounded-full">
          CoreCLR 9.0
        </span>
      </div>

      {/* Schematic Diagram */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-4">
        <div className="flex items-center gap-4 sm:gap-8 max-w-full overflow-x-auto p-2">
          {/* Node 1 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400 flex items-center justify-center text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Source (.cs)</span>
            <span className="text-[9px] text-slate-400 font-mono">C# 13 / Roslyn</span>
          </div>

          <div className="text-purple-400 text-sm font-bold font-mono">➔</div>

          {/* Node 2 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-400 flex items-center justify-center text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">IL Bytecode</span>
            <span className="text-[9px] text-slate-400 font-mono">Metadata Tokens</span>
          </div>

          <div className="text-indigo-400 text-sm font-bold font-mono">➔</div>

          {/* Node 3 */}
          <div className="flex flex-col items-center gap-1.5 text-center min-w-[90px]">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-mono font-bold text-white">Dynamic PGO</span>
            <span className="text-[9px] text-slate-400 font-mono">Tier 1 Machine Code</span>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-400 border-t border-white/10 pt-2">
        <span className="flex items-center gap-1 text-purple-300">
          <Activity className="w-3 h-3 text-purple-400 animate-pulse" />
          Hardware Acceleration: AVX-512 / ARM64 AdvSIMD
        </span>
        <span className="text-slate-500">Tier 0 (QuickJIT) ➔ Tier 1 (Optimized)</span>
      </div>
    </div>
  );
};
`);

// 4. TopicArchitectureObject.tsx
fs.writeFileSync(path.join(compDir, 'TopicArchitectureObject.tsx'), `import React from 'react';
import { Topic } from '../types';
import { Layers, Database, Cpu, HardDrive, CheckCircle2 } from 'lucide-react';

interface TopicArchitectureObjectProps {
  topic: Topic;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topic }) => {
  return (
    <div className="p-5 rounded-2xl bg-slate-900/60 border border-purple-500/20 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-purple-400" />
          <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wider">
            CLR Memory Layout & Object Anatomy
          </h4>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
          64-bit Architecture
        </span>
      </div>

      {/* Visual Memory Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
        {/* Object Header */}
        <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 space-y-1">
          <div className="text-[10px] text-purple-400 font-bold uppercase">Object Header (8 bytes)</div>
          <div className="text-white font-semibold">SyncBlockIndex / HashCode</div>
          <div className="text-[10px] text-slate-400">Locking bit, GC pinning flag, identity hash</div>
        </div>

        {/* MethodTable Pointer */}
        <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 space-y-1">
          <div className="text-[10px] text-indigo-400 font-bold uppercase">MethodTable Pointer (8 bytes)</div>
          <div className="text-white font-semibold">Type Handle (EEClass)</div>
          <div className="text-[10px] text-slate-400">Virtual Method Table (VTable), Interface maps</div>
        </div>

        {/* Instance Fields */}
        <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 space-y-1">
          <div className="text-[10px] text-emerald-400 font-bold uppercase">Instance Fields (N bytes)</div>
          <div className="text-white font-semibold">Field Payload & Padding</div>
          <div className="text-[10px] text-slate-400">Primitive values, object references (aligned to 8 bytes)</div>
        </div>
      </div>

      {/* Span<T> Stack Slicing Model */}
      <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 space-y-2">
        <span className="text-[10px] font-mono text-purple-400 font-bold block uppercase">
          Zero-Alloc Span&lt;T&gt; Ref Struct Representation
        </span>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
          <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 border border-white/10">
            ref byte _reference (ByReference&lt;T&gt;)
          </span>
          <span className="text-purple-400 font-bold">+</span>
          <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-200 border border-white/10">
            int _length (4 bytes)
          </span>
          <span className="text-purple-400 font-bold">=</span>
          <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 font-bold">
            0 Heap Allocations (Stack Only)
          </span>
        </div>
      </div>
    </div>
  );
};
`);

console.log('Successfully generated ComicStoryAnimator.tsx, VisualStoryExplainer.tsx, TopicHeroArtwork.tsx, TopicArchitectureObject.tsx');

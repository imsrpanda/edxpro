import React from 'react';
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

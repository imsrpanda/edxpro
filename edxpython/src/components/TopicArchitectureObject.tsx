import React from 'react';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-mono font-bold uppercase text-yellow-400">
          CPython Under-The-Hood Architecture
        </span>
        <span className="text-[10px] font-mono text-slate-400">
          Object Anatomy &amp; C-Structure
        </span>
      </div>

      <div className="p-4 rounded-xl bg-slate-950 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed border border-white/5">
        <pre><code>{`/* CPython PyObject Memory Layout (cpython/Include/object.h) */
typedef struct _object {
    _PyObject_HEAD_EXTRA // Double-linked list pointers for GC tracking
    Py_ssize_t ob_refcnt; // Reference count (reclaimed at 0)
    struct _typeobject *ob_type; // Pointer to type descriptor (int, dict, etc.)
} PyObject;`}</code></pre>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3 rounded-lg bg-slate-800/40 border border-white/5">
          <div className="font-bold text-yellow-300">ob_refcnt</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Incremented on assignment, decremented on del or out of scope.</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-800/40 border border-white/5">
          <div className="font-bold text-sky-300">ob_type</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Points to tp_as_number, tp_as_sequence, or tp_as_mapping dunder vtables.</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-800/40 border border-white/5">
          <div className="font-bold text-emerald-300">Cyclic GC Tier</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Tri-color generational collector scans Gen0, Gen1, Gen2 for circular cycles.</div>
        </div>
      </div>
    </div>
  );
};

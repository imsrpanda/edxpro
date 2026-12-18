import React, { useState } from 'react';
import { X, Copy, Check, Sparkles, Server, Layers, Cpu, ShieldCheck } from 'lucide-react';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const copySnippet = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const cheatSections = [
    {
      title: 'Event Loop & Scheduling',
      icon: Server,
      items: [
        { label: 'Highest Priority Microtask', code: `process.nextTick(() => {\n  console.log('Runs before any I/O or Promise');\n});` },
        { label: 'Check Phase Immediate', code: `setImmediate(() => {\n  console.log('Runs immediately after Poll I/O phase');\n});` },
      ]
    },
    {
      title: 'Streams & Backpressure Pipelines',
      icon: Layers,
      items: [
        { label: 'Safe Stream Pipeline (Promises)', code: `import { pipeline } from 'node:stream/promises';\nawait pipeline(readStream, transformStream, writeStream);` },
        { label: 'Handling Backpressure Drain', code: `if (!stream.write(chunk)) {\n  stream.once('drain', resumeWriting);\n}` },
      ]
    },
    {
      title: 'Worker Threads & Parallel CPU',
      icon: Cpu,
      items: [
        { label: 'Spawn Background Worker', code: `import { Worker } from 'node:worker_threads';\nconst worker = new Worker('./worker.js', { workerData: payload });\nworker.on('message', handleResult);` },
        { label: 'Worker Script Receiver', code: `import { parentPort, workerData } from 'node:worker_threads';\nparentPort.postMessage(heavyComputation(workerData));` },
      ]
    },
    {
      title: 'Graceful Shutdown & Observability',
      icon: ShieldCheck,
      items: [
        { label: 'Graceful Termination Hook', code: `process.on('SIGTERM', () => {\n  server.close(() => process.exit(0));\n  setTimeout(() => process.exit(1), 10000).unref();\n});` },
        { label: 'AsyncLocalStorage Request ID', code: `const asyncLocalStorage = new AsyncLocalStorage();\nasyncLocalStorage.run({ reqId }, async () => handle());` },
      ]
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-slate-950 border border-emerald-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Node.js Production Runtime Cheatsheet
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
          {cheatSections.map((sec, secIdx) => {
            const Icon = sec.icon;
            return (
              <div key={sec.title} className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <Icon className="w-4 h-4" />
                  <span>{sec.title}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {sec.items.map((item, itemIdx) => {
                    const globalIdx = secIdx * 10 + itemIdx;
                    return (
                      <div
                        key={item.label}
                        className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col justify-between group hover:border-white/20 transition-all"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-slate-200">{item.label}</span>
                          <button
                            onClick={() => copySnippet(item.code, globalIdx)}
                            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                            title="Copy Code"
                          >
                            {copiedIndex === globalIdx ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <pre className="p-2.5 rounded-lg bg-slate-950 text-[11px] font-mono text-emerald-300 overflow-x-auto custom-scrollbar">
                          <code>{item.code}</code>
                        </pre>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

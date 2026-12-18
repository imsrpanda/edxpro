import React, { useState } from 'react';
import { Topic } from '../../types';
import { LiveNodePlayground } from './LiveNodePlayground';
import { 
  FlaskConical, 
  Cpu, 
  Database, 
  Terminal, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Layers, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  // If topic specifies a playground type or if it falls into specific domains
  if (topic.id.includes('event-loop') || topic.id.includes('libuv') || topic.id.includes('stream') || topic.id.includes('worker')) {
    return <LiveNodePlayground type={getPlaygroundType(topic.id)} />;
  }

  // Buffers & Binary Data Scenario Lab
  if (topic.id.includes('buffer') || topic.id.includes('binary')) {
    return <BufferInteractiveLab topic={topic} />;
  }

  // AsyncLocalStorage & Context Scenario Lab
  if (topic.id.includes('async') || topic.id.includes('storage') || topic.id.includes('http')) {
    return <AsyncContextLab topic={topic} />;
  }

  // Fastify & Performance Lab
  if (topic.id.includes('fastify') || topic.id.includes('schema') || topic.id.includes('microservice')) {
    return <FastifyVsExpressLab topic={topic} />;
  }

  // Default interactive playground
  return <LiveNodePlayground type="event-loop" />;
};

function getPlaygroundType(id: string): 'event-loop' | 'streams' | 'worker-threads' {
  if (id.includes('stream') || id.includes('pipe') || id.includes('backpressure')) return 'streams';
  if (id.includes('worker') || id.includes('thread') || id.includes('cluster')) return 'worker-threads';
  return 'event-loop';
}

// ==========================================
// BUFFERS & BINARY LAB
// ==========================================
const BufferInteractiveLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [inputText, setInputText] = useState('Hello Node.js');

  const encoder = new TextEncoder();
  const rawBytes: number[] = Array.from(encoder.encode(inputText));
  const hexDump = rawBytes.map((b) => b.toString(16).padStart(2, '0')).join(' ');
  const base64Dump = typeof window !== 'undefined' ? btoa(inputText) : '';

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-2xl space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Scenario Lab: C++ Memory Slab &amp; Byte Allocator
          </h3>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
          Raw Binary Encodings
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-mono text-slate-300 block mb-1">Enter String to Convert to Binary Buffer:</label>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-sm focus:border-emerald-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
            <span className="text-slate-500 block mb-1">Byte Length (RAM)</span>
            <span className="text-emerald-400 font-bold text-base">{rawBytes.length} Bytes</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
            <span className="text-slate-500 block mb-1">Hexadecimal Dump</span>
            <span className="text-cyan-300 break-all">{hexDump}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
            <span className="text-slate-500 block mb-1">Base64 Encoded</span>
            <span className="text-purple-300 break-all">{base64Dump}</span>
          </div>
        </div>

        {/* Byte Grid */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/20 space-y-2">
          <span className="text-xs font-mono font-bold text-emerald-400 block">Byte Representation Array:</span>
          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {rawBytes.map((b, i) => (
              <span
                key={i}
                className="px-2 py-1 rounded-lg bg-slate-900 border border-emerald-500/40 text-emerald-300"
              >
                0x{b.toString(16).padStart(2, '0').toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// ASYNC CONTEXT LAB
// ==========================================
const AsyncContextLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const [logs, setLogs] = useState<string[]>([]);

  const handleSimulateRequest = () => {
    sounds.playSwitch();
    const traceId = 'trace-' + Math.random().toString(16).substring(2, 8);
    setLogs((prev) => [...prev, `[${traceId}] 1. Ingress Request Received`]);

    setTimeout(() => {
      setLogs((prev) => [...prev, `[${traceId}] 2. Async Hook Propagated through db.query()`]);
      sounds.playClick();
    }, 400);

    setTimeout(() => {
      setLogs((prev) => [...prev, `[${traceId}] 3. Audit logger output with trace correlation`]);
      sounds.playSuccess();
    }, 800);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-cyan-500/30 shadow-2xl space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Scenario Lab: AsyncLocalStorage Request Tracing
          </h3>
        </div>
        <button
          onClick={handleSimulateRequest}
          className="px-3.5 py-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-cyan-600/30 cursor-pointer"
        >
          Send Synthetic Request ➔
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1 min-h-[160px] overflow-y-auto max-h-[240px]">
        {logs.length === 0 ? (
          <span className="text-slate-500 italic">Click "Send Synthetic Request" to trigger async propagation.</span>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="text-cyan-300">
              {log}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// ==========================================
// FASTIFY VS EXPRESS LAB
// ==========================================
const FastifyVsExpressLab: React.FC<{ topic: Topic }> = ({ topic }) => {
  const fastifyQps = 112000;
  const expressQps = 28500;

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-2xl space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Benchmark: Compiled JSON Schema vs Runtime Stringify
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-2">
          <div className="text-xs font-mono text-emerald-400 font-bold uppercase">Fastify (Ajv + fast-json-stringify)</div>
          <div className="text-3xl font-black text-white font-mono">{fastifyQps.toLocaleString()}</div>
          <div className="text-[10px] text-slate-400">Requests per Second • 0.3ms P99 Latency</div>
          <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden mt-2">
            <div className="w-full h-full bg-emerald-500" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="text-xs font-mono text-slate-400 font-bold uppercase">Express (JSON.stringify Reflection)</div>
          <div className="text-3xl font-black text-slate-300 font-mono">{expressQps.toLocaleString()}</div>
          <div className="text-[10px] text-slate-500">Requests per Second • 1.8ms P99 Latency</div>
          <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden mt-2">
            <div className="w-[25%] h-full bg-slate-600" />
          </div>
        </div>
      </div>
    </div>
  );
};

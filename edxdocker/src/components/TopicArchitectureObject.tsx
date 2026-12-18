import React, { useState } from 'react';
import {
  Box,
  Layers,
  Network,
  ShieldCheck,
  GitBranch,
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('layer') || topicId.includes('multistage') || topicId.includes('buildkit') || topicId.includes('cmd') || topicId.includes('buildx') || topicId.includes('overlayfs')) {
    return <ImageSizeShrinkStage />;
  }
  if (topicId.includes('bridge') || topicId.includes('host') || topicId.includes('port') || topicId.includes('volume') || topicId.includes('logging')) {
    return <ContainerDnsStage />;
  }
  if (topicId.includes('compose') || topicId.includes('health') || topicId.includes('dev-containers')) {
    return <ComposeStartupStage />;
  }
  if (topicId.includes('non-root') || topicId.includes('cap') || topicId.includes('readonly') || topicId.includes('trivy') || topicId.includes('debug')) {
    return <HardeningScoreStage />;
  }
  return <CgroupOomStage />;
};

// 1. CGROUP OOM & PID 1 STAGE
const CgroupOomStage: React.FC = () => {
  const [ramMb, setRamMb] = useState(180);
  const limitMb = 256;
  const oom = ramMb > limitMb;

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-sky-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-sm tracking-wide uppercase">
          <Box className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: cgroups v2 Memory Limit ({limitMb}MB)
        </div>
        <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full font-bold ${oom ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
          {oom ? 'EXIT 137 (OOMKilled!)' : `${ramMb}MB / ${limitMb}MB OK`}
        </span>
      </div>

      <input
        type="range"
        min={64}
        max={340}
        step={16}
        value={ramMb}
        onChange={(e) => {
          const val = Number(e.target.value);
          setRamMb(val);
          if (val > limitMb) sounds.playError();
        }}
        className="w-full accent-sky-500"
      />

      <div className={`p-3 rounded-xl font-mono text-xs border ${oom ? 'bg-rose-950/40 border-rose-500/40 text-rose-300' : 'bg-slate-900 border-slate-800 text-sky-300'}`}>
        {oom
          ? '🚨 cgroups v2 OOM-Killer sent SIGKILL (Exit 137) ONLY to this container — Postgres & Redis neighbors survived untouched!'
          : '✅ Running smoothly inside Namespaces (PID/NET/MNT) & cgroup memory ceiling.'}
      </div>
    </div>
  );
};

// 2. MULTI-STAGE IMAGE SIZE SHRINK STAGE
const ImageSizeShrinkStage: React.FC = () => {
  const [stage, setStage] = useState<'fat' | 'slim' | 'multistage'>('multistage');

  const specs = {
    fat: { mb: '1,180 MB', cves: '142 OS CVEs', desc: 'Single-stage node:22 with gcc, tsc, bash & devDeps!' },
    slim: { mb: '245 MB', cves: '28 OS CVEs', desc: 'node:22-slim without multi-stage still ships devDependencies.' },
    multistage: { mb: '48 MB', cves: '2 Low CVEs', desc: 'Multi-stage Distroless: zero compilers, zero bash, 96% smaller!' },
  }[stage];

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Layers className="w-4 h-4" /> Interactive Architecture Object: Multi-Stage &amp; Distroless Shrinker
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['fat', 'slim', 'multistage'] as const).map((s) => (
          <button
            key={s}
            onClick={() => {
              if (s === 'multistage') { sounds.playSuccess(); confetti({ particleCount: 20, spread: 40 }); }
              else sounds.playClick();
              setStage(s);
            }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${stage === s ? 'bg-cyan-600 border-cyan-400 text-white' : 'bg-slate-900 border-slate-800 text-slate-300'}`}
          >
            {s === 'fat' ? '1. Single-Stage Fat' : s === 'slim' ? '2. Slim Base' : '3. Multi-Stage Distroless'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-500 block">Final Image Size</span>
          <span className="text-lg font-black text-sky-300">{specs.mb}</span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-500 block">Attack Surface</span>
          <span className="text-lg font-black text-emerald-400">{specs.cves}</span>
        </div>
      </div>
      <div className="text-xs font-mono text-slate-300">{specs.desc}</div>
    </div>
  );
};

// 3. CONTAINER DNS STAGE
const ContainerDnsStage: React.FC = () => {
  const [netMode, setNetMode] = useState<'custom-bridge' | 'default-bridge'>('custom-bridge');
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-indigo-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm tracking-wide uppercase">
          <Network className="w-4 h-4" /> Interactive Architecture Object: Embedded DNS (`127.0.0.11`)
        </div>
        <button
          onClick={() => { sounds.playSwitch(); setNetMode((m) => (m === 'custom-bridge' ? 'default-bridge' : 'custom-bridge')); }}
          className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
        >
          Network: {netMode}
        </button>
      </div>
      <div className={`p-3 rounded-xl font-mono text-xs border ${netMode === 'custom-bridge' ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/30 border-rose-500/40 text-rose-300'}`}>
        {netMode === 'custom-bridge'
          ? '✅ api -> `postgres:5432` resolved via 127.0.0.11 to 172.20.0.3 in 0.1ms!'
          : '❌ `ping postgres`: bad address! Legacy default bridge has NO container-name DNS.'}
      </div>
    </div>
  );
};

// 4. COMPOSE STARTUP STAGE
const ComposeStartupStage: React.FC = () => {
  const [healthyGate, setHealthyGate] = useState(true);
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <GitBranch className="w-4 h-4" /> Interactive Architecture Object: Compose `depends_on` Gate
        </div>
        <button
          onClick={() => { sounds.playSwitch(); setHealthyGate((v) => !v); }}
          className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
        >
          condition: {healthyGate ? 'service_healthy' : 'service_started'}
        </button>
      </div>
      <div className={`p-3 rounded-xl font-mono text-xs border ${healthyGate ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300' : 'bg-rose-950/30 border-rose-500/40 text-rose-300'}`}>
        {healthyGate
          ? '✅ Compose waits for `pg_isready` healthcheck -> `api` connects cleanly on first try!'
          : '🚨 `api` boots 10ms after container start while Postgres is still running initdb -> ECONNREFUSED!'}
      </div>
    </div>
  );
};

// 5. HARDENING SCORE STAGE
const HardeningScoreStage: React.FC = () => {
  const [nonRoot, setNonRoot] = useState(true);
  const [capDrop, setCapDrop] = useState(true);
  const [readOnly, setReadOnly] = useState(true);

  const score = (nonRoot ? 35 : 0) + (capDrop ? 35 : 0) + (readOnly ? 30 : 0);

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-rose-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-sm tracking-wide uppercase">
          <ShieldCheck className="w-4 h-4" /> Interactive Architecture Object: Runtime Security Score
        </div>
        <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full font-bold ${score === 100 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
          {score} / 100
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => { sounds.playClick(); setNonRoot((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${nonRoot ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
          USER 10001: {String(nonRoot)}
        </button>
        <button onClick={() => { sounds.playClick(); setCapDrop((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${capDrop ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
          cap_drop ALL: {String(capDrop)}
        </button>
        <button onClick={() => { sounds.playClick(); setReadOnly((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${readOnly ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-slate-900 border-slate-800 text-slate-400'}`}>
          read_only: {String(readOnly)}
        </button>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Box,
  Layers,
  Network,
  GitBranch,
  ShieldCheck,
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LiveDockerPlaygroundProps {
  type?: 'namespaces' | 'layers' | 'network' | 'compose' | 'security';
}

export const LiveDockerPlayground: React.FC<LiveDockerPlaygroundProps> = ({ type = 'namespaces' }) => {
  if (type === 'layers') return <LayerCacheAndSizeLab />;
  if (type === 'network') return <DockerNetworkLab />;
  if (type === 'compose') return <ComposeReadinessLab />;
  if (type === 'security') return <ContainerHardeningLab />;
  return <NamespacesAndPid1Lab />;
};

// 1. NAMESPACES, CGROUPS & PID 1 LAB
const NamespacesAndPid1Lab: React.FC = () => {
  const [execForm, setExecForm] = useState(true);
  const [ramUsage, setRamUsage] = useState(192);
  const limit = 256;
  const oom = ramUsage > limit;

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-sky-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Box className="w-5 h-5 text-sky-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: PID 1 Signals &amp; cgroups v2 Memory Cap
          </h3>
        </div>
        <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full font-bold ${oom ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
          {oom ? 'Exit 137 (OOMKilled)' : `${ramUsage}MB / ${limit}MB`}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { sounds.playSwitch(); setExecForm((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${execForm ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          CMD Form: {execForm ? '["node", "server.js"] (Exec)' : 'npm start (Shell PID 1)'}
        </button>
      </div>

      <div>
        <label className="text-xs font-mono text-slate-400 block mb-1">
          Container Memory Usage: {ramUsage}MB (cgroup limit: {limit}MB)
        </label>
        <input
          type="range"
          min={64}
          max={340}
          step={16}
          value={ramUsage}
          onChange={(e) => {
            const v = Number(e.target.value);
            setRamUsage(v);
            if (v > limit) sounds.playError();
          }}
          className="w-full accent-sky-500"
        />
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5">
        <div className={execForm ? 'text-emerald-400' : 'text-amber-300'}>
          {execForm
            ? 'docker stop -> SIGTERM reaches Node PID 1 -> drains HTTP & exits 0 in 180ms!'
            : 'docker stop -> /bin/sh swallows SIGTERM -> waits 10.0s -> forced SIGKILL (Exit 137)!'}
        </div>
        <div className={oom ? 'text-rose-400 font-bold' : 'text-sky-300'}>
          {oom ? '🚨 cgroups v2 killed ONLY this container (137) — host Postgres survived!' : '✅ Memory within cgroup ceiling.'}
        </div>
      </div>
    </div>
  );
};

// 2. LAYER CACHE & MULTI-STAGE SIZE LAB
const LayerCacheAndSizeLab: React.FC = () => {
  const [lockfileFirst, setLockfileFirst] = useState(true);
  const [dockerignore, setDockerignore] = useState(true);
  const [base, setBase] = useState<'full' | 'slim' | 'distroless'>('distroless');

  const sizeMb = base === 'full' ? 1180 : base === 'slim' ? 245 : 48;
  const buildSec = (lockfileFirst ? 12 : 195) + (dockerignore ? 0 : 45);

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Layer Cache Speed &amp; Multi-Stage Image Size
          </h3>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
          {sizeMb} MB • {buildSec}s CI Build
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { sounds.playSwitch(); setLockfileFirst((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${lockfileFirst ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          COPY package*.json First: {String(lockfileFirst)}
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setDockerignore((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${dockerignore ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          .dockerignore: {String(dockerignore)}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['full', 'slim', 'distroless'] as const).map((b) => (
          <button
            key={b}
            onClick={() => { sounds.playClick(); setBase(b); }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${base === b ? 'bg-cyan-600 border-cyan-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
          >
            Stage 2: {b}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1">
        <div className="text-sky-300">
          {lockfileFirst ? '✅ 1-line src/ edit -> npm ci CACHED! Rebuilds in ~12s.' : '🐢 1-line src/ edit -> COPY . . busted npm ci cache -> 3m15s rebuild!'}
        </div>
        <div className={dockerignore ? 'text-emerald-400' : 'text-rose-400'}>
          {dockerignore ? '✅ .dockerignore excluded .git, node_modules & .env!' : '🚨 Uploading local node_modules & .env secrets to daemon!'}
        </div>
      </div>
    </div>
  );
};

// 3. NETWORK & PORT LAB
const DockerNetworkLab: React.FC = () => {
  const [target, setTarget] = useState<'service-dns' | 'localhost-trap' | 'host-gw'>('service-dns');
  const [hostBind, setHostBind] = useState<'loopback' | 'all'>('loopback');

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-indigo-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Container DNS, `localhost` &amp; Host Port Binding
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => { sounds.playSuccess(); setTarget('service-dns'); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${target === 'service-dns' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
          postgres://db:5432 (Custom Bridge)
        </button>
        <button onClick={() => { sounds.playError(); setTarget('localhost-trap'); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${target === 'localhost-trap' ? 'bg-rose-600 border-rose-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
          postgres://localhost:5432
        </button>
        <button onClick={() => { sounds.playSuccess(); setTarget('host-gw'); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${target === 'host-gw' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
          host.docker.internal:5432
        </button>
        <button onClick={() => { sounds.playSwitch(); setHostBind((b) => (b === 'loopback' ? 'all' : 'loopback')); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${hostBind === 'loopback' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}>
          Host -p: {hostBind === 'loopback' ? '127.0.0.1:5432:5432' : '5432:5432 (0.0.0.0)'}
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5">
        <div className={target === 'localhost-trap' ? 'text-rose-400' : 'text-emerald-400'}>
          {target === 'service-dns'
            ? '✅ 127.0.0.11 DNS resolved `db` across app-net bridge!'
            : target === 'host-gw'
            ? '✅ Reached host laptop Postgres cleanly via host-gateway!'
            : '❌ ECONNREFUSED! Inside container, localhost points to the container itself!'}
        </div>
        <div className={hostBind === 'loopback' ? 'text-sky-300' : 'text-rose-400'}>
          {hostBind === 'loopback'
            ? '✅ Host port bound strictly to 127.0.0.1 (safe from UFW bypass!).'
            : '🚨 Warning: `-p 5432:5432` binds 0.0.0.0 and bypasses UFW firewall rules!'}
        </div>
      </div>
    </div>
  );
};

// 4. COMPOSE LAB
const ComposeReadinessLab: React.FC = () => {
  const [healthy, setHealthy] = useState(true);
  const [mountType, setMountType] = useState<'src-only' | 'dot-wipe'>('src-only');

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Compose `service_healthy` &amp; Safe Dev Mounts
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => { sounds.playSwitch(); setHealthy((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${healthy ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}>
          depends_on: {healthy ? 'condition: service_healthy' : 'bare [db]'}
        </button>
        <button onClick={() => { sounds.playSwitch(); setMountType((m) => (m === 'src-only' ? 'dot-wipe' : 'src-only')); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${mountType === 'src-only' ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}>
          Dev Volume: {mountType === 'src-only' ? './src:/app/src + deps vol' : '.:/app (Shadows node_modules!)'}
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5">
        <div className={healthy ? 'text-emerald-400' : 'text-rose-400'}>
          {healthy ? '✅ db passes pg_isready -> api boots cleanly!' : '❌ api starts before Postgres init finishes -> ECONNREFUSED crash!'}
        </div>
        <div className={mountType === 'src-only' ? 'text-sky-300' : 'text-rose-400'}>
          {mountType === 'src-only' ? '✅ Linux node_modules preserved + fast hot reload!' : '❌ Host mount overwrote container Linux node_modules!'}
        </div>
      </div>
    </div>
  );
};

// 5. HARDENING & SECURITY LAB
const ContainerHardeningLab: React.FC = () => {
  const [nonRoot, setNonRoot] = useState(true);
  const [capDropAll, setCapDropAll] = useState(true);
  const [readOnly, setReadOnly] = useState(true);
  const [dockerSock, setDockerSock] = useState(false);

  const safe = nonRoot && capDropAll && readOnly && !dockerSock;

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-rose-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-rose-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Zero-Trust Container Hardening Audit
          </h3>
        </div>
        <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full font-bold ${safe ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
          {safe ? 'HARDENED ✓' : 'EXPOSED ⚠️'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={() => { sounds.playClick(); setNonRoot((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${nonRoot ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}>
          USER 10001: {String(nonRoot)}
        </button>
        <button onClick={() => { sounds.playClick(); setCapDropAll((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${capDropAll ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}>
          cap_drop ALL: {String(capDropAll)}
        </button>
        <button onClick={() => { sounds.playClick(); setReadOnly((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${readOnly ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}>
          read_only: {String(readOnly)}
        </button>
        <button onClick={() => { sounds.playClick(); setDockerSock((v) => !v); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${!dockerSock ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}>
          Mount docker.sock: {String(dockerSock)}
        </button>
      </div>

      <div className={`p-4 rounded-2xl bg-slate-950 border font-mono text-xs ${safe ? 'border-emerald-500/40 text-emerald-300' : 'border-rose-500/40 text-rose-300'}`}>
        {dockerSock
          ? '💀 CRITICAL: Mounting /var/run/docker.sock gives this container full host root!'
          : !nonRoot
          ? '⚠️ Container running as UID 0 (root) — add USER 10001!'
          : !capDropAll
          ? '⚠️ Unneeded Linux capabilities retained — add cap_drop: [ALL]!'
          : !readOnly
          ? '⚠️ Writable rootfs allows dropping malware — add read_only: true + /tmp noexec!'
          : '✅ Passed all checks: Non-root, cap_drop ALL, immutable rootfs, zero docker.sock!'}
      </div>
    </div>
  );
};

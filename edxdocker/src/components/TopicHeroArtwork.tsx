import React from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Layers,
  Network,
  ShieldCheck,
  GitBranch,
} from 'lucide-react';
import { VisualStory } from '../types';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/50 border-2 border-sky-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#0ea5e9 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      <div className="absolute -top-10 -right-10 w-32 h-32 bg-sky-500/15 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-sky-300">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
          <span>{getDockerCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '🐳'}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderDockerSchematic(topicId)}
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-sky-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-5 h-5 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center shrink-0">
            <Box className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[175px]">
            {story.title.split(' ').slice(0, 3).join(' ')}
          </span>
        </div>

        <span className="text-[9px] font-mono text-sky-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/30">
          {getDockerTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

function getDockerCategory(id: string): string {
  if (id.includes('layer') || id.includes('multistage') || id.includes('buildkit') || id.includes('cmd') || id.includes('buildx')) return 'BuildKit & OCI';
  if (id.includes('bridge') || id.includes('host') || id.includes('port') || id.includes('volume') || id.includes('logging')) return 'Net & Storage';
  if (id.includes('compose') || id.includes('health') || id.includes('dev-containers')) return 'Compose Stacks';
  if (id.includes('non-root') || id.includes('cap') || id.includes('readonly') || id.includes('trivy') || id.includes('debug')) return 'Hardening';
  return 'Kernel Internals';
}

function getDockerTag(id: string): string {
  if (id.includes('lifecycle')) return 'run / exec / logs';
  if (id.includes('containers-vs-vms')) return 'runc + containerd';
  if (id.includes('namespaces')) return 'PID / NET / MNT';
  if (id.includes('cgroups')) return 'cgroups v2 / 137';
  if (id.includes('overlayfs')) return 'CoW lower/upper';
  if (id.includes('pid1')) return 'tini + SIGTERM';
  if (id.includes('layer')) return '.dockerignore';
  if (id.includes('multistage')) return 'Distroless / Slim';
  if (id.includes('buildkit')) return '--mount=secret';
  if (id.includes('cmd')) return 'Exec ["..."]';
  if (id.includes('buildx')) return 'amd64 + arm64';
  if (id.includes('bridge')) return 'DNS 127.0.0.11';
  if (id.includes('host')) return 'host-gateway';
  if (id.includes('port')) return '127.0.0.1:P:P';
  if (id.includes('volume')) return 'Volume / tmpfs';
  if (id.includes('logging')) return 'max-size: 20m';
  if (id.includes('profiles')) return 'service_healthy';
  if (id.includes('secrets')) return '/run/secrets';
  if (id.includes('health')) return 'HEALTHCHECK';
  if (id.includes('dev-containers')) return 'compose watch';
  if (id.includes('non-root')) return 'USER 10001';
  if (id.includes('cap')) return 'cap_drop: ALL';
  if (id.includes('readonly')) return 'read_only: true';
  if (id.includes('trivy')) return 'Trivy + Cosign';
  if (id.includes('debug')) return 'netshoot / nsenter';
  return 'OCI Container';
}

function renderDockerSchematic(id: string) {
  if (id.includes('layer') || id.includes('multistage') || id.includes('buildkit') || id.includes('cmd') || id.includes('buildx')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-cyan-950/60 border border-cyan-400/50 flex flex-col items-center">
          <Layers className="w-5 h-5 text-cyan-400 mb-1" />
          <span className="text-[8px] font-mono text-cyan-300 font-bold">Multi-Stage</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">✓ 1.2GB ➔ 48MB</div>
          <div className="text-sky-300">✓ BuildKit Cached</div>
          <div className="text-amber-300">Zero Secrets Baked</div>
        </div>
      </div>
    );
  }

  if (id.includes('bridge') || id.includes('host') || id.includes('port') || id.includes('volume') || id.includes('logging')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-indigo-950/60 border border-indigo-400/50 flex flex-col items-center">
          <Network className="w-5 h-5 text-indigo-400 mb-1" />
          <span className="text-[8px] font-mono text-indigo-300 font-bold">veth + DNS</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">127.0.0.11 DNS OK</div>
          <div className="text-sky-300">Named Volume Persistent</div>
          <div className="text-amber-300">Log Rotation Active</div>
        </div>
      </div>
    );
  }

  if (id.includes('non-root') || id.includes('cap') || id.includes('readonly') || id.includes('trivy') || id.includes('debug')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-rose-950/50 border border-rose-400/50 flex flex-col items-center">
          <ShieldCheck className="w-5 h-5 text-rose-400 mb-1" />
          <span className="text-[8px] font-mono text-rose-300 font-bold">Hardened</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">✓ USER 10001 (Non-Root)</div>
          <div className="text-sky-300">✓ cap_drop: [ALL]</div>
          <div className="text-amber-300">✓ read_only: true</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="p-2.5 rounded-xl bg-slate-950 border border-sky-400/50 flex flex-col items-center">
        <Box className="w-5 h-5 text-sky-400 mb-1" />
        <span className="text-[8px] font-mono text-sky-300 font-bold">OCI Runtime</span>
      </div>
      <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
        <div className="text-emerald-400">Namespaces + cgroups</div>
        <div className="text-sky-300">OverlayFS CoW Ready</div>
        <div className="text-amber-300">PID 1 SIGTERM Safe</div>
      </div>
    </div>
  );
}

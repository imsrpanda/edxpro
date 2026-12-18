import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Globe,
  GitBranch,
  Zap,
  ShieldCheck,
  Lock,
  Radio,
  Gauge,
  FileCode2,
  Network,
  KeyRound,
  Layers,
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
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/50 border-2 border-cyan-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#06b6d4 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-300">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span>{getApiCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '🌐'}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderApiTopicSchematic(topicId)}
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-cyan-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-5 h-5 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0">
            <Network className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[175px]">
            {story.title.split(' ').slice(0, 3).join(' ')}
          </span>
        </div>

        <span className="text-[9px] font-mono text-cyan-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30">
          {getApiTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

function getApiCategory(id: string): string {
  if (id.includes('graphql')) return 'GraphQL Engine';
  if (id.includes('grpc') || id.includes('protobuf')) return 'gRPC & Protobuf';
  if (id.includes('webhook') || id.includes('websocket') || id.includes('sse')) return 'Events & AI Streams';
  if (id.includes('oauth') || id.includes('jwt') || id.includes('refresh') || id.includes('bola') || id.includes('api-keys') || id.includes('mtls')) return 'Zero-Trust Auth';
  if (id.includes('gateway') || id.includes('rate') || id.includes('circuit') || id.includes('version') || id.includes('openapi')) return 'Gateway & Contracts';
  return 'RESTful HTTP';
}

function getApiTag(id: string): string {
  if (id.includes('anatomy')) return 'Status & Headers';
  if (id.includes('idempotency')) return 'Idempotency-Key';
  if (id.includes('pagination')) return 'Keyset Cursor';
  if (id.includes('caching') || id.includes('etag')) return '304 / If-Match';
  if (id.includes('async-jobs')) return '202 + ?fields=';
  if (id.includes('hateoas')) return 'RFC 9457 JSON';
  if (id.includes('dataloader')) return 'Batch Coalescer';
  if (id.includes('federation')) return 'Supergraph @key';
  if (id.includes('security-depth')) return 'Depth + Cost AST';
  if (id.includes('protobuf')) return 'Binary Varints';
  if (id.includes('http2')) return 'HTTP/2 Streams';
  if (id.includes('streaming')) return '4x RPC Modes';
  if (id.includes('webhook')) return 'HMAC-SHA256';
  if (id.includes('sse')) return 'SSE / JSONL / AI';
  if (id.includes('pkce')) return 'OAuth 2.1 S256';
  if (id.includes('jwt')) return 'RS256 + JWKS';
  if (id.includes('refresh')) return 'Family Rotation';
  if (id.includes('api-keys')) return 'OWASP API1 BOLA';
  if (id.includes('mtls')) return 'Mutual X.509';
  if (id.includes('gateway')) return 'CORS + 413 Edge';
  if (id.includes('rate-limiting')) return 'Token Bucket';
  if (id.includes('circuit')) return 'Full Jitter';
  if (id.includes('versioning')) return 'RFC 8594 Sunset';
  if (id.includes('openapi')) return 'OpenAPI 3.2 + Pact';
  return 'REST Contract';
}

function renderApiTopicSchematic(id: string) {
  if (id.includes('graphql')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-fuchsia-950/60 border border-fuchsia-400/50 flex flex-col items-center">
          <GitBranch className="w-5 h-5 text-fuchsia-400 mb-1" />
          <span className="text-[8px] font-mono text-fuchsia-300 font-bold">Graph AST</span>
        </div>
        <div className="flex flex-col items-center">
          <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-[7px] font-mono text-cyan-300">DataLoader</span>
        </div>
        <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-400/50 flex flex-col items-center">
          <Layers className="w-5 h-5 text-cyan-400 mb-1" />
          <span className="text-[8px] font-mono text-cyan-300 font-bold">1x SQL Batch</span>
        </div>
      </div>
    );
  }

  if (id.includes('grpc') || id.includes('protobuf')) {
    return (
      <div className="relative w-48 h-16 flex items-center justify-between px-2.5 bg-slate-900/80 rounded-xl border border-amber-500/30">
        <div className="flex flex-col items-center">
          <span className="px-2 py-1 rounded bg-amber-500/20 border border-amber-400 text-[9px] font-mono font-bold text-amber-300">.proto</span>
        </div>
        <div className="flex-1 mx-2 relative h-5 bg-slate-950 rounded-full border border-slate-800 flex items-center px-1 overflow-hidden">
          <motion.div
            animate={{ x: [0, 88, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]"
          />
          <span className="ml-auto mr-2 text-[8px] font-mono text-amber-300">HTTP/2</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="px-2 py-1 rounded bg-cyan-500/20 border border-cyan-400 text-[9px] font-mono font-bold text-cyan-300">0x08 2a</span>
        </div>
      </div>
    );
  }

  if (id.includes('oauth') || id.includes('jwt') || id.includes('refresh') || id.includes('api-keys') || id.includes('mtls')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/50 flex flex-col items-center shadow-lg">
          <ShieldCheck className="w-6 h-6 text-emerald-400 animate-pulse" />
          <span className="text-[8px] font-mono text-emerald-300 font-bold mt-1">RS256 / PKCE</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">✓ Signature Verified</div>
          <div className="text-cyan-300">✓ Tenant Scope Match</div>
          <div className="text-rose-400">✗ alg:none Blocked</div>
        </div>
      </div>
    );
  }

  if (id.includes('rate') || id.includes('circuit')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-violet-500/40 flex flex-col items-center">
          <Gauge className="w-5 h-5 text-violet-400 animate-pulse mb-1" />
          <span className="text-[8px] font-mono text-violet-300 font-bold">Gateway</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">200 OK • 42 tokens left</div>
          <div className="text-amber-300">429 Retry-After: 4s</div>
          <div className="text-cyan-300">Breaker: CLOSED</div>
        </div>
      </div>
    );
  }

  if (id.includes('webhook') || id.includes('sse')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/40 flex flex-col items-center">
          <Radio className="w-5 h-5 text-cyan-400 animate-pulse mb-1" />
          <span className="text-[8px] font-mono text-cyan-300 font-bold">Event Push</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-cyan-300">HMAC-SHA256 Valid</div>
          <div className="text-emerald-400">202 Accepted &lt;15ms</div>
          <div className="text-purple-300">Last-Event-ID Ready</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/40 flex flex-col items-center">
        <Globe className="w-5 h-5 text-cyan-400 mb-1" />
        <span className="text-[8px] font-mono text-cyan-300 font-bold">HTTP/3</span>
      </div>
      <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
        <div className="text-emerald-400">201 Created • Idempotent</div>
        <div className="text-cyan-300">304 Not Modified (0B)</div>
        <div className="text-amber-300">RFC 9457 Problem JSON</div>
      </div>
    </div>
  );
}

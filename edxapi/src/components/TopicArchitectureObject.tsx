import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Zap,
  ShieldCheck,
  GitBranch,
  Gauge,
  Globe,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import { sounds } from '../utils/sound';
import confetti from 'canvas-confetti';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  if (topicId.includes('graphql')) return <GraphqlDataLoaderStage />;
  if (topicId.includes('grpc') || topicId.includes('protobuf')) return <ProtobufStreamStage />;
  if (topicId.includes('oauth') || topicId.includes('jwt') || topicId.includes('refresh') || topicId.includes('api-keys') || topicId.includes('mtls') || topicId.includes('webhook')) {
    return <AuthGatekeeperStage />;
  }
  if (topicId.includes('gateway') || topicId.includes('rate') || topicId.includes('circuit')) return <GatewayResiliencyStage />;
  return <RestIdempotencyStage />;
};

// 1. REST IDEMPOTENCY & ETAG STAGE
const RestIdempotencyStage: React.FC = () => {
  const [attempts, setAttempts] = useState(0);
  const [idempotencyOn, setIdempotencyOn] = useState(true);
  const [charges, setCharges] = useState(0);
  const [pizzas, setPizzas] = useState(0);

  const handleTapPay = () => {
    setAttempts((a) => a + 1);
    if (idempotencyOn) {
      if (charges === 0) {
        sounds.playSuccess();
        setCharges(1);
        setPizzas(1);
        confetti({ particleCount: 25, spread: 45 });
      } else {
        sounds.playClick(); // Replayed cached 201!
      }
    } else {
      sounds.playError();
      setCharges((c) => c + 1);
      setPizzas((p) => p + 1);
    }
  };

  const handleReset = () => {
    sounds.playSwitch();
    setAttempts(0);
    setCharges(0);
    setPizzas(0);
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm tracking-wide uppercase">
          <Globe className="w-4 h-4 animate-pulse" /> Interactive Architecture Object: Idempotency-Key Guard
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono">
          POST /v1/orders
        </span>
      </div>

      <p className="text-xs text-slate-300">
        Mash the "Tap Pay ($20)" button like a panicked subway commuter on 1-bar Wi-Fi. Toggle the <code className="text-cyan-300">Idempotency-Key</code> header to watch what happens to your wallet!
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => {
            sounds.playSwitch();
            setIdempotencyOn((v) => !v);
            handleReset();
          }}
          className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold border transition-all cursor-pointer ${
            idempotencyOn
              ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
              : 'bg-rose-500/20 border-rose-500/50 text-rose-300'
          }`}
        >
          Idempotency-Key: {idempotencyOn ? 'ON (Safe Replay)' : 'OFF (Naive POST)'}
        </button>

        <button
          onClick={handleTapPay}
          className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold transition-all shadow-lg shadow-cyan-600/30 cursor-pointer active:scale-95"
        >
          🍕 Tap Pay ($20) — Wi-Fi Glitch!
        </button>

        <button
          onClick={handleReset}
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-500 block">Retries Sent</span>
          <span className="text-lg font-black text-white">{attempts}x</span>
        </div>
        <div className={`p-3 rounded-xl bg-slate-900 border ${charges > 1 ? 'border-rose-500/60' : 'border-emerald-500/40'}`}>
          <span className="text-slate-500 block">Card Charged</span>
          <span className={`text-lg font-black ${charges > 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
            ${charges * 20}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-500 block">Pizzas Baked</span>
          <span className="text-lg font-black text-amber-300">{pizzas} 🍕</span>
        </div>
      </div>
    </div>
  );
};

// 2. GRAPHQL DATALOADER BATCHING STAGE
const GraphqlDataLoaderStage: React.FC = () => {
  const [useDataLoader, setUseDataLoader] = useState(true);
  const [lastQueries, setLastQueries] = useState<number>(2);

  const runFetch = () => {
    const q = useDataLoader ? 2 : 51;
    setLastQueries(q);
    if (useDataLoader) {
      sounds.playSuccess();
      confetti({ particleCount: 25, spread: 40 });
    } else {
      sounds.playError();
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-fuchsia-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-fuchsia-400 font-bold text-sm tracking-wide uppercase">
          <GitBranch className="w-4 h-4" /> Interactive Architecture Object: N+1 vs DataLoader Coalescer
        </div>
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40 font-mono">
          50 Posts + Authors
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => {
            sounds.playSwitch();
            setUseDataLoader((v) => !v);
          }}
          className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
            useDataLoader
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-500/20 border-rose-500/40 text-rose-300'
          }`}
        >
          Mode: {useDataLoader ? 'DataLoader Batched' : 'Naive Field Resolver'}
        </button>

        <button
          onClick={runFetch}
          className="px-4 py-2 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          Execute Query (50 Posts) ➔
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-slate-400 block mb-1">SQL Round-Trips Fired</span>
          <span className={`text-2xl font-black ${lastQueries > 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
            {lastQueries} {lastQueries === 2 ? 'Queries (Batched!)' : 'Queries (N+1 Horror!)'}
          </span>
        </div>
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
          {lastQueries === 2
            ? 'SELECT * FROM posts LIMIT 50;\nSELECT * FROM users WHERE id = ANY($1);'
            : 'SELECT * FROM posts LIMIT 50;\n+ 50 separate SELECT * FROM users WHERE id = ? 🔥'}
        </div>
      </div>
    </div>
  );
};

// 3. PROTOBUF & HTTP/2 STAGE
const ProtobufStreamStage: React.FC = () => {
  const [streamCount, setStreamCount] = useState(4);
  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-amber-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-sm tracking-wide uppercase">
          <Zap className="w-4 h-4" /> Interactive Architecture Object: HTTP/2 Multiplexed Protobuf
        </div>
        <button
          onClick={() => {
            sounds.playSwitch();
            setStreamCount((c) => (c >= 8 ? 2 : c + 2));
          }}
          className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          Add Concurrent RPC Streams ({streamCount})
        </button>
      </div>
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
        <div className="text-slate-400">Single Persistent TCP/TLS Socket carrying {streamCount} interleaved streams:</div>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: streamCount }).map((_, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/40 text-amber-300">
              Stream #{idx * 2 + 1} (Protobuf)
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

// 4. AUTH & JWT STAGE
const AuthGatekeeperStage: React.FC = () => {
  const [alg, setAlg] = useState<'RS256' | 'none'>('RS256');
  const [tenantMatch, setTenantMatch] = useState(true);

  const isAllowed = alg === 'RS256' && tenantMatch;

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-emerald-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm tracking-wide uppercase">
          <ShieldCheck className="w-4 h-4" /> Interactive Architecture Object: Zero-Trust Token &amp; BOLA Gate
        </div>
        <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full font-bold ${isAllowed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
          {isAllowed ? '200 OK ADMITTED' : '401 / 404 BLOCKED'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            sounds.playClick();
            setAlg((a) => (a === 'RS256' ? 'none' : 'RS256'));
          }}
          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
        >
          Token alg: <span className={alg === 'RS256' ? 'text-emerald-400' : 'text-rose-400'}>{alg}</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setTenantMatch((m) => !m);
          }}
          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
        >
          Object Owner Match: <span className={tenantMatch ? 'text-emerald-400' : 'text-rose-400'}>{String(tenantMatch)}</span>
        </button>
      </div>

      <div className={`p-3 rounded-xl font-mono text-xs border ${isAllowed ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/30 border-rose-500/40 text-rose-200'}`}>
        {alg === 'none'
          ? '🚨 Rejected at Gateway: algorithm pinning (`algorithms: ["RS256"]`) defeated alg:none forgery!'
          : !tenantMatch
          ? '🕵️ Rejected by BOLA Guard: User is authenticated, but `invoice.tenantId !== req.user.tenantId`!'
          : '✅ Signature verified against JWKS + tenant ownership confirmed.'}
      </div>
    </div>
  );
};

// 5. RATE LIMIT & CIRCUIT BREAKER STAGE
const GatewayResiliencyStage: React.FC = () => {
  const [tokens, setTokens] = useState(5);

  const sendRequest = () => {
    if (tokens > 0) {
      sounds.playClick();
      setTokens((t) => t - 1);
    } else {
      sounds.playError();
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-950/90 border border-violet-500/30 shadow-2xl space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-violet-400 font-bold text-sm tracking-wide uppercase">
          <Gauge className="w-4 h-4" /> Interactive Architecture Object: Token Bucket Jar
        </div>
        <span className="text-xs font-mono text-violet-300">{tokens} / 5 tokens left</span>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={sendRequest}
          className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          Send API Request
        </button>
        <button
          onClick={() => {
            sounds.playSuccess();
            setTokens(5);
          }}
          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
        >
          Refill Bucket
        </button>
      </div>

      <div className={`p-3 rounded-xl font-mono text-xs border ${tokens > 0 ? 'bg-slate-900 border-slate-800 text-emerald-300' : 'bg-rose-950/40 border-rose-500/40 text-rose-300'}`}>
        {tokens > 0
          ? `200 OK • RateLimit-Remaining: ${tokens}`
          : '429 Too Many Requests • Retry-After: 3s (Downstream DB protected!)'}
      </div>
    </div>
  );
};

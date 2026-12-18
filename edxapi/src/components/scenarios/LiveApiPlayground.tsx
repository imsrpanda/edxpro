import React, { useState, useEffect } from 'react';
import {
  Globe,
  GitBranch,
  Binary,
  ShieldCheck,
  Gauge,
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LiveApiPlaygroundProps {
  type?: 'rest' | 'graphql' | 'protobuf' | 'jwt' | 'rate-limit';
}

export const LiveApiPlayground: React.FC<LiveApiPlaygroundProps> = ({ type = 'rest' }) => {
  if (type === 'graphql') return <GraphqlPlayground />;
  if (type === 'protobuf') return <ProtobufPlayground />;
  if (type === 'jwt') return <JwtSecurityPlayground />;
  if (type === 'rate-limit') return <RateLimitBreakerPlayground />;
  return <RestSimulatorPlayground />;
};

// =========================================================
// 1. REST SIMULATOR (METHODS, IDEMPOTENCY & ETAG)
// =========================================================
const RestSimulatorPlayground: React.FC = () => {
  const [method, setMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('POST');
  const [useIdempotencyKey, setUseIdempotencyKey] = useState(true);
  const [clientEtag, setClientEtag] = useState('"v42"');
  const [logs, setLogs] = useState<string[]>([]);
  const [ordersCount, setOrdersCount] = useState(0);

  const sendBurst = (count: number) => {
    const nextLogs: string[] = [];
    let created = ordersCount;
    for (let i = 1; i <= count; i++) {
      if (method === 'GET') {
        if (clientEtag === '"v42"') {
          nextLogs.push(`[Req #${i}] GET /v1/menu (If-None-Match: "v42") -> 304 Not Modified (0 bytes!)`);
        } else {
          nextLogs.push(`[Req #${i}] GET /v1/menu -> 200 OK (ETag: "v42", 14.2 KB)`);
        }
      } else if (method === 'POST') {
        if (useIdempotencyKey) {
          if (created === 0) {
            created = 1;
            nextLogs.push(`[Req #${i}] POST /v1/orders (Idempotency-Key: k_99) -> 201 Created (Order #1)`);
          } else {
            nextLogs.push(`[Req #${i}] POST /v1/orders (Idempotency-Key: k_99) -> 200 OK (Idempotent-Replayed: true)`);
          }
        } else {
          created += 1;
          nextLogs.push(`[Req #${i}] POST /v1/orders (NO KEY!) -> 201 Created (Duplicate Order #${created} 😱)`);
        }
      } else if (method === 'PUT') {
        created = 1;
        nextLogs.push(`[Req #${i}] PUT /v1/orders/ord_1 -> 200 OK (Idempotent full replacement)`);
      } else {
        created = 0;
        nextLogs.push(
          i === 1
            ? `[Req #${i}] DELETE /v1/orders/ord_1 -> 204 No Content`
            : `[Req #${i}] DELETE /v1/orders/ord_1 -> 404 Not Found (State unchanged)`
        );
      }
    }
    setOrdersCount(created);
    setLogs((prev) => [...nextLogs, ...prev].slice(0, 12));
    if (method === 'POST' && !useIdempotencyKey && count > 1) {
      sounds.playError();
    } else {
      sounds.playSuccess();
    }
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-cyan-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Globe className="w-5 h-5 text-cyan-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: REST Verbs, Idempotency &amp; 304 Caching
          </h3>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
          Active Orders in DB: {ordersCount}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(['GET', 'POST', 'PUT', 'DELETE'] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              sounds.playClick();
              setMethod(m);
            }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer transition-all ${
              method === m
                ? 'bg-cyan-600 border-cyan-400 text-white'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {m}
          </button>
        ))}

        {method === 'POST' && (
          <button
            onClick={() => {
              sounds.playSwitch();
              setUseIdempotencyKey((v) => !v);
            }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
              useIdempotencyKey
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-rose-500/20 border-rose-500/40 text-rose-300'
            }`}
          >
            Idempotency-Key: {useIdempotencyKey ? 'ATTACHED' : 'MISSING'}
          </button>
        )}

        {method === 'GET' && (
          <button
            onClick={() => {
              sounds.playSwitch();
              setClientEtag((e) => (e === '"v42"' ? '"v41"' : '"v42"'));
            }}
            className="px-3 py-1.5 rounded-xl font-mono text-xs font-bold border border-purple-500/40 bg-purple-500/20 text-purple-300 cursor-pointer"
          >
            If-None-Match: {clientEtag} (Server is "v42")
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => sendBurst(1)}
          className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" /> Send 1 Request
        </button>
        <button
          onClick={() => sendBurst(3)}
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Zap className="w-3.5 h-3.5" /> Simulate 3x Wi-Fi Retry Storm
        </button>
        <button
          onClick={() => {
            sounds.playClick();
            setOrdersCount(0);
            setLogs([]);
          }}
          className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
          title="Reset Lab"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5 min-h-[140px] max-h-[220px] overflow-y-auto">
        {logs.length === 0 ? (
          <span className="text-slate-500 italic">Click "Simulate 3x Wi-Fi Retry Storm" to inspect HTTP method behavior...</span>
        ) : (
          logs.map((line, i) => (
            <div key={i} className={line.includes('😱') ? 'text-rose-400' : 'text-cyan-300'}>
              {line}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// =========================================================
// 2. GRAPHQL QUERY SHAPE + DATALOADER LAB
// =========================================================
const GraphqlPlayground: React.FC = () => {
  const [includeBio, setIncludeBio] = useState(false);
  const [includePosts, setIncludePosts] = useState(true);
  const [useDataLoader, setUseDataLoader] = useState(true);
  const [postCount, setPostCount] = useState(25);

  const sqlQueries = includePosts ? (useDataLoader ? 2 : 1 + postCount) : 1;
  const payloadKb = (0.2 + (includeBio ? 0.8 : 0) + (includePosts ? postCount * 0.15 : 0)).toFixed(1);

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-fuchsia-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-fuchsia-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: GraphQL Field Selection &amp; DataLoader Batching
          </h3>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/40">
          {payloadKb} KB Response
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="text-xs font-bold text-slate-300">Toggle Query Fields &amp; Resolver Strategy:</div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => { sounds.playClick(); setIncludeBio((v) => !v); }}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${includeBio ? 'bg-fuchsia-600/30 border-fuchsia-400 text-fuchsia-200' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
            >
              bio: {includeBio ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => { sounds.playClick(); setIncludePosts((v) => !v); }}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${includePosts ? 'bg-fuchsia-600/30 border-fuchsia-400 text-fuchsia-200' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
            >
              posts.author: {includePosts ? 'ON' : 'OFF'}
            </button>
            <button
              onClick={() => { sounds.playSwitch(); setUseDataLoader((v) => !v); }}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${useDataLoader ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
            >
              DataLoader: {useDataLoader ? 'ON' : 'OFF'}
            </button>
          </div>

          <div>
            <label className="text-xs font-mono text-slate-400 block mb-1">Posts Limit: {postCount}</label>
            <input
              type="range"
              min={5}
              max={100}
              step={5}
              value={postCount}
              onChange={(e) => setPostCount(Number(e.target.value))}
              className="w-full accent-fuchsia-500"
            />
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
          <div className="text-slate-400">Generated GraphQL Query:</div>
          <pre className="text-fuchsia-300 leading-relaxed">{`query Feed {
  posts(first: ${postCount}) {
    title${includePosts ? `\n    author { name${includeBio ? ' bio' : ''} }` : ''}
  }
}`}</pre>
          <div className={`pt-2 border-t border-slate-800 font-bold ${sqlQueries > 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
            SQL Queries Executed: {sqlQueries} {sqlQueries > 5 ? '🚨 N+1 Storm!' : '✅ Batched cleanly'}
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 3. PROTOBUF VS JSON WIRE LAB
// =========================================================
const ProtobufPlayground: React.FC = () => {
  const [userId, setUserId] = useState(42);
  const [message, setMessage] = useState('Hello gRPC!');
  const [isPremium, setIsPremium] = useState(true);

  const jsonPayload = JSON.stringify({
    user_identifier: userId,
    status_message: message,
    is_premium_subscriber: isPremium,
  });

  const encoder = new TextEncoder();
  const jsonBytes = Array.from(encoder.encode(jsonPayload));

  // Simulated Protobuf wire encoding (Tag 1 varint + Tag 2 length-delimited string + Tag 3 varint bool)
  const encodeVarint = (n: number): number[] => {
    const out: number[] = [];
    let v = Math.max(0, Math.floor(n));
    while (v >= 0x80) {
      out.push((v & 0x7f) | 0x80);
      v >>= 7;
    }
    out.push(v);
    return out;
  };

  const msgBytes = Array.from(encoder.encode(message));
  const protoBytes: number[] = [
    0x08, ...encodeVarint(userId),
    0x12, ...encodeVarint(msgBytes.length), ...msgBytes,
    0x18, isPremium ? 0x01 : 0x00,
  ];
  const hexDump = protoBytes.map((b) => b.toString(16).padStart(2, '0')).join(' ');
  const savings = Math.max(0, Math.round((1 - protoBytes.length / jsonBytes.length) * 100));

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-amber-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Binary className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: JSON Text vs Protobuf Binary Wire Packer
          </h3>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
          {savings}% Smaller on Wire
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="text-xs font-mono text-slate-400 block mb-1">user_identifier (int64 = #1)</label>
          <input
            type="number"
            value={userId}
            onChange={(e) => setUserId(Number(e.target.value) || 0)}
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs"
          />
        </div>
        <div>
          <label className="text-xs font-mono text-slate-400 block mb-1">status_message (string = #2)</label>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono text-xs"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={() => { sounds.playClick(); setIsPremium((v) => !v); }}
            className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-amber-500/40 text-amber-300 font-mono text-xs font-bold cursor-pointer"
          >
            is_premium (#3): {String(isPremium)}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <div className="flex justify-between text-slate-400">
            <span>UTF-8 JSON Payload</span>
            <span className="text-rose-400 font-bold">{jsonBytes.length} Bytes</span>
          </div>
          <div className="text-slate-300 break-all">{jsonPayload}</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-2">
          <div className="flex justify-between text-amber-300">
            <span>Protobuf Binary Frame</span>
            <span className="text-emerald-400 font-bold">{protoBytes.length} Bytes</span>
          </div>
          <div className="text-amber-300 break-all">{hexDump}</div>
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 4. JWT SECURITY & ALGORITHM PINNING LAB
// =========================================================
const JwtSecurityPlayground: React.FC = () => {
  const [alg, setAlg] = useState<'RS256' | 'none'>('RS256');
  const [expired, setExpired] = useState(false);
  const [tamperedRole, setTamperedRole] = useState(false);

  const valid = alg === 'RS256' && !expired && !tamperedRole;

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: JWT Verification &amp; Forgery Simulator
          </h3>
        </div>
        <span className={`text-xs font-mono px-2.5 py-0.5 rounded-full font-bold ${valid ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
          {valid ? 'VERIFIED ✓' : '401 REJECTED ✗'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { sounds.playClick(); setAlg((a) => (a === 'RS256' ? 'none' : 'RS256')); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${alg === 'none' ? 'bg-rose-500/20 border-rose-400 text-rose-300' : 'bg-slate-950 border-slate-800 text-slate-300'}`}
        >
          Header alg: "{alg}"
        </button>
        <button
          onClick={() => { sounds.playClick(); setExpired((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${expired ? 'bg-rose-500/20 border-rose-400 text-rose-300' : 'bg-slate-950 border-slate-800 text-slate-300'}`}
        >
          exp Claim: {expired ? 'Expired (-5m)' : 'Valid (+10m)'}
        </button>
        <button
          onClick={() => { sounds.playClick(); setTamperedRole((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${tamperedRole ? 'bg-rose-500/20 border-rose-400 text-rose-300' : 'bg-slate-950 border-slate-800 text-slate-300'}`}
        >
          Edit role="admin" without re-signing: {String(tamperedRole)}
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
        <div className="text-cyan-300">Header (Base64URL): {JSON.stringify({ alg, typ: 'JWT', kid: 'key-2026-01' })}</div>
        <div className="text-purple-300">Payload (Base64URL): {JSON.stringify({ sub: 'usr_42', role: tamperedRole ? 'admin' : 'member', iss: 'https://auth.edxpro.in' })}</div>
        <div className={valid ? 'text-emerald-400' : 'text-rose-400'}>
          {alg === 'none'
            ? '🚨 Server pins algorithms:["RS256"] -> alg:none attack blocked!'
            : tamperedRole
            ? '🚨 Signature mismatch! Changing a single bit in Base64 payload invalidates RS256 signature.'
            : expired
            ? '⏰ Token expired! Client must silently rotate via HttpOnly Refresh Token.'
            : '✅ RS256 signature verified via JWKS public key; caller admitted.'}
        </div>
      </div>
    </div>
  );
};

// =========================================================
// 5. RATE LIMITER & CIRCUIT BREAKER LAB
// =========================================================
const RateLimitBreakerPlayground: React.FC = () => {
  const [capacity, setCapacity] = useState(8);
  const [tokens, setTokens] = useState(8);
  const [breakerState, setBreakerState] = useState<'CLOSED' | 'OPEN' | 'HALF-OPEN'>('CLOSED');
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setTokens((t) => Math.min(capacity, t + 1));
    }, 1000);
    return () => clearInterval(id);
  }, [capacity]);

  const sendBurst = (n: number) => {
    if (breakerState === 'OPEN') {
      sounds.playError();
      setLogs((prev) => [`⚡ Circuit OPEN: Failed fast in 0.4ms (Serving cached fallback!)`, ...prev].slice(0, 8));
      return;
    }

    let available = tokens;
    const entries: string[] = [];
    let rejected = false;
    for (let i = 0; i < n; i++) {
      if (available >= 1) {
        available -= 1;
        entries.push(`200 OK • RateLimit-Remaining: ${available}`);
      } else {
        rejected = true;
        entries.push(`429 Too Many Requests • Retry-After: 2s`);
      }
    }
    setTokens(available);
    setLogs((prev) => [...entries, ...prev].slice(0, 8));
    if (rejected) sounds.playError();
    else sounds.playClick();
  };

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-violet-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-violet-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Token Bucket (+1/s refill) &amp; Circuit Breaker
          </h3>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/40">
          Tokens: {tokens} / {capacity}
        </span>
      </div>

      <div className="w-full h-3 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
          style={{ width: `${(tokens / capacity) * 100}%` }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => sendBurst(1)}
          className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          Send 1 Req
        </button>
        <button
          onClick={() => sendBurst(5)}
          className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          ⚡ Burst 5 Reqs
        </button>
        <button
          onClick={() => {
            sounds.playSwitch();
            setBreakerState((s) => (s === 'CLOSED' ? 'OPEN' : s === 'OPEN' ? 'HALF-OPEN' : 'CLOSED'));
          }}
          className={`px-3.5 py-2 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
            breakerState === 'CLOSED'
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
              : breakerState === 'OPEN'
              ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
              : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
          }`}
        >
          Breaker: {breakerState}
        </button>
        <button
          onClick={() => setCapacity((c) => (c === 8 ? 12 : 8))}
          className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-300 cursor-pointer"
        >
          Max Burst: {capacity}
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1 min-h-[120px] max-h-[180px] overflow-y-auto">
        {logs.length === 0 ? (
          <span className="text-slate-500 italic">Click "Burst 5 Reqs" or toggle the Circuit Breaker state...</span>
        ) : (
          logs.map((l, i) => (
            <div key={i} className={l.includes('429') || l.includes('OPEN') ? 'text-rose-400' : 'text-emerald-300'}>
              {l}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

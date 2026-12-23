import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  FileJson2,
  ShieldAlert,
  Code2,
  Gauge,
  CheckCircle2,
  AlertTriangle,
  Play,
  ShieldCheck
} from 'lucide-react';
import { PlaygroundType } from '../../types';
import { sounds } from '../../utils/sound';

interface LiveApiTestPlaygroundProps {
  mode: PlaygroundType;
}

const httpEndpoints = [
  {
    id: 'post-order',
    method: 'POST',
    path: '/v1/orders',
    status: 201,
    ms: 142,
    body: '{\n  "id": "ord_9081",\n  "status": "pending",\n  "totalCents": 4900\n}',
    asserts: ['status == 201 Created', 'latency < 300ms', 'body.id matches /^ord_/', 'extracted orderId = "ord_9081"']
  },
  {
    id: 'get-missing',
    method: 'GET',
    path: '/v1/orders/ord_0000',
    status: 404,
    ms: 68,
    body: '{\n  "type": "https://api.edxpro.in/errors/not-found",\n  "title": "Order not found"\n}',
    asserts: ['status == 404 Not Found', 'content-type includes json', 'RFC 9457 error shape valid']
  },
  {
    id: 'dup-idem',
    method: 'POST',
    path: '/v1/payments (retry)',
    status: 200,
    ms: 41,
    body: '{\n  "paymentId": "pay_332",\n  "replayed": true\n}',
    asserts: ['Idempotency-Key matched', 'replayed == true (no double charge!)', 'status == 200 OK']
  }
];

const codeFirstSnippets = {
  playwright: {
    name: 'Playwright APIRequest',
    lang: 'TypeScript',
    code: `const res = await request.post('/v1/orders', { data: { sku: 'kb-1', qty: 1 } });
expect(res.status()).toBe(201);
expect(await res.json()).toMatchObject({ status: 'pending' });`
  },
  restassured: {
    name: 'REST Assured',
    lang: 'Java',
    code: `given().header("Authorization", "Bearer " + jwt)
  .when().get("/v1/orders/{id}", orderId)
  .then().statusCode(200).body("status", equalTo("pending"));`
  },
  pytest: {
    name: 'Pytest + httpx',
    lang: 'Python',
    code: `res = client.post("/v1/orders", json={"sku": "kb-1", "qty": 1})
assert res.status_code == 201
assert res.json()["status"] == "pending"`
  },
  pact: {
    name: 'Pact Consumer Contract',
    lang: 'TypeScript',
    code: `await provider
  .given('order 9081 exists')
  .uponReceiving('GET order 9081')
  .withRequest({ method: 'GET', path: '/v1/orders/ord_9081' })
  .willRespondWith({ status: 200, body: { id: like('ord_9081') } });`
  }
};

export const LiveApiTestPlayground: React.FC<LiveApiTestPlaygroundProps> = ({ mode }) => {
  // Mode 1: HTTP
  const [epId, setEpId] = useState('post-order');
  const [ranHttp, setRanHttp] = useState(true);

  // Mode 2: Schema
  const [driftType, setDriftType] = useState<'valid' | 'missing' | 'wrong-type' | 'extra'>('valid');

  // Mode 3: Security
  const [bolaGuard, setBolaGuard] = useState(true);
  const [hmacVerify, setHmacVerify] = useState(true);
  const [rateLimit, setRateLimit] = useState(true);

  // Mode 4: Code-First & Contracts
  const [fwKey, setFwKey] = useState<keyof typeof codeFirstSnippets>('playwright');

  // Mode 5: k6 Load
  const [vus, setVus] = useState(50);
  const [profile, setProfile] = useState<'load' | 'spike' | 'soak'>('load');

  const ep = httpEndpoints.find((e) => e.id === epId) || httpEndpoints[0];

  const schemaResult = {
    valid: { ok: true, msg: 'PASS: Response matches strict JSON Schema v2020-12 (0 violations).' },
    missing: { ok: false, msg: 'FAIL: Required field "totalCents" is missing — breaking change caught in CI!' },
    'wrong-type': { ok: false, msg: 'FAIL: "totalCents" expected integer, received string "49.00" — type drift caught!' },
    extra: { ok: false, msg: 'FAIL: Unexpected field "internalCostCents" blocked by additionalProperties: false!' }
  }[driftType];

  const secScore = (bolaGuard ? 1 : 0) + (hmacVerify ? 1 : 0) + (rateLimit ? 1 : 0);

  const mult = profile === 'spike' ? 1.85 : profile === 'soak' ? 1.25 : 1;
  const p95 = Math.round((85 + vus * 2.1) * mult);
  const p99 = Math.round(p95 * 1.48);
  const errPct = p95 > 400 ? ((p95 - 380) / 120).toFixed(2) : '0.02';
  const sloPass = p95 < 300;

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#04080d] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400">
          {mode === 'http' && <Globe className="w-4 h-4" />}
          {mode === 'schema' && <FileJson2 className="w-4 h-4" />}
          {mode === 'security' && <ShieldAlert className="w-4 h-4" />}
          {mode === 'contract' && <Code2 className="w-4 h-4" />}
          {mode === 'load' && <Gauge className="w-4 h-4" />}
          <span>
            Interactive Lab ·{' '}
            {mode === 'http'
              ? 'HTTP Assertion & Chaining Runner'
              : mode === 'schema'
              ? 'JSON Schema Drift Detector'
              : mode === 'security'
              ? 'RBAC, BOLA & Webhook Security Gate'
              : mode === 'contract'
              ? 'Code-First & Pact Comparator'
              : 'k6 Load & Threshold Simulator'}
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">live://edxapitest-sandbox</span>
      </div>

      {/* MODE 1: HTTP */}
      {mode === 'http' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {httpEndpoints.map((e) => (
              <button
                key={e.id}
                onClick={() => {
                  sounds.playClick();
                  setEpId(e.id);
                  setRanHttp(true);
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition ${
                  epId === e.id
                    ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                <span className="font-bold mr-1.5">{e.method}</span>
                {e.path}
              </button>
            ))}
            <button
              onClick={() => {
                sounds.playSuccess();
                setRanHttp(true);
              }}
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400"
            >
              <Play className="w-3 h-3" /> Send
            </button>
          </div>

          {ranHttp && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-800 bg-[#020509] p-3.5 space-y-2">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className={ep.status < 300 ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                    HTTP {ep.status}
                  </span>
                  <span className="text-slate-400">{ep.ms} ms</span>
                </div>
                <pre className="text-xs font-mono text-cyan-200 overflow-x-auto">{ep.body}</pre>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 space-y-1.5">
                <div className="text-[10px] font-mono text-slate-400 mb-1">AUTOMATED ASSERTIONS</div>
                {ep.asserts.map((a) => (
                  <div key={a} className="text-xs text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODE 2: SCHEMA */}
      {mode === 'schema' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'valid', label: 'Valid Payload' },
              { id: 'missing', label: 'Missing Field' },
              { id: 'wrong-type', label: 'Type Drift' },
              { id: 'extra', label: 'Extra Leak Field' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  sounds.playSwitch();
                  setDriftType(item.id as typeof driftType);
                }}
                className={`p-3 rounded-xl border text-xs font-semibold transition ${
                  driftType === item.id
                    ? item.id === 'valid'
                      ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                      : 'border-rose-500/60 bg-rose-500/15 text-rose-200'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className={`rounded-xl border p-4 text-xs flex items-start gap-2 ${
              schemaResult.ok
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
            }`}
          >
            {schemaResult.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span className="font-medium leading-relaxed">{schemaResult.msg}</span>
          </div>
        </div>
      )}

      {/* MODE 3: SECURITY */}
      {mode === 'security' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: 'BOLA / Tenant Check', desc: 'Block Tenant A reading Tenant B ID', active: bolaGuard, toggle: () => setBolaGuard((v) => !v) },
              { label: 'HMAC Webhook Verify', desc: 'Reject tampered/replayed payloads', active: hmacVerify, toggle: () => setHmacVerify((v) => !v) },
              { label: 'Rate Limit (429)', desc: 'Throttle bursts + return Retry-After', active: rateLimit, toggle: () => setRateLimit((v) => !v) }
            ].map((d) => (
              <button
                key={d.label}
                onClick={() => {
                  sounds.playSwitch();
                  d.toggle();
                }}
                className={`rounded-xl border p-3.5 text-left transition ${
                  d.active ? 'border-emerald-500/50 bg-emerald-500/10' : 'border-rose-500/40 bg-rose-500/10'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  <span>{d.label}</span>
                  <span className={`font-mono text-[10px] ${d.active ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {d.active ? 'PASS' : 'VULN'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 mt-1">{d.desc}</p>
              </button>
            ))}
          </div>
          <div className={`rounded-xl border p-3.5 text-xs flex items-center gap-2 ${secScore === 3 ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-amber-500/40 bg-amber-500/10 text-amber-200'}`}>
            {secScore === 3 ? <ShieldCheck className="w-4 h-4 shrink-0" /> : <ShieldAlert className="w-4 h-4 shrink-0" />}
            <span>Security gate score: <strong>{secScore}/3</strong> checks passing {secScore === 3 ? '— safe to release!' : '— fix exposed controls before deploy.'}</span>
          </div>
        </div>
      )}

      {/* MODE 4: CODE-FIRST & CONTRACT */}
      {mode === 'contract' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {(Object.keys(codeFirstSnippets) as Array<keyof typeof codeFirstSnippets>).map((k) => (
              <button
                key={k}
                onClick={() => {
                  sounds.playClick();
                  setFwKey(k);
                }}
                className={`p-2.5 rounded-xl border text-left transition ${
                  fwKey === k
                    ? 'border-cyan-500/60 bg-cyan-500/15 text-white'
                    : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white'
                }`}
              >
                <div className="text-xs font-bold">{codeFirstSnippets[k].name}</div>
                <div className="text-[10px] font-mono text-slate-400">{codeFirstSnippets[k].lang}</div>
              </button>
            ))}
          </div>
          <pre className="rounded-xl bg-[#020509] border border-slate-800 p-4 text-xs font-mono text-cyan-200 overflow-x-auto">
            <code>{codeFirstSnippets[fwKey].code}</code>
          </pre>
        </div>
      )}

      {/* MODE 5: K6 LOAD */}
      {mode === 'load' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="text-slate-300">Virtual Users (VUs):</span>
              <input
                type="range"
                min={10}
                max={200}
                step={10}
                value={vus}
                onChange={(e) => setVus(Number(e.target.value))}
                className="accent-cyan-500"
              />
              <span className="font-mono text-cyan-400 font-bold w-10">{vus}</span>
            </div>
            <div className="flex gap-1.5">
              {(['load', 'spike', 'soak'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    sounds.playSwitch();
                    setProfile(p);
                  }}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono uppercase ${
                    profile === p
                      ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-200'
                      : 'border-slate-800 bg-slate-950 text-slate-400'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
              <div className="text-[10px] font-mono text-slate-500">p95 LATENCY</div>
              <div className={`text-lg font-mono font-bold ${sloPass ? 'text-emerald-400' : 'text-rose-400'}`}>{p95}ms</div>
            </div>
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
              <div className="text-[10px] font-mono text-slate-500">p99 LATENCY</div>
              <div className="text-lg font-mono font-bold text-amber-300">{p99}ms</div>
            </div>
            <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-3">
              <div className="text-[10px] font-mono text-slate-500">ERROR RATE</div>
              <div className={`text-lg font-mono font-bold ${Number(errPct) < 1 ? 'text-emerald-400' : 'text-rose-400'}`}>{errPct}%</div>
            </div>
          </div>
          <div className="text-xs text-slate-300">
            <motion.span key={sloPass ? 'pass' : 'fail'} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }}>
              Threshold <code className="text-cyan-300">p(95) &lt; 300ms</code>:{' '}
              <strong className={sloPass ? 'text-emerald-400' : 'text-rose-400'}>
                {sloPass ? 'PASS — CI Gate Green' : 'FAIL — Breached SLO under load!'}
              </strong>
            </motion.span>
          </div>
        </div>
      )}
    </div>
  );
};

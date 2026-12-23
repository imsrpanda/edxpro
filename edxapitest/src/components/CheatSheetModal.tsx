import React, { useState, useEffect, useRef } from 'react';
import { X, Copy, Check, Network } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'HTTP, Clients & CLI Runs',
    items: [
      { cmd: '200 / 201 / 204 | 400 / 401 / 403 / 404 / 409 / 422 / 429', desc: 'Assert exact HTTP semantics — never just "not 500"' },
      { cmd: 'bru run --env staging --reporter-junit report.xml', desc: 'Run Git-friendly Bruno collections in CI' },
      { cmd: 'newman run suite.json -e prod.json -d rows.csv', desc: 'Run Postman data-driven iterations headless' },
      { cmd: 'Idempotency-Key: uuid-v4 on POST payments', desc: 'Verify duplicate retries never double-charge' }
    ]
  },
  {
    title: 'Schema, Auth & Security Probes',
    items: [
      { cmd: 'additionalProperties: false + required: [...]', desc: 'Catch breaking JSON field drift immediately' },
      { cmd: 'Tenant A token -> GET /orders/{tenantB_id} => 403/404', desc: 'Verify BOLA / IDOR protection across users' },
      { cmd: 'HMAC-SHA256(timestamp + "." + raw_body, secret)', desc: 'Verify webhook signature + replay window (<5 min)' },
      { cmd: 'Burst N+1 reqs -> expect 429 + Retry-After', desc: 'Confirm rate-limit enforcement & headers' }
    ]
  },
  {
    title: 'Code-First, Mocks & Pact',
    items: [
      { cmd: 'await request.post("/orders", { data })', desc: 'Playwright APIRequestContext — zero browser needed' },
      { cmd: 'given().header("Authorization", jwt).when().get()', desc: 'REST Assured fluent Java API suites' },
      { cmd: 'WireMock / MSW / Prism stub server', desc: 'Isolate flaky third-party dependencies in CI' },
      { cmd: 'Pact: Consumer Contract -> Provider Verify', desc: 'Prevent microservice schema breakages pre-deploy' }
    ]
  },
  {
    title: 'k6 Load, CI & Observability',
    items: [
      { cmd: 'thresholds: { http_req_duration: ["p(95)<300"] }', desc: 'Fail CI automatically on latency regressions' },
      { cmd: 'k6 run --vus 50 --duration 2m load.js', desc: 'Validate p95/p99 latency & error rate under load' },
      { cmd: 'traceparent: 00-<traceId>-<spanId>-01', desc: 'Correlate failing API tests straight to OTel traces' },
      { cmd: 'if: always() -> upload JUnit + k6 summary', desc: 'Preserve reports on every failed CI gate' }
    ]
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sounds.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isOpen) return null;

  const copy = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      sounds.playSuccess();
      setCopiedCmd(cmd);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedCmd(null);
        copyTimerRef.current = null;
      }, 1500);
    } catch {
      sounds.playError();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={() => {
        sounds.playClick();
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="api-cheatsheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[85vh] bg-[#090f17] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-2.5">
            <Network className="w-5 h-5 text-cyan-400" />
            <div>
              <h2 id="api-cheatsheet-title" className="text-base font-bold text-white">
                API Testing, Contracts &amp; k6 Cheat Sheet
              </h2>
              <p className="text-xs text-slate-400">Click any pattern to copy directly to clipboard</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close cheat sheet"
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((sec) => (
            <div
              key={sec.title}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 space-y-3"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    type="button"
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-cyan-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-sky-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">{item.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

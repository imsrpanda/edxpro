import React, { useState } from 'react';
import { X, Copy, Check, Sparkles, Globe, GitBranch, ShieldCheck, Layers } from 'lucide-react';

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
      title: 'HTTP Status & REST Essentials',
      icon: Globe,
      items: [
        { label: 'Status Codes & 202 Async Jobs', code: `201 Created + Location | 202 Accepted + Location\n204 No Content | 304 Not Modified | 401 vs 403\n409 Conflict | 413 Payload Too Large | 422 Rules` },
        { label: 'Idempotency + ETag + RFC 9457', code: `Idempotency-Key: 9b1deb4d | If-Match: "v42" -> 412\nContent-Type: application/problem+json` },
      ]
    },
    {
      title: 'GraphQL, gRPC & AI Streams',
      icon: GitBranch,
      items: [
        { label: 'DataLoader & gRPC Deadlines', code: `return keys.map(id => byId.get(id) ?? null);\nclient.Charge(req, { deadline }, cb);` },
        { label: 'AI Agent SSE / JSONL + Error Hints', code: `Content-Type: text/event-stream (Last-Event-ID)\n422 Hint: { field: "currency", hint: "Use ISO-4217 e.g. USD" }` },
      ]
    },
    {
      title: 'Auth, OAuth 2.1 & BOLA Defense',
      icon: ShieldCheck,
      items: [
        { label: 'Hardened JWT Verify', code: `jwtVerify(token, JWKS, {\n  algorithms: ['RS256'],\n  issuer: 'https://auth.edxpro.in',\n  audience: 'https://api.edxpro.in'\n});` },
        { label: 'Tenant-Scoped BOLA Guard', code: `SELECT * FROM invoices\nWHERE id = $1 AND tenant_id = $2;` },
      ]
    },
    {
      title: 'Edge CORS, OpenAPI 3.2 & AsyncAPI',
      icon: Layers,
      items: [
        { label: 'CORS Preflight + RateLimit + Sunset', code: `Access-Control-Allow-Headers: Authorization, Idempotency-Key\nAccess-Control-Max-Age: 86400 | Retry-After: 12\nSunset: Wed, 01 Jul 2027 00:00:00 GMT` },
        { label: 'OpenAPI 3.2 QUERY & itemSchema + Pact', code: `openapi: 3.2.0 | query: { ... } | itemSchema: { ... }\n+ AsyncAPI 3.0 (Kafka/WS) + oasdiff + Pact CI` },
      ]
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-slate-950 border border-cyan-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              API Architecture &amp; Protocol Cheatsheet
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar">
          {cheatSections.map((sec, secIdx) => {
            const Icon = sec.icon;
            return (
              <div key={sec.title} className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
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
                        <pre className="p-2.5 rounded-lg bg-slate-950 text-[11px] font-mono text-cyan-300 overflow-x-auto custom-scrollbar">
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

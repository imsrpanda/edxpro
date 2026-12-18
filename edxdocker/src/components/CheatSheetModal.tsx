import React, { useState } from 'react';
import { X, Copy, Check, Sparkles, Box, Layers, Network, ShieldCheck } from 'lucide-react';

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
      title: 'CLI Lifecycle, Isolation & PID 1',
      icon: Box,
      items: [
        { label: 'Essential CLI & Resource Limits', code: `docker run -d --name api --init --memory=512m --pids-limit=256 app:1.0\ndocker exec -it api sh | docker logs -f api | docker system prune -f` },
        { label: 'Clean PID 1 Signal Setup', code: `ENTRYPOINT ["/sbin/tini", "--"]\nCMD ["node", "dist/server.js"]` },
      ]
    },
    {
      title: 'BuildKit, Registry & Multi-Arch',
      icon: Layers,
      items: [
        { label: 'Secret & Cache Mounts', code: `RUN --mount=type=cache,target=/root/.npm \\\n    --mount=type=secret,id=npmrc,target=/root/.npmrc \\\n    npm ci --omit=dev` },
        { label: 'GHCR Push + Remote CI Cache', code: `docker buildx build --platform linux/amd64,linux/arm64 \\\n  --cache-from type=gha --cache-to type=gha,mode=max \\\n  -t ghcr.io/org/app:sha-8f3c1a2 --push .` },
      ]
    },
    {
      title: 'Networking & Compose Readiness',
      icon: Network,
      items: [
        { label: 'UFW-Safe Host Port & Debug Sidecar', code: `docker run -d -p 127.0.0.1:5432:5432 postgres:17\ndocker run --rm -it --network container:api nicolaka/netshoot` },
        { label: 'Compose service_healthy Gate', code: `depends_on:\n  db:\n    condition: service_healthy` },
      ]
    },
    {
      title: 'Hardening & CVE Scanning',
      icon: ShieldCheck,
      items: [
        { label: 'Zero-Trust Runtime Flags', code: `user: "10001:10001"\ncap_drop: [ALL]\nread_only: true\ntmpfs: ["/tmp:rw,noexec,nosuid,size=64m"]\nsecurity_opt: ["no-new-privileges:true"]` },
        { label: 'Trivy CI Security Gate', code: `trivy image --exit-code 1 --severity CRITICAL,HIGH --ignore-unfixed org/app:1.0` },
      ]
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-slate-950 border border-sky-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-sky-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              Docker, OCI &amp; Container Hardening Cheatsheet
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
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-400">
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
                            title="Copy Snippet"
                          >
                            {copiedIndex === globalIdx ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <pre className="p-2.5 rounded-lg bg-slate-950 text-[11px] font-mono text-sky-300 overflow-x-auto custom-scrollbar">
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

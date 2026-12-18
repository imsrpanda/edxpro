import React, { useState } from 'react';
import { X, Copy, Check, Workflow } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'GitHub Actions Triggers & Concurrency',
    items: [
      { cmd: "paths-ignore: ['**.md', 'docs/**']", desc: 'Skip CI on documentation-only commits' },
      { cmd: 'cancel-in-progress: true', desc: 'Kill stale PR runs on new push (false for prod!)' },
      { cmd: 'if: failure()', desc: 'Upload Playwright traces/logs when tests crash' },
      { cmd: 'echo "sha=${GITHUB_SHA::7}" >> "$GITHUB_OUTPUT"', desc: 'Pass job output variables cleanly' }
    ]
  },
  {
    title: 'OIDC & Supply-Chain Hardening',
    items: [
      { cmd: 'permissions: { id-token: write, contents: read }', desc: 'Mint OIDC JWT with least-privilege token' },
      { cmd: 'repo:org/app:environment:production', desc: 'Exact OIDC sub claim for prod environments' },
      { cmd: 'uses: actions/checkout@<40-char-sha>', desc: 'Pin third-party actions to immutable SHAs' },
      { cmd: 'gh attestation verify oci://ghcr.io/org/app@sha256:...', desc: 'Verify SLSA build provenance' }
    ]
  },
  {
    title: 'Caching & Reusable Pipelines',
    items: [
      { cmd: 'cache-from: type=gha / cache-to: type=gha,mode=max', desc: 'Cache all Docker multi-stage layers' },
      { cmd: 'uses: org/ci/.github/workflows/cd.yml@v2', desc: 'Call org-wide reusable workflow_call' },
      { cmd: 'shell: bash', desc: 'Required on every run: step inside composite actions' }
    ]
  },
  {
    title: 'ArgoCD & GitOps CLI',
    items: [
      { cmd: 'argocd app diff my-app', desc: 'Preview live cluster vs Git manifest diff' },
      { cmd: 'argocd app sync my-app --prune', desc: 'Sync Git state and remove deleted manifests' },
      { cmd: 'argocd.argoproj.io/hook: PreSync', desc: 'Run DB migration Job before pods roll' },
      { cmd: 'kubectl argo rollouts get rollout checkout-api -w', desc: 'Watch live Canary traffic steps' }
    ]
  }
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  if (!isOpen) return null;

  const copy = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    sounds.playSuccess();
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#090b14] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <Workflow className="w-5 h-5 text-indigo-400" />
            <div>
              <h2 className="text-base font-bold text-white">CI/CD &amp; GitOps Production Cheat Sheet</h2>
              <p className="text-xs text-slate-400">Click any snippet to copy directly to clipboard</p>
            </div>
          </div>
          <button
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-indigo-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-cyan-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-indigo-400 shrink-0" />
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

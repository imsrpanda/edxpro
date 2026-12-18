import React, { useState } from 'react';
import {
  Workflow,
  Layers,
  ShieldCheck,
  Tag,
  GitBranch,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LiveCicdPlaygroundProps {
  mode: 'triggers' | 'reusable' | 'oidc' | 'release' | 'gitops';
}

export const LiveCicdPlayground: React.FC<LiveCicdPlaygroundProps> = ({ mode }) => {
  if (mode === 'triggers') return <TriggersLab />;
  if (mode === 'reusable') return <CacheReusableLab />;
  if (mode === 'oidc') return <OidcTrustLab />;
  if (mode === 'release') return <SemverReleaseLab />;
  return <GitOpsCanaryLab />;
};

/* 1. TRIGGERS & CONCURRENCY LAB */
const TriggersLab: React.FC = () => {
  const [changedFile, setChangedFile] = useState<'README.md' | 'src/server.ts'>('README.md');
  const [pathsIgnore, setPathsIgnore] = useState(true);
  const [cancelInProgress, setCancelInProgress] = useState(true);
  const [log, setLog] = useState('Push a simulated commit to see runner minutes & concurrency behavior.');

  const simulatePush = () => {
    if (changedFile === 'README.md' && pathsIgnore) {
      sounds.playSuccess();
      setLog('SKIPPED: `paths-ignore: ["**.md"]` matched README.md -> 0 runner minutes used!');
      return;
    }
    if (cancelInProgress) {
      sounds.playSuccess();
      setLog(`RUNNING (${changedFile}): Older PR commit #1 & #2 cancelled immediately! Only latest commit runs.`);
    } else {
      sounds.playError();
      setLog(`STAMPEDE (${changedFile}): 3 commits running in parallel -> racing to deploy out-of-order!`);
    }
  };

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-[#070811] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Workflow className="w-4 h-4 text-indigo-400" />
        <h4 className="text-sm font-bold text-white">Interactive Trigger, Path Filter &amp; Concurrency Lab</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => {
            sounds.playSwitch();
            setChangedFile((f) => (f === 'README.md' ? 'src/server.ts' : 'README.md'));
          }}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left text-xs text-slate-200 hover:border-indigo-400"
        >
          Changed file: <span className="font-mono text-cyan-300">{changedFile}</span>
        </button>

        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>paths-ignore: [&apos;**.md&apos;]</span>
          <input
            type="checkbox"
            checked={pathsIgnore}
            onChange={() => {
              sounds.playClick();
              setPathsIgnore(!pathsIgnore);
            }}
            className="accent-indigo-500"
          />
        </label>

        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>cancel-in-progress</span>
          <input
            type="checkbox"
            checked={cancelInProgress}
            onChange={() => {
              sounds.playClick();
              setCancelInProgress(!cancelInProgress);
            }}
            className="accent-indigo-500"
          />
        </label>
      </div>

      <button
        onClick={simulatePush}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 text-white font-semibold text-xs hover:bg-indigo-400 transition"
      >
        <Play className="w-3.5 h-3.5" /> Simulate 3 Rapid PR Commits
      </button>

      <div className="rounded-xl bg-[#04050a] border border-slate-800 p-3 font-mono text-xs text-cyan-300">
        {log}
      </div>
    </div>
  );
};

/* 2. REUSABLE & CACHE LAB */
const CacheReusableLab: React.FC = () => {
  const [depCache, setDepCache] = useState(false);
  const [buildkitCache, setBuildkitCache] = useState(false);

  const installSec = depCache ? 14 : 185;
  const dockerSec = buildkitCache ? 28 : 395;
  const totalSec = installSec + dockerSec;

  return (
    <div className="rounded-2xl border border-violet-500/30 bg-[#070811] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Layers className="w-4 h-4 text-violet-400" />
        <h4 className="text-sm font-bold text-white">Interactive Lockfile &amp; BuildKit Cache Simulator</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>setup-node cache: &apos;pnpm&apos;</span>
          <input
            type="checkbox"
            checked={depCache}
            onChange={() => {
              sounds.playClick();
              setDepCache(!depCache);
            }}
            className="accent-violet-500"
          />
        </label>

        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>docker cache-to: type=gha,mode=max</span>
          <input
            type="checkbox"
            checked={buildkitCache}
            onChange={() => {
              sounds.playClick();
              setBuildkitCache(!buildkitCache);
            }}
            className="accent-violet-500"
          />
        </label>
      </div>

      <div className="rounded-xl bg-[#04050a] border border-slate-800 p-4 space-y-2 font-mono text-xs">
        <div className="flex justify-between text-slate-300">
          <span>Install Dependencies:</span>
          <span className={depCache ? 'text-emerald-400' : 'text-amber-300'}>{installSec}s</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>Multi-Stage Docker Build:</span>
          <span className={buildkitCache ? 'text-emerald-400' : 'text-amber-300'}>{dockerSec}s</span>
        </div>
        <div className="border-t border-slate-800 pt-2 flex justify-between font-bold text-white">
          <span>Total Pipeline Duration:</span>
          <span className={totalSec < 60 ? 'text-emerald-400' : 'text-rose-400'}>
            {Math.floor(totalSec / 60)}m {totalSec % 60}s
          </span>
        </div>
      </div>
    </div>
  );
};

/* 3. OIDC TRUST POLICY LAB */
const OidcTrustLab: React.FC = () => {
  const [idTokenWrite, setIdTokenWrite] = useState(true);
  const [trustPolicy, setTrustPolicy] = useState<'wildcard' | 'exact'>('wildcard');
  const [caller, setCaller] = useState<'prod-main' | 'rogue-sandbox-repo'>('rogue-sandbox-repo');
  const [result, setResult] = useState('Test assuming the AWS Production IAM Role via OIDC STS.');

  const testAssumeRole = () => {
    if (!idTokenWrite) {
      sounds.playError();
      setResult('DENIED: Missing `permissions: id-token: write` — runner cannot mint GitHub OIDC JWT.');
      return;
    }
    if (caller === 'rogue-sandbox-repo' && trustPolicy === 'wildcard') {
      sounds.playError();
      setResult('BREACH: `repo:acme/*` wildcard matched `acme/test-sandbox` -> rogue repo assumed PROD IAM role!');
      return;
    }
    if (caller === 'rogue-sandbox-repo' && trustPolicy === 'exact') {
      sounds.playSuccess();
      setResult('BLOCKED SAFELY: Exact trust policy rejected `acme/test-sandbox` (sub mismatch)!');
      return;
    }
    sounds.playSuccess();
    setResult('STS ISSUED (15m): Verified `repo:acme/orders-api:environment:production` with zero static secrets!');
  };

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#070811] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <h4 className="text-sm font-bold text-white">Interactive OIDC JWT &amp; IAM Trust Policy Lab</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>id-token: write</span>
          <input
            type="checkbox"
            checked={idTokenWrite}
            onChange={() => {
              sounds.playClick();
              setIdTokenWrite(!idTokenWrite);
            }}
            className="accent-emerald-500"
          />
        </label>

        <button
          onClick={() => {
            sounds.playSwitch();
            setTrustPolicy((p) => (p === 'wildcard' ? 'exact' : 'wildcard'));
          }}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left text-xs text-slate-200 hover:border-emerald-400"
        >
          Trust `sub`:{' '}
          <span className="font-mono text-amber-300">
            {trustPolicy === 'wildcard' ? 'repo:acme/*' : 'repo:acme/orders-api:env:prod'}
          </span>
        </button>

        <button
          onClick={() => {
            sounds.playSwitch();
            setCaller((c) => (c === 'prod-main' ? 'rogue-sandbox-repo' : 'prod-main'));
          }}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left text-xs text-slate-200 hover:border-emerald-400"
        >
          Caller Repo: <span className="font-mono text-cyan-300">{caller}</span>
        </button>
      </div>

      <button
        onClick={testAssumeRole}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-xs hover:bg-emerald-400 transition"
      >
        <Play className="w-3.5 h-3.5" /> Request STS Token via OIDC
      </button>

      <div className="rounded-xl bg-[#04050a] border border-slate-800 p-3 font-mono text-xs text-emerald-300">
        {result}
      </div>
    </div>
  );
};

/* 4. SEMVER & RELEASE LAB */
const SemverReleaseLab: React.FC = () => {
  const [major, setMajor] = useState(1);
  const [minor, setMinor] = useState(4);
  const [patch, setPatch] = useState(2);
  const [commits, setCommits] = useState<string[]>([]);

  const applyCommit = (type: 'fix' | 'feat' | 'breaking') => {
    sounds.playClick();
    if (type === 'fix') {
      setPatch((p) => p + 1);
      setCommits((c) => ['fix(auth): handle expired token', ...c]);
    } else if (type === 'feat') {
      setMinor((m) => m + 1);
      setPatch(0);
      setCommits((c) => ['feat(api): add cursor pagination', ...c]);
    } else {
      setMajor((M) => M + 1);
      setMinor(0);
      setPatch(0);
      setCommits((c) => ['feat(api)!: drop legacy XML endpoint', ...c]);
    }
  };

  const reset = () => {
    sounds.playClick();
    setMajor(1);
    setMinor(4);
    setPatch(2);
    setCommits([]);
  };

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-[#070811] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-amber-400" />
          <h4 className="text-sm font-bold text-white">Interactive Conventional Commits → SemVer Lab</h4>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-slate-300 hover:text-white"
        >
          <RotateCcw className="w-3 h-3" /> Reset v1.4.2
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => applyCommit('fix')}
          className="px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-xs font-semibold text-cyan-300"
        >
          + fix: (PATCH)
        </button>
        <button
          onClick={() => applyCommit('feat')}
          className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-xs font-semibold text-emerald-300"
        >
          + feat: (MINOR)
        </button>
        <button
          onClick={() => applyCommit('breaking')}
          className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs font-semibold text-rose-300"
        >
          + feat!: BREAKING (MAJOR)
        </button>
      </div>

      <div className="rounded-xl bg-[#04050a] border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
        <div>
          <span className="text-slate-500">Next Release Tag: </span>
          <span className="text-base font-bold text-amber-300">
            v{major}.{minor}.{patch}
          </span>
        </div>
        <span className="text-emerald-400">SLSA Provenance: Ready to attest</span>
      </div>

      {commits.length > 0 && (
        <div className="text-xs font-mono text-slate-400 space-y-1 max-h-24 overflow-y-auto">
          {commits.map((c, i) => (
            <div key={i}>• {c}</div>
          ))}
        </div>
      )}
    </div>
  );
};

/* 5. GITOPS & CANARY LAB */
const GitOpsCanaryLab: React.FC = () => {
  const [selfHeal, setSelfHeal] = useState(true);
  const [status, setStatus] = useState<'Synced' | 'OutOfSync' | 'RolledBack'>('Synced');
  const [message, setMessage] = useState('ArgoCD Healthy: Live cluster matches Git commit sha-9f8a2b1.');

  const simulateDrift = () => {
    if (selfHeal) {
      sounds.playSuccess();
      setStatus('Synced');
      setMessage('DRIFT BLOCKED: Manual `kubectl edit` detected -> `selfHeal: true` reverted cluster to Git in 2s!');
    } else {
      sounds.playError();
      setStatus('OutOfSync');
      setMessage('OUT OF SYNC: Manual `kubectl scale` drifted live cluster away from Git!');
    }
  };

  const simulateCanarySpike = () => {
    sounds.playError();
    setStatus('RolledBack');
    setMessage('CANARY ABORTED (10% weight): Prometheus 5xx exceeded 2% SLO -> Argo Rollouts auto-reverted to stable v1!');
  };

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-[#070811] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-cyan-400" />
          <h4 className="text-sm font-bold text-white">Interactive ArgoCD Drift &amp; Canary Rollout Lab</h4>
        </div>
        <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={selfHeal}
            onChange={() => {
              sounds.playClick();
              setSelfHeal(!selfHeal);
            }}
            className="accent-cyan-500"
          />
          <span>selfHeal: true</span>
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={simulateDrift}
          className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-xs font-semibold text-amber-300"
        >
          Run Manual `kubectl edit` in Prod
        </button>
        <button
          onClick={simulateCanarySpike}
          className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs font-semibold text-rose-300"
        >
          Trigger 5xx Spike at 10% Canary
        </button>
      </div>

      <div className="rounded-xl bg-[#04050a] border border-slate-800 p-3 font-mono text-xs flex items-center gap-2">
        {status === 'Synced' ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        ) : (
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
        )}
        <span className={status === 'Synced' ? 'text-emerald-300' : 'text-amber-300'}>
          [{status}] {message}
        </span>
      </div>
    </div>
  );
};

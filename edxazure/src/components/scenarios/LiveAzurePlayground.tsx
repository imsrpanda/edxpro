import React, { useState } from 'react';
import {
  FileCode2,
  Database,
  Network,
  Boxes,
  ShieldCheck,
  Play,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LiveAzurePlaygroundProps {
  mode: 'terraform' | 'state' | 'vnet' | 'containers' | 'rbac';
}

export const LiveAzurePlayground: React.FC<LiveAzurePlaygroundProps> = ({ mode }) => {
  if (mode === 'terraform') return <TerraformCountForEachLab />;
  if (mode === 'state') return <StateLockMovedLab />;
  if (mode === 'vnet') return <VnetCidrDnsLab />;
  if (mode === 'containers') return <KedaContainersLab />;
  return <RbacLockLab />;
};

/* 1. TERRAFORM COUNT VS FOR_EACH LAB */
const TerraformCountForEachLab: React.FC = () => {
  const [strategy, setStrategy] = useState<'count' | 'for_each'>('count');
  const [result, setResult] = useState('Click "Remove web subnet" to preview the `terraform plan` diff.');

  const removeWeb = () => {
    if (strategy === 'count') {
      sounds.playError();
      setResult('PLAN DANGER: `count` shifted [1]->[0] ("app") and [2]->[1] ("db") -> 2 live subnets DESTROYED & RECREATED!');
    } else {
      sounds.playSuccess();
      setResult('SAFE PLAN: `for_each` removed ONLY `["web"]`. `["app"]` and `["db"]` had 0 changes!');
    }
  };

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#050a16] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <FileCode2 className="w-4 h-4 text-sky-400" />
        <h4 className="text-sm font-bold text-white">Interactive `count` vs `for_each` Index-Shift Lab</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            sounds.playSwitch();
            setStrategy('count');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            strategy === 'count'
              ? 'bg-sky-500 text-slate-950 border-sky-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Use `count = length(list)`
        </button>
        <button
          onClick={() => {
            sounds.playSwitch();
            setStrategy('for_each');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            strategy === 'for_each'
              ? 'bg-sky-500 text-slate-950 border-sky-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Use `for_each = map`
        </button>
        <button
          onClick={removeWeb}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-semibold text-xs hover:bg-amber-400"
        >
          <Play className="w-3.5 h-3.5" /> Remove &quot;web&quot; Subnet
        </button>
      </div>

      <div className="rounded-xl bg-[#03060e] border border-slate-800 p-3 font-mono text-xs text-cyan-300">
        {result}
      </div>
    </div>
  );
};

/* 2. REMOTE STATE LEASE & MOVED BLOCK LAB */
const StateLockMovedLab: React.FC = () => {
  const [hasMovedBlock, setHasMovedBlock] = useState(false);
  const [concurrentApply, setConcurrentApply] = useState(false);
  const [log, setLog] = useState('Simulate refactoring a 2TB Storage Account into a module or concurrent CI runs.');

  const runPlan = () => {
    if (concurrentApply) {
      sounds.playError();
      setLog('BLOB LEASE LOCKED: Second `apply` blocked safely (`LeaseAlreadyPresent`) — 0 state corruption!');
      return;
    }
    if (hasMovedBlock) {
      sounds.playSuccess();
      setLog('SAFE REFACTOR: `moved {}` updated state address to `module.storage` with 0 destroys!');
    } else {
      sounds.playError();
      setLog('DESTRUCTIVE PLAN: Without `moved {}`, Terraform plans to DESTROY 2TB Storage Account and recreate!');
    }
  };

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-[#050a16] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Database className="w-4 h-4 text-indigo-400" />
        <h4 className="text-sm font-bold text-white">Interactive Azure Blob Lease &amp; `moved {}` Lab</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>Include `moved {}` block</span>
          <input
            type="checkbox"
            checked={hasMovedBlock}
            onChange={() => {
              sounds.playClick();
              setHasMovedBlock(!hasMovedBlock);
            }}
            className="accent-indigo-500"
          />
        </label>
        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>Simulate Concurrent Apply</span>
          <input
            type="checkbox"
            checked={concurrentApply}
            onChange={() => {
              sounds.playClick();
              setConcurrentApply(!concurrentApply);
            }}
            className="accent-indigo-500"
          />
        </label>
      </div>

      <button
        onClick={runPlan}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500 text-white font-semibold text-xs hover:bg-indigo-400"
      >
        <Play className="w-3.5 h-3.5" /> Run `terraform plan`
      </button>

      <div className="rounded-xl bg-[#03060e] border border-slate-800 p-3 font-mono text-xs text-indigo-300">
        {log}
      </div>
    </div>
  );
};

/* 3. VNET CIDR & PRIVATE LINK DNS LAB */
const VnetCidrDnsLab: React.FC = () => {
  const [prefix, setPrefix] = useState<29 | 28 | 26 | 24>(29);
  const [dnsLinked, setDnsLinked] = useState(false);

  const totalIps = Math.pow(2, 32 - prefix);
  const usableIps = totalIps - 5;

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-[#050a16] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Network className="w-4 h-4 text-cyan-400" />
        <h4 className="text-sm font-bold text-white">Interactive Azure Subnet CIDR &amp; Private Link DNS Lab</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {([29, 28, 26, 24] as const).map((p) => (
          <button
            key={p}
            onClick={() => {
              sounds.playClick();
              setPrefix(p);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border ${
              prefix === p
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            /{p}
          </button>
        ))}

        <label className="ml-auto px-3 py-1.5 rounded-lg border border-slate-800 bg-slate-900/60 flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
          <input
            type="checkbox"
            checked={dnsLinked}
            onChange={() => {
              sounds.playClick();
              setDnsLinked(!dnsLinked);
            }}
            className="accent-cyan-500"
          />
          <span>Link `privatelink` Private DNS Zone</span>
        </label>
      </div>

      <div className="rounded-xl bg-[#03060e] border border-slate-800 p-3.5 font-mono text-xs space-y-1.5">
        <div className="text-slate-300">
          Subnet `/{prefix}`: {totalIps} total IPs − <span className="text-amber-300">5 Azure reserved</span> ={' '}
          <span className={usableIps < 10 ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
            {usableIps} usable IPs
          </span>
        </div>
        <div className={dnsLinked ? 'text-emerald-400' : 'text-rose-400'}>
          nslookup kv-prod.vault.azure.net →{' '}
          {dnsLinked
            ? '10.10.3.5 (Private Endpoint — OK!)'
            : '20.62.x.x (Public IP -> 403 PublicNetworkAccessIsDisabled!)'}
        </div>
      </div>
    </div>
  );
};

/* 4. KEDA & CONTAINERS LAB */
const KedaContainersLab: React.FC = () => {
  const [queueDepth, setQueueDepth] = useState(0);
  const messageCountPerPod = 50;
  const desiredReplicas = queueDepth === 0 ? 0 : Math.min(40, Math.ceil(queueDepth / messageCountPerPod));

  return (
    <div className="rounded-2xl border border-violet-500/30 bg-[#050a16] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Boxes className="w-4 h-4 text-violet-400" />
        <h4 className="text-sm font-bold text-white">Interactive KEDA Service Bus Autoscaler Lab</h4>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-slate-300">
          <span>Azure Service Bus Queue Depth:</span>
          <span className="font-mono text-violet-300">{queueDepth} messages</span>
        </div>
        <input
          type="range"
          min={0}
          max={2000}
          step={50}
          value={queueDepth}
          onChange={(e) => setQueueDepth(Number(e.target.value))}
          className="w-full accent-violet-500"
        />
      </div>

      <div className="rounded-xl bg-[#03060e] border border-slate-800 p-3.5 font-mono text-xs flex flex-wrap justify-between gap-2">
        <span className="text-slate-300">Target: {messageCountPerPod} msgs/pod</span>
        <span className={desiredReplicas === 0 ? 'text-cyan-300' : 'text-emerald-400 font-bold'}>
          Active Replicas: {desiredReplicas} {desiredReplicas === 0 ? '(Scaled to Zero — $0 compute!)' : ''}
        </span>
      </div>
    </div>
  );
};

/* 5. RBAC & RESOURCE LOCK LAB */
const RbacLockLab: React.FC = () => {
  const [role, setRole] = useState<'Contributor' | 'Storage Blob Data Reader'>('Contributor');
  const [hasLock, setHasLock] = useState(true);
  const [out, setOut] = useState('Test Data-Plane blob read vs `CanNotDelete` Resource Lock.');

  const testBlobRead = () => {
    if (role === 'Contributor') {
      sounds.playError();
      setOut('403 AuthorizationPermissionMismatch: `Contributor` is Control-Plane only — cannot read Storage blobs!');
    } else {
      sounds.playSuccess();
      setOut('200 OK: `Storage Blob Data Reader` read blob cleanly via Managed Identity!');
    }
  };

  const testDeleteRg = () => {
    if (hasLock) {
      sounds.playSuccess();
      setOut('BLOCKED SAFELY: `CanNotDelete` Resource Lock stopped `az group delete -n rg-prod`!');
    } else {
      sounds.playError();
      setOut('CATASTROPHE: No Resource Lock -> `rg-prod` and its SQL database are being deleted!');
    }
  };

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#050a16] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <h4 className="text-sm font-bold text-white">Interactive RBAC Plane &amp; CanNotDelete Lock Lab</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={() => {
            sounds.playSwitch();
            setRole((r) => (r === 'Contributor' ? 'Storage Blob Data Reader' : 'Contributor'));
          }}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left text-xs text-slate-200 hover:border-emerald-400"
        >
          App RBAC Role: <span className="font-mono text-cyan-300">{role}</span>
        </button>

        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>CanNotDelete Lock on `rg-prod`</span>
          <input
            type="checkbox"
            checked={hasLock}
            onChange={() => {
              sounds.playClick();
              setHasLock(!hasLock);
            }}
            className="accent-emerald-500"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={testBlobRead}
          className="px-3 py-1.5 rounded-lg bg-sky-500/15 border border-sky-500/40 text-xs font-semibold text-sky-300"
        >
          Read Storage Blob
        </button>
        <button
          onClick={testDeleteRg}
          className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs font-semibold text-rose-300"
        >
          Run `az group delete -n rg-prod`
        </button>
      </div>

      <div className="rounded-xl bg-[#03060e] border border-slate-800 p-3 font-mono text-xs flex items-center gap-2">
        {out.startsWith('200') || out.startsWith('BLOCKED') ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        ) : (
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
        )}
        <span className={out.startsWith('200') || out.startsWith('BLOCKED') ? 'text-emerald-300' : 'text-amber-300'}>
          {out}
        </span>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  ShieldAlert,
  Terminal,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Cpu,
  Network,
  Sliders,
  FileCode
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LiveLinuxPlaygroundProps {
  mode: 'permissions' | 'systemd' | 'network' | 'sysctl' | 'bash';
}

export const LiveLinuxPlayground: React.FC<LiveLinuxPlaygroundProps> = ({ mode }) => {
  if (mode === 'permissions') return <PermissionsLab />;
  if (mode === 'systemd') return <SystemdLab />;
  if (mode === 'network') return <NetworkFirewallLab />;
  if (mode === 'sysctl') return <SysctlLab />;
  return <BashLab />;
};

/* 1. PERMISSIONS & CHMOD OCTAL LAB */
const PermissionsLab: React.FC = () => {
  const [owner, setOwner] = useState({ r: true, w: true, x: true });
  const [group, setGroup] = useState({ r: true, w: false, x: true });
  const [other, setOther] = useState({ r: false, w: false, x: false });
  const [special, setSpecial] = useState({ suid: false, sgid: false, sticky: false });

  const bitsToNum = (b: { r: boolean; w: boolean; x: boolean }) =>
    (b.r ? 4 : 0) + (b.w ? 2 : 0) + (b.x ? 1 : 0);

  const specNum = (special.suid ? 4 : 0) + (special.sgid ? 2 : 0) + (special.sticky ? 1 : 0);
  const octal = `${specNum > 0 ? specNum : ''}${bitsToNum(owner)}${bitsToNum(group)}${bitsToNum(other)}`;

  const sym =
    `${owner.r ? 'r' : '-'}${owner.w ? 'w' : '-'}${special.suid ? (owner.x ? 's' : 'S') : owner.x ? 'x' : '-'}` +
    `${group.r ? 'r' : '-'}${group.w ? 'w' : '-'}${special.sgid ? (group.x ? 's' : 'S') : group.x ? 'x' : '-'}` +
    `${other.r ? 'r' : '-'}${other.w ? 'w' : '-'}${special.sticky ? (other.x ? 't' : 'T') : other.x ? 'x' : '-'}`;

  const is777 = bitsToNum(owner) === 7 && bitsToNum(group) === 7 && bitsToNum(other) === 7;

  const toggle = (fn: () => void) => {
    sounds.playClick();
    fn();
  };

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-[#070b0a] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-amber-400" />
          <h4 className="text-sm font-bold text-white">Interactive chmod & Octal Lab</h4>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() =>
              toggle(() => {
                setOwner({ r: true, w: true, x: false });
                setGroup({ r: false, w: false, x: false });
                setOther({ r: false, w: false, x: false });
                setSpecial({ suid: false, sgid: false, sticky: false });
              })
            }
            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-[11px] text-slate-300 hover:border-amber-400"
          >
            SSH Key (600)
          </button>
          <button
            onClick={() =>
              toggle(() => {
                setOwner({ r: true, w: true, x: true });
                setGroup({ r: true, w: true, x: true });
                setOther({ r: false, w: false, x: false });
                setSpecial({ suid: false, sgid: true, sticky: false });
              })
            }
            className="px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-[11px] text-slate-300 hover:border-amber-400"
          >
            Team Dir (2770)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {[
          { label: 'Owner (u)', state: owner, setter: setOwner },
          { label: 'Group (g)', state: group, setter: setGroup },
          { label: 'Other (o)', state: other, setter: setOther }
        ].map(({ label, state, setter }) => (
          <div key={label} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-2">
            <div className="text-xs font-semibold text-amber-300">{label}</div>
            {(['r', 'w', 'x'] as const).map((bit) => (
              <label key={bit} className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={state[bit]}
                  onChange={() => toggle(() => setter({ ...state, [bit]: !state[bit] }))}
                  className="accent-amber-500"
                />
                <span>
                  {bit === 'r' ? 'Read (4)' : bit === 'w' ? 'Write (2)' : 'Exec/Traverse (1)'}
                </span>
              </label>
            ))}
          </div>
        ))}

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-2">
          <div className="text-xs font-semibold text-emerald-300">Special Bits</div>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={special.suid}
              onChange={() => toggle(() => setSpecial({ ...special, suid: !special.suid }))}
              className="accent-emerald-500"
            />
            <span>SUID (4000)</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={special.sgid}
              onChange={() => toggle(() => setSpecial({ ...special, sgid: !special.sgid }))}
              className="accent-emerald-500"
            />
            <span>SGID (2000)</span>
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={special.sticky}
              onChange={() => toggle(() => setSpecial({ ...special, sticky: !special.sticky }))}
              className="accent-emerald-500"
            />
            <span>Sticky (1000)</span>
          </label>
        </div>
      </div>

      <div className="rounded-xl bg-[#040605] border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono text-slate-500">Command & ls -l output</div>
          <code className="text-sm font-mono text-emerald-300">
            chmod {octal} /srv/app &nbsp;|&nbsp; -{sym} 1 deploy ops
          </code>
        </div>
        {is777 ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/40 text-xs text-rose-300 font-semibold">
            <ShieldAlert className="w-3.5 h-3.5" /> Danger: World-Writable 777!
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" /> Octal: {octal}
          </span>
        )}
      </div>
    </div>
  );
};

/* 2. SYSTEMD & SIGNAL SIMULATOR */
const SystemdLab: React.FC = () => {
  const [procState, setProcState] = useState<'RUNNING' | 'D_STATE' | 'RELOADING' | 'CRASHED_RESTARTED' | 'KILLED_DIRTY'>('RUNNING');
  const [logs, setLogs] = useState<string[]>([
    '[systemd] Started worker.service (PID 4821, Restart=on-failure).'
  ]);

  const sendSignal = (sig: 'SIGTERM' | 'SIGKILL' | 'SIGHUP' | 'NFS_HANG') => {
    if (sig === 'NFS_HANG') {
      sounds.playError();
      setProcState('D_STATE');
      setLogs((l) => [...l, '[kernel] PID 4821 blocked on NFS mount -> state D (TASK_UNINTERRUPTIBLE).']);
      return;
    }

    if (procState === 'D_STATE') {
      sounds.playError();
      setLogs((l) => [
        ...l,
        `[${sig}] Signal queued for PID 4821, IGNORED while stuck in kernel D-state I/O!`
      ]);
      return;
    }

    if (sig === 'SIGHUP') {
      sounds.playSuccess();
      setProcState('RELOADING');
      setLogs((l) => [...l, '[SIGHUP] PID 4821 reloaded config with 0 dropped connections.']);
    } else if (sig === 'SIGTERM') {
      sounds.playSuccess();
      setProcState('CRASHED_RESTARTED');
      setLogs((l) => [
        ...l,
        '[SIGTERM] PID 4821 flushed DB pool & exited cleanly (0).',
        '[systemd] Restart=on-failure -> clean stop (0), waiting for manual start.'
      ]);
    } else if (sig === 'SIGKILL') {
      sounds.playError();
      setProcState('KILLED_DIRTY');
      setLogs((l) => [
        ...l,
        '[SIGKILL] PID 4821 terminated instantly! 14 in-flight requests dropped, lockfile orphaned.',
        '[systemd] worker.service: Main process exited, status=9/KILL -> auto-restarting in 5s...'
      ]);
    }
  };

  const reset = () => {
    sounds.playClick();
    setProcState('RUNNING');
    setLogs(['[systemd] Started worker.service (PID 4821, Restart=on-failure).']);
  };

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#070b0a] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <h4 className="text-sm font-bold text-white">Interactive POSIX Signal & systemd Simulator</h4>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-xs text-slate-300 hover:text-white"
        >
          <RotateCcw className="w-3 h-3" /> Reset PID
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => sendSignal('SIGHUP')}
          className="px-3 py-1.5 rounded-lg bg-sky-500/15 border border-sky-500/40 text-xs font-semibold text-sky-300 hover:bg-sky-500/25"
        >
          kill -HUP 4821 (Reload)
        </button>
        <button
          onClick={() => sendSignal('SIGTERM')}
          className="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
        >
          kill -TERM 4821 (Graceful)
        </button>
        <button
          onClick={() => sendSignal('SIGKILL')}
          className="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/40 text-xs font-semibold text-rose-300 hover:bg-rose-500/25"
        >
          kill -9 4821 (SIGKILL)
        </button>
        <button
          onClick={() => sendSignal('NFS_HANG')}
          className="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/40 text-xs font-semibold text-amber-300 hover:bg-amber-500/25"
        >
          Simulate Stalled NFS (D-state)
        </button>
      </div>

      <div className="rounded-xl bg-[#040605] border border-slate-800 p-3 font-mono text-xs space-y-1 max-h-40 overflow-y-auto">
        {logs.map((line, i) => (
          <div
            key={i}
            className={
              line.includes('SIGKILL') || line.includes('IGNORED') || line.includes('D-state')
                ? 'text-rose-400'
                : 'text-emerald-300'
            }
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};

/* 3. NETWORK & FIREWALL LAB */
const NetworkFirewallLab: React.FC = () => {
  const [allowSsh, setAllowSsh] = useState(true);
  const [allowHttps, setAllowHttps] = useState(true);
  const [pgBind, setPgBind] = useState<'127.0.0.1' | '0.0.0.0'>('127.0.0.1');
  const [probeResult, setProbeResult] = useState<string>('Click a probe below to simulate packet arrival.');

  const probe = (port: 22 | 443 | 5432) => {
    if (port === 22) {
      if (allowSsh) {
        sounds.playSuccess();
        setProbeResult('22/tcp -> [S] SYN -> [S.] SYN-ACK! SSH reachable.');
      } else {
        sounds.playError();
        setProbeResult('22/tcp -> [S] SYN -> (silent DROP by UFW)! You just locked yourself out!');
      }
    } else if (port === 443) {
      if (allowHttps) {
        sounds.playSuccess();
        setProbeResult('443/tcp -> [S] SYN -> [S.] SYN-ACK -> Nginx TLS handshake OK.');
      } else {
        sounds.playError();
        setProbeResult('443/tcp -> DROP by UFW default deny incoming.');
      }
    } else {
      if (pgBind === '127.0.0.1') {
        sounds.playSuccess();
        setProbeResult('5432/tcp (external) -> [R.] RST! Postgres bound safely to 127.0.0.1 only.');
      } else {
        sounds.playError();
        setProbeResult('5432/tcp (external) -> EXPOSED on 0.0.0.0! Remote internet bots probing Postgres!');
      }
    }
  };

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#070b0a] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Network className="w-4 h-4 text-sky-400" />
        <h4 className="text-sm font-bold text-white">Interactive UFW & ss Bind Address Lab</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>ufw allow 22/tcp</span>
          <input
            type="checkbox"
            checked={allowSsh}
            onChange={() => {
              sounds.playClick();
              setAllowSsh(!allowSsh);
            }}
            className="accent-sky-500"
          />
        </label>
        <label className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 flex items-center justify-between text-xs text-slate-200 cursor-pointer">
          <span>ufw allow 443/tcp</span>
          <input
            type="checkbox"
            checked={allowHttps}
            onChange={() => {
              sounds.playClick();
              setAllowHttps(!allowHttps);
            }}
            className="accent-sky-500"
          />
        </label>
        <button
          onClick={() => {
            sounds.playSwitch();
            setPgBind((b) => (b === '127.0.0.1' ? '0.0.0.0' : '127.0.0.1'));
          }}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left text-xs text-slate-200 hover:border-sky-500/40"
        >
          Postgres bind: <span className="font-mono text-amber-300">{pgBind}:5432</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => probe(22)}
          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 hover:border-sky-400"
        >
          Probe :22 (SSH)
        </button>
        <button
          onClick={() => probe(443)}
          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 hover:border-sky-400"
        >
          Probe :443 (HTTPS)
        </button>
        <button
          onClick={() => probe(5432)}
          className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 hover:border-sky-400"
        >
          Probe :5432 (Postgres)
        </button>
      </div>

      <div className="rounded-xl bg-[#040605] border border-slate-800 p-3 font-mono text-xs text-sky-300">
        {probeResult}
      </div>
    </div>
  );
};

/* 4. SYSCTL KERNEL TUNING LAB */
const SysctlLab: React.FC = () => {
  const [somaxconn, setSomaxconn] = useState(128);
  const [nofile, setNofile] = useState(1024);
  const [bbr, setBbr] = useState(false);

  const burstClients = 4000;
  const listenDrops = somaxconn < burstClients ? burstClients - somaxconn : 0;
  const emfileCrash = nofile < burstClients;

  return (
    <div className="rounded-2xl border border-purple-500/30 bg-[#070b0a] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Sliders className="w-4 h-4 text-purple-400" />
        <h4 className="text-sm font-bold text-white">Interactive sysctl Flash-Sale Stress Lab (4,000 Concurrent Clients)</h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-2">
          <div className="text-xs text-slate-300">
            net.core.somaxconn: <span className="font-mono text-purple-300">{somaxconn}</span>
          </div>
          <input
            type="range"
            min={128}
            max={16384}
            step={128}
            value={somaxconn}
            onChange={(e) => setSomaxconn(Number(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 space-y-2">
          <div className="text-xs text-slate-300">
            LimitNOFILE: <span className="font-mono text-purple-300">{nofile}</span>
          </div>
          <input
            type="range"
            min={1024}
            max={65536}
            step={1024}
            value={nofile}
            onChange={(e) => setNofile(Number(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        <button
          onClick={() => {
            sounds.playSwitch();
            setBbr(!bbr);
          }}
          className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-left text-xs text-slate-200 hover:border-purple-400"
        >
          Congestion Control:{' '}
          <span className="font-mono text-emerald-300">{bbr ? 'bbr + fq' : 'cubic'}</span>
        </button>
      </div>

      <div className="rounded-xl bg-[#040605] border border-slate-800 p-3 space-y-1 font-mono text-xs">
        <div className={listenDrops > 0 ? 'text-rose-400' : 'text-emerald-400'}>
          TcpExtListenDrops: {listenDrops} {listenDrops > 0 ? '(Accept queue overflow!)' : '(0 drops — healthy)'}
        </div>
        <div className={emfileCrash ? 'text-rose-400' : 'text-emerald-400'}>
          FD Check: {emfileCrash ? 'EMFILE: Too many open files!' : '4000 / ' + nofile + ' FDs OK'}
        </div>
        <div className="text-sky-300">
          WAN Throughput Profile: {bbr ? 'Paced BBR (low bufferbloat, high throughput)' : 'Loss-based CUBIC'}
        </div>
      </div>
    </div>
  );
};

/* 5. BASH STRICT MODE LAB */
const BashLab: React.FC = () => {
  const [strictE, setStrictE] = useState(false);
  const [strictU, setStrictU] = useState(false);
  const [pipefail, setPipefail] = useState(false);
  const [output, setOutput] = useState<string>('Click "Run Deploy Script" to test how flags react to an unset $BUILD_DIR.');

  const runScript = () => {
    if (!strictU) {
      sounds.playError();
      setOutput('CATASTROPHE: $BUILD_DIR was unset -> Bash expanded `rm -rf $BUILD_DIR/*` to `rm -rf /*`!');
      return;
    }
    if (!pipefail) {
      sounds.playError();
      setOutput('SILENT CORRUPTION: `set -u` saved `/`, but `pg_dump | gzip` exited 0 even though `pg_dump` failed!');
      return;
    }
    if (!strictE) {
      sounds.playError();
      setOutput('PARTIAL FAILURE: pipefail caught error, but without `set -e` the script kept deploying anyway!');
      return;
    }
    sounds.playSuccess();
    setOutput('SAFE ABORT: `set -euo pipefail` aborted immediately on unbound variable & cleanup trap ran cleanly!');
  };

  return (
    <div className="rounded-2xl border border-rose-500/30 bg-[#070b0a] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <FileCode className="w-4 h-4 text-rose-400" />
        <h4 className="text-sm font-bold text-white">Interactive Bash Strict Mode Safety Lab</h4>
      </div>

      <div className="flex flex-wrap gap-3">
        {[
          { label: 'set -e (errexit)', val: strictE, set: setStrictE },
          { label: 'set -u (nounset)', val: strictU, set: setStrictU },
          { label: 'set -o pipefail', val: pipefail, set: setPipefail }
        ].map((item) => (
          <label
            key={item.label}
            className="px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/60 flex items-center gap-2 text-xs text-slate-200 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={item.val}
              onChange={() => {
                sounds.playClick();
                item.set(!item.val);
              }}
              className="accent-rose-500"
            />
            <span className="font-mono">{item.label}</span>
          </label>
        ))}

        <button
          onClick={runScript}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-semibold text-xs hover:bg-amber-400 transition"
        >
          <Play className="w-3.5 h-3.5" /> Run Deploy Script
        </button>
      </div>

      <div className="rounded-xl bg-[#040605] border border-slate-800 p-3 font-mono text-xs">
        {output.startsWith('SAFE') ? (
          <span className="text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" /> {output}
          </span>
        ) : (
          <span className="text-amber-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" /> {output}
          </span>
        )}
      </div>
    </div>
  );
};

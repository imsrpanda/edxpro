import React, { useState } from 'react';
import {
  Database,
  Compass,
  Activity,
  Lock,
  Server,
  RotateCcw,
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LivePostgresPlaygroundProps {
  type?: 'mvcc' | 'btree' | 'explain' | 'locks' | 'pool';
}

export const LivePostgresPlayground: React.FC<LivePostgresPlaygroundProps> = ({ type = 'mvcc' }) => {
  if (type === 'btree') return <BTreeIndexLab />;
  if (type === 'explain') return <ExplainJoinLab />;
  if (type === 'locks') return <LocksAndSkipLockedLab />;
  if (type === 'pool') return <PartitionAndPoolLab />;
  return <MvccPageLab />;
};

// 1. MVCC & VACUUM LAB
const MvccPageLab: React.FC = () => {
  const [tuples, setTuples] = useState([
    { ctid: '(0,1)', xmin: 100, xmax: 0, val: 'balance=100', live: true },
  ]);
  const [nextXid, setNextXid] = useState(101);

  const doUpdate = () => {
    sounds.playClick();
    const xid = nextXid;
    setNextXid((n) => n + 1);
    setTuples((prev) => {
      const updated = prev.map((t, idx) =>
        idx === prev.length - 1 ? { ...t, xmax: xid, live: false } : t
      );
      const nextSlot = updated.length + 1;
      const newVal = `balance=${100 + (xid - 100) * 25}`;
      return [...updated, { ctid: `(0,${nextSlot})`, xmin: xid, xmax: 0, val: newVal, live: true }];
    });
  };

  const doVacuum = () => {
    sounds.playSuccess();
    setTuples((prev) => prev.filter((t) => t.live));
  };

  const deadCount = tuples.filter((t) => !t.live).length;

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-blue-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Database className="w-5 h-5 text-blue-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: 8KB MVCC Page Tuple Versions &amp; VACUUM
          </h3>
        </div>
        <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40">
          Dead Tuples: {deadCount}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={doUpdate}
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          UPDATE wallets SET balance = ...
        </button>
        <button
          onClick={doVacuum}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold cursor-pointer"
        >
          🧹 VACUUM wallets;
        </button>
        <button
          onClick={() => {
            sounds.playClick();
            setTuples([{ ctid: '(0,1)', xmin: 100, xmax: 0, val: 'balance=100', live: true }]);
            setNextXid(101);
          }}
          className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
          title="Reset Page"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-2 font-mono text-xs">
        {tuples.map((t, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 ${
              t.live
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                : 'bg-rose-950/20 border-rose-500/30 text-rose-300 opacity-75'
            }`}
          >
            <span>ctid={t.ctid} • {t.val}</span>
            <span>xmin={t.xmin} | xmax={t.xmax} {t.live ? '● LIVE' : '👻 DEAD TUPLE'}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. B-TREE & SARGABLE INDEX LAB
const BTreeIndexLab: React.FC = () => {
  const [indexType, setIndexType] = useState<'btree-composite' | 'covering-include' | 'partial' | 'gin-jsonb'>('btree-composite');
  const [sargable, setSargable] = useState(true);

  const info = {
    'btree-composite': {
      ddl: 'CREATE INDEX ON orders (tenant_id, created_at DESC);',
      goodQuery: 'WHERE tenant_id = 42 AND created_at >= \'2026-12-01\'',
      badQuery: 'WHERE created_at >= \'2026-12-01\' (Skipped leftmost tenant_id!)',
      goodPlan: 'Index Scan (cost=0.43..12.80, actual=0.8ms)',
      badPlan: 'Parallel Seq Scan (cost=0..194000, actual=4,120ms 😱)',
    },
    'covering-include': {
      ddl: 'CREATE INDEX ON users (email) INCLUDE (id, role);',
      goodQuery: 'SELECT id, role FROM users WHERE email = $1',
      badQuery: 'SELECT * FROM users WHERE email = $1 (Extra columns force Heap fetch!)',
      goodPlan: 'Index Only Scan • Heap Fetches: 0 (0.3ms!)',
      badPlan: 'Index Scan • Heap Fetches: 1 (Visits table page)',
    },
    partial: {
      ddl: 'CREATE INDEX ON jobs (run_at) WHERE status = \'pending\';',
      goodQuery: 'WHERE status = \'pending\' ORDER BY run_at LIMIT 10',
      badQuery: 'ORDER BY run_at LIMIT 10 (Missing WHERE status = \'pending\'!)',
      goodPlan: 'Index Scan on 5MB Partial Index (0.2ms)',
      badPlan: 'Seq Scan across 40GB full table (3,400ms 😱)',
    },
    'gin-jsonb': {
      ddl: 'CREATE INDEX ON products USING GIN (attrs jsonb_path_ops);',
      goodQuery: 'WHERE attrs @> \'{"brand": "Keychron"}\'',
      badQuery: 'WHERE attrs->>\'brand\' = \'Keychron\' (Misses GIN jsonb_path_ops!)',
      goodPlan: 'Bitmap Index Scan on GIN (1.1ms)',
      badPlan: 'Seq Scan unpacking all JSONB blobs (2,900ms 😱)',
    },
  }[indexType];

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-sky-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-sky-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Index Match &amp; Sargable Query Checker
          </h3>
        </div>
        <button
          onClick={() => { sounds.playSwitch(); setSargable((s) => !s); }}
          className={`px-3 py-1 rounded-xl font-mono text-xs font-bold border cursor-pointer ${sargable ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          Query Style: {sargable ? 'Index-Friendly ✓' : 'Index-Killer ✗'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['btree-composite', 'covering-include', 'partial', 'gin-jsonb'] as const).map((t) => (
          <button
            key={t}
            onClick={() => { sounds.playClick(); setIndexType(t); }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${indexType === t ? 'bg-blue-600 border-blue-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
        <div className="text-sky-300">{info.ddl}</div>
        <div className="text-slate-300 pt-2 border-t border-slate-800">
          {sargable ? info.goodQuery : info.badQuery}
        </div>
        <div className={sargable ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
          EXPLAIN: {sargable ? info.goodPlan : info.badPlan}
        </div>
      </div>
    </div>
  );
};

// 3. EXPLAIN JOIN & WORK_MEM LAB
const ExplainJoinLab: React.FC = () => {
  const [outerRows, setOuterRows] = useState(50000);
  const [workMemMb, setWorkMemMb] = useState(4);

  const joinType = outerRows < 1000
    ? 'Nested Loop Join (small outer + indexed inner)'
    : 'Hash Join (large unsorted tables)';
  const spilled = outerRows >= 1000 && workMemMb < 16;

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-amber-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Join Planner &amp; `work_mem` Disk Spill Simulator
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-mono text-slate-400 block mb-1">
            Outer Input Rows: {outerRows.toLocaleString()}
          </label>
          <input type="range" min={100} max={200000} step={5000} value={outerRows} onChange={(e) => setOuterRows(Number(e.target.value))} className="w-full accent-amber-500" />
        </div>
        <div>
          <label className="text-xs font-mono text-slate-400 block mb-1">
            SET LOCAL work_mem = '{workMemMb}MB'
          </label>
          <input type="range" min={4} max={64} step={4} value={workMemMb} onChange={(e) => setWorkMemMb(Number(e.target.value))} className="w-full accent-blue-500" />
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5">
        <div className="text-sky-300 font-bold">{joinType}</div>
        <div className={spilled ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
          {spilled
            ? `Hash Batches: 16 • Temp Disk Written: 92MB (Increase work_mem!)`
            : `Hash Batches: 1 • 100% In-RAM • Buffers: shared hit=4,120`}
        </div>
      </div>
    </div>
  );
};

// 4. LOCKS, DEADLOCKS & SKIP LOCKED LAB
const LocksAndSkipLockedLab: React.FC = () => {
  const [lockTimeout, setLockTimeout] = useState(true);
  const [notValid, setNotValid] = useState(true);

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-violet-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Lock className="w-5 h-5 text-violet-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Zero-Downtime DDL &amp; Lock Queue Simulator
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { sounds.playSwitch(); setLockTimeout((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${lockTimeout ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          SET lock_timeout = '2s': {lockTimeout ? 'ON' : 'OFF'}
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setNotValid((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${notValid ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          Two-Step NOT VALID + VALIDATE: {notValid ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-1.5">
        <div className={lockTimeout ? 'text-emerald-400' : 'text-rose-400'}>
          {lockTimeout
            ? '✅ If a slow analytics SELECT holds a lock >2s, DDL aborts cleanly instead of blocking all app reads behind it!'
            : '🚨 Danger: DDL queues behind a 60s analytics query and freezes every new SELECT/INSERT behind it!'}
        </div>
        <div className={notValid ? 'text-sky-300' : 'text-amber-300'}>
          {notValid
            ? '✅ Constraint registered in 4ms; 100M historical rows validated online with concurrent writes allowed.'
            : '⚠️ Synchronous ADD CONSTRAINT holds ACCESS EXCLUSIVE lock during the entire 100M-row scan!'}
        </div>
      </div>
    </div>
  );
};

// 5. PARTITIONING & PGBOUNCER LAB
const PartitionAndPoolLab: React.FC = () => {
  const [filterPartitionKey, setFilterPartitionKey] = useState(true);
  const [poolMode, setPoolMode] = useState<'transaction' | 'direct'>('transaction');

  return (
    <div className="p-6 rounded-3xl bg-slate-900 border border-sky-500/30 shadow-2xl space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Server className="w-5 h-5 text-sky-400" />
          <h3 className="text-base font-extrabold text-white">
            Interactive Lab: Partition Pruning &amp; PgBouncer Multiplexing
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => { sounds.playSwitch(); setFilterPartitionKey((v) => !v); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${filterPartitionKey ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          Include Partition Key (created_at): {String(filterPartitionKey)}
        </button>
        <button
          onClick={() => { sounds.playSwitch(); setPoolMode((m) => (m === 'transaction' ? 'direct' : 'transaction')); }}
          className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${poolMode === 'transaction' ? 'bg-blue-600/30 border-blue-400 text-sky-200' : 'bg-rose-500/20 border-rose-400 text-rose-300'}`}
        >
          Pooling: {poolMode === 'transaction' ? 'PgBouncer Transaction' : 'Direct (No Pooler)'}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-400 mb-1">Partition Pruning (24 Monthly Slices):</div>
          <div className={filterPartitionKey ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
            {filterPartitionKey ? '1 of 24 partitions scanned (23 pruned!)' : 'ALL 24 partitions scanned (No pruning!)'}
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
          <div className="text-slate-400 mb-1">2,000 App Connections:</div>
          <div className={poolMode === 'transaction' ? 'text-sky-300 font-bold' : 'text-rose-400 font-bold'}>
            {poolMode === 'transaction' ? '32 PG Backends (~300MB RAM) ✅' : '2,000 PG Processes (FATAL: too many clients! 🔥)'}
          </div>
        </div>
      </div>
    </div>
  );
};

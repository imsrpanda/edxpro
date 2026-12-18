import React, { useState } from 'react';
import { X, Copy, Check, Sparkles, Database, Compass, Activity, Server } from 'lucide-react';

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
      title: 'MVCC, Vacuum & Diagnostics',
      icon: Database,
      items: [
        { label: 'Inspect Dead Tuples & Vacuum', code: `SELECT relname, n_live_tup, n_dead_tup, last_autovacuum\nFROM pg_stat_user_tables ORDER BY n_dead_tup DESC;` },
        { label: 'Safe EXPLAIN (ANALYZE, BUFFERS)', code: `BEGIN;\nEXPLAIN (ANALYZE, BUFFERS) SELECT ...;\nROLLBACK;` },
      ]
    },
    {
      title: 'Index Superpowers',
      icon: Compass,
      items: [
        { label: 'Covering + Partial Online Index', code: `CREATE INDEX CONCURRENTLY idx_orders_active\n  ON orders (tenant_id, created_at DESC)\n  INCLUDE (total_cents) WHERE status = 'pending';` },
        { label: 'JSONB GIN & pgvector HNSW', code: `CREATE INDEX ON products USING GIN (attrs jsonb_path_ops);\nCREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);` },
      ]
    },
    {
      title: 'Window Functions & Queues',
      icon: Activity,
      items: [
        { label: 'Exact Running Sum (ROWS Frame)', code: `SUM(amt) OVER (PARTITION BY acct_id ORDER BY ts, id\n  ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)` },
        { label: 'Concurrent SKIP LOCKED Queue', code: `SELECT id FROM jobs WHERE status = 'pending'\nORDER BY run_at LIMIT 1 FOR UPDATE SKIP LOCKED;` },
      ]
    },
    {
      title: 'Zero-Downtime DDL & Locking',
      icon: Server,
      items: [
        { label: 'Two-Phase NOT VALID Constraint', code: `SET lock_timeout = '2s';\nALTER TABLE t ADD CONSTRAINT chk CHECK (qty >= 0) NOT VALID;\nALTER TABLE t VALIDATE CONSTRAINT chk;` },
        { label: 'Find Blocking PIDs Live', code: `SELECT pid, pg_blocking_pids(pid), wait_event, query\nFROM pg_stat_activity WHERE cardinality(pg_blocking_pids(pid)) > 0;` },
      ]
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-slate-950 border border-blue-500/30 backdrop-blur-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h3 className="text-base font-bold text-white tracking-wide">
              PostgreSQL Internals &amp; Production DBA Cheatsheet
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
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-400">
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
                            title="Copy SQL"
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

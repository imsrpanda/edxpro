import React from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  Compass,
  Activity,
  Lock,
  Layers,
  Sparkles,
  Server,
  GitBranch,
} from 'lucide-react';
import { VisualStory } from '../types';

interface TopicHeroArtworkProps {
  topicId: string;
  story: VisualStory;
  className?: string;
}

export const TopicHeroArtwork: React.FC<TopicHeroArtworkProps> = ({ topicId, story, className = '' }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative w-full aspect-video rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950/50 border-2 border-blue-500/40 shadow-2xl p-4 flex flex-col justify-between overflow-hidden group ${className}`}
    >
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center justify-between relative z-10">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-blue-300">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
          <span>{getPgCategory(topicId)}</span>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md border border-slate-800">
          {story.emoji || '🐘'}
        </span>
      </div>

      <div className="relative z-10 flex items-center justify-center py-2 h-24">
        {renderPgSchematic(topicId)}
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2 border-t border-blue-500/20 bg-slate-950/40 -mx-4 -mb-4 px-4 py-2.5">
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-5 h-5 rounded-lg bg-blue-500/20 border border-blue-400/40 flex items-center justify-center shrink-0">
            <Database className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <span className="text-[11px] font-bold text-white truncate max-w-[175px]">
            {story.title.split(' ').slice(0, 3).join(' ')}
          </span>
        </div>

        <span className="text-[9px] font-mono text-blue-400 font-semibold uppercase shrink-0 px-2 py-0.5 rounded bg-blue-950/60 border border-blue-500/30">
          {getPgTag(topicId)}
        </span>
      </div>
    </motion.div>
  );
};

function getPgCategory(id: string): string {
  if (id.includes('btree') || id.includes('covering') || id.includes('partial') || id.includes('gin') || id.includes('brin') || id.includes('concurrently')) return 'Index Engine';
  if (id.includes('planner') || id.includes('scan') || id.includes('join') || id.includes('explain') || id.includes('killer')) return 'Query Planner';
  if (id.includes('cte') || id.includes('recursive') || id.includes('window') || id.includes('lateral') || id.includes('pgvector')) return 'Advanced SQL & AI';
  if (id.includes('partition') || id.includes('lock') || id.includes('pgbouncer') || id.includes('replication') || id.includes('migration')) return 'Scale & HA';
  return 'Storage & MVCC';
}

function getPgTag(id: string): string {
  if (id.includes('modeling')) return 'ACID Constraints';
  if (id.includes('pages')) return '8KB Heap + TOAST';
  if (id.includes('mvcc')) return 'xmin / xmax';
  if (id.includes('vacuum')) return 'Visibility Map';
  if (id.includes('wal')) return 'WAL + SSI';
  if (id.includes('btree')) return 'Composite B-Tree';
  if (id.includes('covering')) return 'Index-Only Scan';
  if (id.includes('partial')) return 'WHERE Predicate';
  if (id.includes('gin')) return 'jsonb_path_ops';
  if (id.includes('brin')) return 'BRIN + GiST';
  if (id.includes('concurrently')) return 'Zero-Lock DDL';
  if (id.includes('planner')) return 'pg_statistic';
  if (id.includes('scan')) return 'Bitmap / Seq';
  if (id.includes('join')) return 'Hash / Merge';
  if (id.includes('explain')) return 'ANALYZE BUFFERS';
  if (id.includes('killer')) return 'Sargable + trgm';
  if (id.includes('recursive')) return 'WITH RECURSIVE';
  if (id.includes('window')) return 'OVER PARTITION';
  if (id.includes('lateral')) return 'LATERAL + MERGE';
  if (id.includes('pgvector')) return 'HNSW + tsvector';
  if (id.includes('partition')) return 'Range Pruning';
  if (id.includes('lock')) return 'SKIP LOCKED';
  if (id.includes('pgbouncer')) return 'Tx Pooling';
  if (id.includes('replication')) return 'WAL + Logical CDC';
  if (id.includes('migration')) return 'NOT VALID DDL';
  return 'PostgreSQL 17+';
}

function renderPgSchematic(id: string) {
  if (id.includes('btree') || id.includes('covering') || id.includes('partial') || id.includes('gin') || id.includes('brin')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-blue-950/60 border border-blue-400/50 flex flex-col items-center">
          <Compass className="w-5 h-5 text-blue-400 mb-1" />
          <span className="text-[8px] font-mono text-blue-300 font-bold">Root/Branch</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">✓ 3 Hops to 100M Rows</div>
          <div className="text-sky-300">✓ Heap Fetches: 0</div>
          <div className="text-amber-300">O(log N) Seek</div>
        </div>
      </div>
    );
  }

  if (id.includes('explain') || id.includes('planner') || id.includes('scan') || id.includes('join')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-amber-950/50 border border-amber-400/50 flex flex-col items-center">
          <Activity className="w-5 h-5 text-amber-400 animate-pulse mb-1" />
          <span className="text-[8px] font-mono text-amber-300 font-bold">EXPLAIN</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">shared hit=1,420</div>
          <div className="text-sky-300">Hash Join (Batches: 1)</div>
          <div className="text-amber-300">actual time: 1.8 ms</div>
        </div>
      </div>
    );
  }

  if (id.includes('lock') || id.includes('migration')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-violet-950/50 border border-violet-400/50 flex flex-col items-center">
          <Lock className="w-5 h-5 text-violet-400 mb-1" />
          <span className="text-[8px] font-mono text-violet-300 font-bold">Lock Guard</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">SET lock_timeout = 2s</div>
          <div className="text-sky-300">FOR UPDATE SKIP LOCKED</div>
          <div className="text-purple-300">VALIDATE CONSTRAINT</div>
        </div>
      </div>
    );
  }

  if (id.includes('pgbouncer') || id.includes('partition') || id.includes('replication')) {
    return (
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-slate-950 border border-sky-400/50 flex flex-col items-center">
          <Server className="w-5 h-5 text-sky-400 mb-1" />
          <span className="text-[8px] font-mono text-sky-300 font-bold">Scale-Out</span>
        </div>
        <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
          <div className="text-emerald-400">5000 clients ➔ 32 PG</div>
          <div className="text-sky-300">1 of 24 Partitions</div>
          <div className="text-amber-300">WAL Streaming Active</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="p-2.5 rounded-xl bg-slate-950 border border-blue-400/50 flex flex-col items-center">
        <Database className="w-5 h-5 text-blue-400 mb-1" />
        <span className="text-[8px] font-mono text-blue-300 font-bold">8KB MVCC</span>
      </div>
      <div className="text-[9px] font-mono text-slate-400 space-y-0.5 text-left">
        <div className="text-emerald-400">Readers Never Block</div>
        <div className="text-sky-300">xmin=501 • xmax=0</div>
        <div className="text-amber-300">WAL Crash-Safe</div>
      </div>
    </div>
  );
}

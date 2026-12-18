import React, { useState } from 'react';
import {
  Compass,
  Scissors,
  Network,
  GitMerge,
  Award,
  Play,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { sounds } from '../../utils/sound';

interface LiveRagPlaygroundProps {
  mode: 'embeddings' | 'chunking' | 'indexing' | 'hybrid' | 'rerank';
}

export const LiveRagPlayground: React.FC<LiveRagPlaygroundProps> = ({ mode }) => {
  if (mode === 'embeddings') return <EmbeddingsRamLab />;
  if (mode === 'chunking') return <AclPrefilterLab />;
  if (mode === 'indexing') return <HnswEfLab />;
  if (mode === 'hybrid') return <HybridRrfLab />;
  return <RerankRagasLab />;
};

/* 1. EMBEDDINGS & QUANTIZATION RAM LAB */
const EmbeddingsRamLab: React.FC = () => {
  const [dims, setDims] = useState<3072 | 1536 | 512>(3072);
  const [quant, setQuant] = useState<'float32' | 'int8' | 'binary'>('float32');

  const bytesPerDim = quant === 'float32' ? 4 : quant === 'int8' ? 1 : 0.125;
  const vectors = 10_000_000;
  const rawGb = (vectors * dims * bytesPerDim) / 1e9;

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-[#050d0b] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Compass className="w-4 h-4 text-emerald-400" />
        <h4 className="text-sm font-bold text-white">Interactive Matryoshka &amp; Quantization RAM Lab (10M Vectors)</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {([3072, 1536, 512] as const).map((d) => (
          <button
            key={d}
            onClick={() => {
              sounds.playClick();
              setDims(d);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border ${
              dims === d
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            {d}d
          </button>
        ))}

        {(['float32', 'int8', 'binary'] as const).map((q) => (
          <button
            key={q}
            onClick={() => {
              sounds.playSwitch();
              setQuant(q);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border ${
              quant === q
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-[#030706] border border-slate-800 p-3.5 font-mono text-xs flex flex-wrap justify-between gap-2">
        <span className="text-slate-300">Raw Vector Memory (10M × {dims}d × {quant}):</span>
        <span className={rawGb > 32 ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
          {rawGb.toFixed(2)} GB RAM
        </span>
      </div>
    </div>
  );
};

/* 2. CHUNKING & ACL PRE-FILTER LAB */
const AclPrefilterLab: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'post' | 'pre'>('post');
  const [out, setOut] = useState('Run a Top-5 query for small tenant "startup_b" (5% of shared Vector DB).');

  const runSearch = () => {
    if (filterMode === 'post') {
      sounds.playError();
      setOut('0 RESULTS (STARVED): Global Top-5 belonged to bigger tenants, so Python post-filter dropped all 5!');
    } else {
      sounds.playSuccess();
      setOut('5 AUTHORIZED RESULTS: Pre-Filtering (`WHERE tenant_id = "startup_b"`) returned 5 exact tenant chunks with 0 leaks!');
    }
  };

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-[#050d0b] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Scissors className="w-4 h-4 text-cyan-400" />
        <h4 className="text-sm font-bold text-white">Interactive Multi-Tenant Pre-Filter vs Post-Filter Lab</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            sounds.playSwitch();
            setFilterMode('post');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            filterMode === 'post'
              ? 'bg-cyan-500 text-slate-950 border-cyan-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Python Post-Filter
        </button>
        <button
          onClick={() => {
            sounds.playSwitch();
            setFilterMode('pre');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            filterMode === 'pre'
              ? 'bg-cyan-500 text-slate-950 border-cyan-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Vector DB Pre-Filter + iterative_scan
        </button>
        <button
          onClick={runSearch}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs hover:bg-emerald-400"
        >
          <Play className="w-3.5 h-3.5" /> Query Top-5
        </button>
      </div>

      <div className="rounded-xl bg-[#030706] border border-slate-800 p-3 font-mono text-xs text-cyan-300">
        {out}
      </div>
    </div>
  );
};

/* 3. HNSW EF_SEARCH LAB */
const HnswEfLab: React.FC = () => {
  const [efSearch, setEfSearch] = useState(40);
  const recall = Math.min(99.2, 78 + Math.round(Math.log2(efSearch / 10) * 6.5 * 10) / 10);
  const latencyMs = Math.round(3 + efSearch * 0.09);

  return (
    <div className="rounded-2xl border border-violet-500/30 bg-[#050d0b] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Network className="w-4 h-4 text-violet-400" />
        <h4 className="text-sm font-bold text-white">Interactive HNSW `ef_search` Recall vs Latency Lab</h4>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs text-slate-300">
          <span>Query-Time `hnsw.ef_search`:</span>
          <span className="font-mono text-violet-300">{efSearch}</span>
        </div>
        <input
          type="range"
          min={20}
          max={200}
          step={20}
          value={efSearch}
          onChange={(e) => setEfSearch(Number(e.target.value))}
          className="w-full accent-violet-500"
        />
      </div>

      <div className="rounded-xl bg-[#030706] border border-slate-800 p-3.5 font-mono text-xs flex flex-wrap justify-between gap-2">
        <span className={recall >= 95 ? 'text-emerald-400 font-bold' : 'text-amber-300'}>
          Recall@10: {recall.toFixed(1)}%
        </span>
        <span className="text-cyan-300">p95 Search Latency: ~{latencyMs}ms</span>
      </div>
    </div>
  );
};

/* 4. HYBRID SEARCH & RRF LAB */
const HybridRrfLab: React.FC = () => {
  const [queryType, setQueryType] = useState<'sku' | 'synonym'>('sku');

  const denseTop = queryType === 'sku' ? 'Generic Network Guide (Rank #1 — Missed SKU!)' : 'Credential Recovery Guide (Rank #1 — Hit!)';
  const bm25Top = queryType === 'sku' ? 'ERR_0x84F Hotfix Doc (Rank #1 — Exact Match!)' : '0 Exact Keyword Matches!';
  const rrfWinner = queryType === 'sku' ? 'ERR_0x84F Hotfix Doc (Fused #1 via BM25 + RRF)' : 'Credential Recovery Guide (Fused #1 via Dense + RRF)';

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-[#050d0b] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <GitMerge className="w-4 h-4 text-sky-400" />
        <h4 className="text-sm font-bold text-white">Interactive Dense vs BM25 vs RRF Fusion Lab</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            sounds.playSwitch();
            setQueryType('sku');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            queryType === 'sku'
              ? 'bg-sky-500 text-slate-950 border-sky-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Query: &quot;ERR_0x84F&quot;
        </button>
        <button
          onClick={() => {
            sounds.playSwitch();
            setQueryType('synonym');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            queryType === 'synonym'
              ? 'bg-sky-500 text-slate-950 border-sky-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Query: &quot;Reset my password&quot;
        </button>
      </div>

      <div className="rounded-xl bg-[#030706] border border-slate-800 p-3.5 font-mono text-xs space-y-1.5">
        <div className="text-slate-300">Dense Only: {denseTop}</div>
        <div className="text-slate-300">BM25 Only: {bm25Top}</div>
        <div className="text-emerald-400 font-bold">Hybrid RRF Winner: {rrfWinner}</div>
      </div>
    </div>
  );
};

/* 5. RERANKER & RAGAS TRIAD LAB */
const RerankRagasLab: React.FC = () => {
  const [scenario, setScenario] = useState<'recall_low' | 'faith_low'>('recall_low');

  return (
    <div className="rounded-2xl border border-amber-500/30 bg-[#050d0b] p-5 space-y-4">
      <div className="flex items-center gap-2">
        <Award className="w-4 h-4 text-amber-400" />
        <h4 className="text-sm font-bold text-white">Interactive RAGAS Triad Root-Cause Debugger</h4>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            sounds.playSwitch();
            setScenario('recall_low');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            scenario === 'recall_low'
              ? 'bg-amber-500 text-slate-950 border-amber-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Recall 0.42 / Faithfulness 0.96
        </button>
        <button
          onClick={() => {
            sounds.playSwitch();
            setScenario('faith_low');
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
            scenario === 'faith_low'
              ? 'bg-amber-500 text-slate-950 border-amber-400'
              : 'bg-slate-900 text-slate-300 border-slate-700'
          }`}
        >
          Recall 0.95 / Faithfulness 0.58
        </button>
      </div>

      <div className="rounded-xl bg-[#030706] border border-slate-800 p-3.5 font-mono text-xs flex items-center gap-2">
        {scenario === 'recall_low' ? (
          <>
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="text-amber-300">
              RETRIEVER BUG: Stop editing the LLM prompt! Fix chunking, Hybrid RRF, or add Cross-Encoder Reranking.
            </span>
          </>
        ) : (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-emerald-300">
              GENERATOR BUG: Retriever found the right chunks! Lower temperature=0, enforce [chunk_id] citations &amp; abstention.
            </span>
          </>
        )}
      </div>
    </div>
  );
};

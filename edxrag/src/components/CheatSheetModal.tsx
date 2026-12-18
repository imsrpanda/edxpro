import React, { useState } from 'react';
import { X, Copy, Check, Search } from 'lucide-react';
import { sounds } from '../utils/sound';

interface CheatSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections = [
  {
    title: 'Embeddings & Vector Compression',
    items: [
      { cmd: 'dimensions=512 (Matryoshka MRL)', desc: '6x smaller vectors with ~98% recall' },
      { cmd: 'int8 Scalar / 1-bit Binary + Float32 Rescore', desc: '4x–32x RAM savings on HNSW' },
      { cmd: '<=> (Cosine) | <#> (Neg IP) | <-> (L2)', desc: 'pgvector distance operators (match index ops!)' }
    ]
  },
  {
    title: 'Chunking & ACL Pre-Filtering',
    items: [
      { cmd: 'Layout-Aware Markdown + Parent-Child', desc: 'Search 150-tok child; feed 1000-tok parent' },
      { cmd: '[Doc > Section] Contextual Prefix', desc: 'Eliminate orphan chunks before embedding & BM25' },
      { cmd: 'SET LOCAL hnsw.iterative_scan = relaxed_order;', desc: 'Prevent selective WHERE filters starving pgvector' }
    ]
  },
  {
    title: 'HNSW & Hybrid RRF',
    items: [
      { cmd: 'WITH (m = 16, ef_construction = 128)', desc: 'Balanced pgvector HNSW build config' },
      { cmd: 'SET LOCAL hnsw.ef_search = 120;', desc: 'Boost query-time recall without rebuilding' },
      { cmd: 'score = sum(1 / (60 + rank))', desc: 'Reciprocal Rank Fusion for Dense + BM25' }
    ]
  },
  {
    title: 'Reranking, RAGAS & Caching',
    items: [
      { cmd: 'Hybrid Top-50 -> Cross-Encoder Top-5', desc: 'Two-stage retrieval funnel' },
      { cmd: 'Context Recall + Context Precision + Faithfulness', desc: 'RAG Triad separates retrieval vs LLM bugs' },
      { cmd: 'Semantic Cache (tenant_id + acl_hash, >= 0.96)', desc: '15ms FAQ hits with zero cross-tenant leaks' }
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
      <div className="w-full max-w-4xl max-h-[85vh] bg-[#07110f] border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/70">
          <div className="flex items-center gap-2.5">
            <Search className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 className="text-base font-bold text-white">RAG &amp; Vector DB Cheat Sheet</h2>
              <p className="text-xs text-slate-400">Click any pattern to copy directly to clipboard</p>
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                {sec.title}
              </h3>
              <div className="space-y-2.5">
                {sec.items.map((item) => (
                  <button
                    key={item.cmd}
                    onClick={() => copy(item.cmd)}
                    className="w-full text-left group p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 hover:border-emerald-500/40 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <code className="text-xs font-mono text-cyan-300 break-all">
                        {item.cmd}
                      </code>
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 shrink-0" />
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

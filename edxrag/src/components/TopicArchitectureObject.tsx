import React from 'react';
import { motion } from 'framer-motion';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  const isChunk = topicId.includes('parsing') || topicId.includes('chunk') || topicId.includes('contextual') || topicId.includes('acl');
  const isIdx = topicId.includes('ann') || topicId.includes('hnsw') || topicId.includes('ivf') || topicId.includes('pgvector');
  const isHyb = topicId.includes('sku') || topicId.includes('bm25') || topicId.includes('rrf') || topicId.includes('rewrit') || topicId.includes('sync');
  const isRer = topicId.includes('cross') || topicId.includes('ragas') || topicId.includes('citation') || topicId.includes('semantic-cache');

  const labelLeft = isChunk
    ? 'Layout Markdown + Breadcrumb'
    : isIdx
    ? 'HNSW / DiskANN Index'
    : isHyb
    ? 'Dense Vec + Sparse BM25'
    : isRer
    ? 'Hybrid Top-50 Candidates'
    : 'Normalized MRL Embeddings';

  const labelMid = isChunk
    ? 'Parent-Child + Pre-Filter ACL'
    : isIdx
    ? 'ef_search + int8 Quantize'
    : isHyb
    ? 'RRF (1 / (60 + rank))'
    : isRer
    ? 'Cross-Encoder Rerank -> Top-5'
    : 'Cosine / Dot Product Index';

  const labelRight = isChunk
    ? 'Zero-Leak Authorized Chunks'
    : isIdx
    ? '<10ms Search @ 98% Recall'
    : isHyb
    ? 'Concepts + Exact SKUs Hit!'
    : isRer
    ? 'Grounded [chunk_id] Answer'
    : 'Compact High-Recall Vectors';

  return (
    <div className="rounded-xl border border-slate-800 bg-[#030807] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        RAG Retrieval &amp; Grounding Flow
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">STAGE 01</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelLeft}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-cyan-400">VECTOR / FUSION</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelMid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-amber-400">OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelRight}</div>
        </motion.div>
      </div>
    </div>
  );
};

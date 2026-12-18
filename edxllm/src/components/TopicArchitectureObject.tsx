import React from 'react';
import { motion } from 'framer-motion';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  const isStruct = topicId.includes('json') || topicId.includes('pydantic') || topicId.includes('function') || topicId.includes('parallel') || topicId.includes('streaming') || topicId.includes('reasoning');
  const isPrompt = topicId.includes('xml') || topicId.includes('few-shot') || topicId.includes('chain') || topicId.includes('injection') || topicId.includes('routing');
  const isEval = topicId.includes('eval') || topicId.includes('golden') || topicId.includes('deterministic') || topicId.includes('judge') || topicId.includes('bias');
  const isLora = topicId.includes('finetune') || topicId.includes('dataset') || topicId.includes('lora') || topicId.includes('loss') || topicId.includes('dpo');

  const labelLeft = isStruct
    ? 'JSON Schema / Tool Spec'
    : isPrompt
    ? 'Developer Rules + XML Data'
    : isEval
    ? 'Golden Eval Dataset'
    : isLora
    ? 'Curated ChatML JSONL'
    : 'BPE Tokens + Static Prefix';

  const labelMid = isStruct
    ? 'Constrained Decoding / Loop'
    : isPrompt
    ? 'Model Router + HITL Guard'
    : isEval
    ? 'Code Asserts -> Binary Judge'
    : isLora
    ? '4-bit QLoRA (A × B) + DPO'
    : 'Prefill KV Cache -> Decode';

  const labelRight = isStruct
    ? '100% Typed Output'
    : isPrompt
    ? 'Safe Fast Response'
    : isEval
    ? 'CI Regression Gate'
    : isLora
    ? 'vLLM PagedAttention (FP8)'
    : 'Low TTFT & 75% Cost Savings';

  return (
    <div className="rounded-xl border border-slate-800 bg-[#06040c] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        LLM Inference &amp; Adaptation Architecture
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-amber-400">INPUT / DATA</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelLeft}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-fuchsia-500/30 bg-fuchsia-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-fuchsia-400">ENGINE / GUARD</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelMid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">PRODUCTION OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelRight}</div>
        </motion.div>
      </div>
    </div>
  );
};

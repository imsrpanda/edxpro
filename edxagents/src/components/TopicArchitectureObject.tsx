import React from 'react';
import { motion } from 'framer-motion';
import { PlaygroundType } from '../types';

interface TopicArchitectureObjectProps {
  topicId: string;
  playgroundType?: PlaygroundType;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ playgroundType }) => {
  const mode = playgroundType || 'react';

  const config: Record<PlaygroundType, { left: string; mid: string; right: string; title: string }> = {
    react: {
      title: 'Single-Agent Control Loop Architecture',
      left: 'Goal + Typed Tool Schemas',
      mid: 'LLM Reason <-> Action -> Observe',
      right: 'Bounded Final Answer'
    },
    memory: {
      title: 'Agent Memory & Planning Architecture',
      left: 'Working + Episodic + Semantic',
      mid: 'Planner <-> Compaction Engine',
      right: 'Focused Context & HITL Gate'
    },
    mcp: {
      title: 'MCP & Sandboxed Execution Architecture',
      left: 'Host App + MCP Client',
      mid: 'JSON-RPC 2.0 <-> Sandbox / Server',
      right: 'Isolated Verified Result'
    },
    orchestration: {
      title: 'Multi-Agent Orchestration Architecture',
      left: 'Supervisor / Graph Router',
      mid: 'Sub-Agents (Fan-Out / Handoff)',
      right: 'Checkpointed Merged State'
    },
    swarm: {
      title: 'Emergent Swarm Coordination Architecture',
      left: 'Shared Board + Roster Briefs',
      mid: 'Parallel Workers (Isolated Worktrees)',
      right: 'Verifier-Gated Convergence'
    },
    evals: {
      title: 'Production Evals & Security Architecture',
      left: 'Trajectory Traces + Test Suite',
      mid: 'pass^k Scorer + Trifecta Guard',
      right: 'Auditable Safe Deployment'
    }
  };

  const flow = config[mode];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#05090f] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        {flow.title}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">INPUT / STATE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.left}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-cyan-400">LOOP / PROTOCOL</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.mid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-indigo-400">PRODUCTION OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.right}</div>
        </motion.div>
      </div>
    </div>
  );
};

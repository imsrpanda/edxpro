import React from 'react';
import { motion } from 'framer-motion';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  const isOidc = topicId.includes('oidc') || topicId.includes('secrets') || topicId.includes('sha') || topicId.includes('pull-request');
  const isGitops = topicId.includes('gitops') || topicId.includes('argocd') || topicId.includes('drift') || topicId.includes('canary') || topicId.includes('kustomize');
  const isRelease = topicId.includes('semver') || topicId.includes('changelog') || topicId.includes('publishing') || topicId.includes('sbom');

  const labelLeft = isOidc
    ? 'Runner (id-token: write)'
    : isGitops
    ? 'GitOps Manifest Repo'
    : isRelease
    ? 'Conventional Commits'
    : 'Git Push / PR Event';

  const labelMid = isOidc
    ? 'OIDC JWT -> STS Trust Policy'
    : isGitops
    ? 'ArgoCD Pull & Sync Waves'
    : isRelease
    ? 'Release PR + SLSA Provenance'
    : 'DAG Runner / Cache / Matrix';

  const labelRight = isOidc
    ? 'Short-Lived Cloud Token'
    : isGitops
    ? 'Self-Healed K8s / Rollout'
    : isRelease
    ? 'Immutable Tag + Registry'
    : 'Green Check & Artifact';

  return (
    <div className="rounded-xl border border-slate-800 bg-[#05070e] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        Pipeline &amp; Delivery Architecture Flow
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-indigo-400">STAGE 01</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelLeft}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-violet-500/30 bg-violet-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-violet-400">CONTROL PLANE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelMid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-cyan-400">OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelRight}</div>
        </motion.div>
      </div>
    </div>
  );
};

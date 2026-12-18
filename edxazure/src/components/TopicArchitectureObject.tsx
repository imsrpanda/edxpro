import React from 'react';
import { motion } from 'framer-motion';

interface TopicArchitectureObjectProps {
  topicId: string;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ topicId }) => {
  const isState = topicId.includes('state') || topicId.includes('module') || topicId.includes('workspace') || topicId.includes('moved') || topicId.includes('oidc');
  const isNet = topicId.includes('vnet') || topicId.includes('nsg') || topicId.includes('peering') || topicId.includes('private') || topicId.includes('gateway');
  const isCont = topicId.includes('acr') || topicId.includes('container') || topicId.includes('keda') || topicId.includes('dapr') || topicId.includes('aks');
  const isIam = topicId.includes('entra') || topicId.includes('rbac') || topicId.includes('managed') || topicId.includes('vault') || topicId.includes('policy') || topicId.includes('finops');
  const isData = topicId.includes('databases') || topicId.includes('servicebus') || topicId.includes('monitor');

  const labelLeft = isState
    ? 'Git HCL + OIDC Plan'
    : isNet
    ? 'VNet / NSG / ASG'
    : isCont
    ? 'ACR + Workload Identity'
    : isIam
    ? 'Entra ID + Management Group'
    : isData
    ? 'App / Private Endpoint'
    : 'Declarative HCL';

  const labelMid = isState
    ? 'Azure Blob State + Lease Lock'
    : isNet
    ? 'Hub Firewall + Private Link DNS'
    : isCont
    ? 'ACA (KEDA/Dapr) / AKS Overlay'
    : isIam
    ? 'Data-Plane RBAC + Azure Policy'
    : isData
    ? 'Zone-Redundant DB / Service Bus'
    : 'Terraform Plan DAG';

  const labelRight = isState
    ? 'Zero-Drift Infrastructure'
    : isNet
    ? 'Zero-Public-IP Traffic'
    : isCont
    ? 'Autocaled Resilient Pods'
    : isIam
    ? 'Lock-Protected + FinOps Budget'
    : isData
    ? 'Log Analytics + App Insights'
    : 'Idempotent Azure ARM';

  return (
    <div className="rounded-xl border border-slate-800 bg-[#040814] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        Azure &amp; IaC Architecture Flow
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-sky-400">LAYER 01</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelLeft}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-indigo-400">AZURE CONTROL / DATA</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelMid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{labelRight}</div>
        </motion.div>
      </div>
    </div>
  );
};

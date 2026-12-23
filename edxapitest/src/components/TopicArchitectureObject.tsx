import React from 'react';
import { motion } from 'framer-motion';
import { PlaygroundType } from '../types';

interface TopicArchitectureObjectProps {
  topicId: string;
  playgroundType?: PlaygroundType;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ playgroundType }) => {
  const mode = playgroundType || 'http';

  const config: Record<PlaygroundType, { left: string; mid: string; right: string; title: string }> = {
    http: {
      title: 'HTTP Request & Assertion Pipeline',
      left: 'Method + Headers + Body',
      mid: 'Bruno / Postman / CLI Runner',
      right: 'Status + Schema + Chain Vars'
    },
    schema: {
      title: 'Contract & Negative Validation Flow',
      left: 'Valid + Boundary + Bad Payloads',
      mid: 'JSON Schema & Idempotency Check',
      right: 'Zero Breaking Drift'
    },
    security: {
      title: 'Auth, RBAC & API Security Gate',
      left: 'JWT / OAuth 2.1 / HMAC Webhook',
      mid: 'BOLA / Rate-Limit / Fuzz Probe',
      right: '401 / 403 / 429 Enforced'
    },
    contract: {
      title: 'Code-First, Mocks & Pact Architecture',
      left: 'REST Assured / Playwright / pytest',
      mid: 'WireMock / MSW <-> Pact Broker',
      right: 'Verified Microservice Contract'
    },
    load: {
      title: 'k6 Load & Production Monitoring Flow',
      left: 'VUs / Spike / Soak Profiles',
      mid: 'k6 Thresholds + OTel traceparent',
      right: 'p95/p99 SLO & Drift Alerts'
    }
  };

  const flow = config[mode];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#04080d] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        {flow.title}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-cyan-400">INPUT / PROBE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.left}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-sky-400">VALIDATOR / ENGINE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.mid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">QUALITY GATE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.right}</div>
        </motion.div>
      </div>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { PlaygroundType } from '../types';

interface TopicArchitectureObjectProps {
  topicId: string;
  playgroundType?: PlaygroundType;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ playgroundType }) => {
  const mode = playgroundType || 'locator';

  const config: Record<PlaygroundType, { left: string; mid: string; right: string; title: string }> = {
    locator: {
      title: 'WebDriver W3C & Locator Architecture',
      left: 'Test Script + By Locator',
      mid: 'W3C HTTP JSON -> Browser Driver',
      right: 'DOM Action & Verified State'
    },
    waits: {
      title: 'Synchronization & Anti-Flake Architecture',
      left: 'Dynamic Async DOM Event',
      mid: 'WebDriverWait / FluentWait Poll',
      right: 'Stable Actionability Pass'
    },
    pom: {
      title: 'Framework & ThreadLocal Architecture',
      left: 'Test Data + Config Profile',
      mid: 'ThreadLocal Driver + Clean POM',
      right: 'Isolated Parallel Execution'
    },
    bidi: {
      title: 'WebDriver BiDi & Hybrid Testing Architecture',
      left: 'REST API Seed / Auth Cookie',
      mid: 'BiDi Socket <-> Browser DevTools',
      right: 'Fast UI + Network/A11y Audit'
    },
    grid: {
      title: 'Selenium Grid 4 Distributed Architecture',
      left: 'CI Runner (RemoteWebDriver)',
      mid: 'Router -> Distributor -> Session Map',
      right: 'Docker Nodes + Video/Allure'
    }
  };

  const flow = config[mode];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#040907] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        {flow.title}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-green-400">INPUT / TRIGGER</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.left}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-teal-500/30 bg-teal-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-teal-400">PROTOCOL / ENGINE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.mid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-amber-400">RELIABLE OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.right}</div>
        </motion.div>
      </div>
    </div>
  );
};

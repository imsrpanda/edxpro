import React from 'react';
import { motion } from 'framer-motion';
import { PlaygroundType } from '../types';

interface TopicArchitectureObjectProps {
  topicId: string;
  playgroundType?: PlaygroundType;
}

export const TopicArchitectureObject: React.FC<TopicArchitectureObjectProps> = ({ playgroundType }) => {
  const mode = playgroundType || 'gherkin';

  const config: Record<PlaygroundType, { left: string; mid: string; right: string; title: string }> = {
    gherkin: {
      title: 'Three Amigos & Declarative BDD Flow',
      left: 'Product + Dev + QA Discovery',
      mid: 'Rule + Given / When / Then',
      right: 'Living Executable Spec'
    },
    expressions: {
      title: 'Step Binding & Typed Parsing Flow',
      left: '.feature Scenario Step',
      mid: 'Cucumber Expression / DataTableType',
      right: 'Typed Step Definition Args'
    },
    hooks: {
      title: 'Lifecycle Hooks, Tags & DI Flow',
      left: 'Tag Filter (--tags expression)',
      mid: '@Before -> Scenario (DI) -> @After',
      right: 'Clean State & Failure Attach'
    },
    layers: {
      title: 'Clean BDD Layering Architecture',
      left: 'Feature File (Behavior)',
      mid: 'Step Defs (Glue + DI World)',
      right: 'Page Objects & REST API Clients'
    },
    parallel: {
      title: 'Parallel CI & Living Docs Pipeline',
      left: 'JUnit 5 / cucumber-js --parallel',
      mid: 'Isolated Workers + rerun.txt',
      right: 'Allure / HTML Living Docs'
    }
  };

  const flow = config[mode];

  return (
    <div className="rounded-xl border border-slate-800 bg-[#050904] p-4">
      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
        {flow.title}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-lime-500/30 bg-lime-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-lime-400">INPUT / SPEC</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.left}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-emerald-400">GLUE / ENGINE</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.mid}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center"
        >
          <div className="text-[10px] font-mono text-amber-400">OUTCOME</div>
          <div className="text-xs font-semibold text-white mt-0.5">{flow.right}</div>
        </motion.div>
      </div>
    </div>
  );
};

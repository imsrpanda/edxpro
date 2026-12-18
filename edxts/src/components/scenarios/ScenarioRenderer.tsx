import React from 'react';
import { TopicArchitectureObject } from '../TopicArchitectureObject';
import { DefaultScenarioFallback } from './DefaultScenarioFallback';

interface ScenarioRendererProps {
  topicId: string;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topicId }) => {
  return (
    <div className="space-y-6">
      {/* Interactive Visual Architecture Workbench */}
      <TopicArchitectureObject topicId={topicId} />
      
      {/* Live V8 Runtime Simulation Bench */}
      <DefaultScenarioFallback topicId={topicId} />
    </div>
  );
};

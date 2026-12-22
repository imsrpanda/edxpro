import React from 'react';
import { Topic } from '../types';
import { LiveAgentPlayground } from './scenarios/LiveAgentPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'react';
  return <LiveAgentPlayground mode={mode} />;
};

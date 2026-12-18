import React from 'react';
import { Topic } from '../types';
import { LiveLinuxPlayground } from './scenarios/LiveLinuxPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'permissions';
  return <LiveLinuxPlayground mode={mode} />;
};

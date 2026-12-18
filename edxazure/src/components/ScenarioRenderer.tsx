import React from 'react';
import { Topic } from '../types';
import { LiveAzurePlayground } from './scenarios/LiveAzurePlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'terraform';
  return <LiveAzurePlayground mode={mode} />;
};

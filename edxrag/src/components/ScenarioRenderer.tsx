import React from 'react';
import { Topic } from '../types';
import { LiveRagPlayground } from './scenarios/LiveRagPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'embeddings';
  return <LiveRagPlayground mode={mode} />;
};

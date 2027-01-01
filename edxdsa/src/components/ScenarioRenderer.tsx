import React from 'react';
import { Topic } from '../types';
import { LiveDsaPlayground } from './scenarios/LiveDsaPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  return <LiveDsaPlayground mode={topic.playgroundType || 'bigO'} />;
};

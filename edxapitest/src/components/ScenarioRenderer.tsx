import React from 'react';
import { Topic } from '../types';
import { LiveApiTestPlayground } from './scenarios/LiveApiTestPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'http';
  return <LiveApiTestPlayground mode={mode} />;
};

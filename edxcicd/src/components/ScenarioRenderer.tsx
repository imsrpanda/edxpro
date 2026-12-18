import React from 'react';
import { Topic } from '../types';
import { LiveCicdPlayground } from './scenarios/LiveCicdPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'triggers';
  return <LiveCicdPlayground mode={mode} />;
};

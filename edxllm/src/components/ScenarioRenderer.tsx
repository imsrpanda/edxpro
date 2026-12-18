import React from 'react';
import { Topic } from '../types';
import { LiveLlmPlayground } from './scenarios/LiveLlmPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'tokens';
  return <LiveLlmPlayground mode={mode} />;
};

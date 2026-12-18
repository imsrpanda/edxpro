import React from 'react';
import { Topic } from '../../types';
import { LiveApiPlayground } from './LiveApiPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  return <LiveApiPlayground type={topic.playgroundType || 'rest'} />;
};

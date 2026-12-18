import React from 'react';
import { Topic } from '../../types';
import { LiveDockerPlayground } from './LiveDockerPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  return <LiveDockerPlayground type={topic.playgroundType || 'namespaces'} />;
};

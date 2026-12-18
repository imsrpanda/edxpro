import React from 'react';
import { Topic } from '../../types';
import { LivePostgresPlayground } from './LivePostgresPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  return <LivePostgresPlayground type={topic.playgroundType || 'mvcc'} />;
};

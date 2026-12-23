import React from 'react';
import { Topic } from '../types';
import { LiveCucumberPlayground } from './scenarios/LiveCucumberPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'gherkin';
  return <LiveCucumberPlayground mode={mode} />;
};

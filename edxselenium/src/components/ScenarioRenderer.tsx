import React from 'react';
import { Topic } from '../types';
import { LiveSeleniumPlayground } from './scenarios/LiveSeleniumPlayground';

interface ScenarioRendererProps {
  topic: Topic;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topic }) => {
  const mode = topic.playgroundType || 'locator';
  return <LiveSeleniumPlayground mode={mode} />;
};

import React from 'react';
import { Topic } from '../types';
import {
  LivePlaywrightPlayground,
  PlaywrightPlaygroundMode,
} from './scenarios/LivePlaywrightPlayground';

interface Props {
  topic: Topic;
}

const inferPlaygroundMode = (topic: Topic): PlaywrightPlaygroundMode => {
  if (topic.playgroundType) return topic.playgroundType;
  if (topic.id.includes('pom') || topic.id.includes('fixture') || topic.id.includes('worker')) {
    return 'fixtures';
  }
  if (topic.id.includes('storage') || topic.id.includes('auth') || topic.id.includes('multi')) {
    return 'auth';
  }
  if (topic.id.includes('route') || topic.id.includes('network') || topic.id.includes('har')) {
    return 'network';
  }
  if (topic.id.includes('trace') || topic.id.includes('shard') || topic.id.includes('visual')) {
    return 'traces';
  }
  return 'locators';
};

export const ScenarioRenderer: React.FC<Props> = ({ topic }) => {
  const mode = inferPlaygroundMode(topic);
  return <LivePlaywrightPlayground mode={mode} />;
};

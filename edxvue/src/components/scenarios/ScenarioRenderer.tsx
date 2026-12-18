import React from 'react';
import { RefVsReactiveDemo } from './RefVsReactiveDemo';
import { WatchVsWatchEffectDemo } from './WatchVsWatchEffectDemo';
import { ProvideInjectTreeDemo } from './ProvideInjectTreeDemo';
import { KeepAliveTeleportDemo } from './KeepAliveTeleportDemo';
import { PiniaStoreDemo } from './PiniaStoreDemo';
import { VMemoPerformanceDemo } from './VMemoPerformanceDemo';
import { OptionsVsScriptSetupDemo } from './OptionsVsScriptSetupDemo';
import { TransitionAnimationDemo } from './TransitionAnimationDemo';
import { DefaultScenarioFallback } from './DefaultScenarioFallback';

interface ScenarioRendererProps {
  topicId: string;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topicId }) => {
  if (topicId.includes('ref-vs-reactive') || topicId.includes('reactivity-under-the-hood')) {
    return <RefVsReactiveDemo />;
  }

  if (topicId.includes('watch') || topicId.includes('watcheffect')) {
    return <WatchVsWatchEffectDemo />;
  }

  if (topicId.includes('provide-inject') || topicId.includes('dependency-tree')) {
    return <ProvideInjectTreeDemo />;
  }

  if (topicId.includes('keepalive') || topicId.includes('teleport')) {
    return <KeepAliveTeleportDemo />;
  }

  if (topicId.includes('pinia')) {
    return <PiniaStoreDemo />;
  }

  if (topicId.includes('transition') || topicId.includes('animation')) {
    return <TransitionAnimationDemo />;
  }

  if (topicId.includes('memo') || topicId.includes('performance')) {
    return <VMemoPerformanceDemo />;
  }

  if (topicId.includes('options-vs-script-setup')) {
    return <OptionsVsScriptSetupDemo />;
  }

  // Fallback scenario for other topics
  return <DefaultScenarioFallback topicId={topicId} />;
};

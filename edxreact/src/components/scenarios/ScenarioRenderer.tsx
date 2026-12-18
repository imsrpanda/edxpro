import React from 'react';
import { DeclarativeVsImperative } from './DeclarativeVsImperative';
import { JsxUnderTheHood } from './JsxUnderTheHood';
import { ComponentsAndProps } from './ComponentsAndProps';
import { VirtualDomDiffing } from './VirtualDomDiffing';
import { KeysAndStateReset } from './KeysAndStateReset';
import { UseStateBatching } from './UseStateBatching';
import { ImmutableStateUpdates } from './ImmutableStateUpdates';
import { LiftingStateUp } from './LiftingStateUp';
import { ControlledVsUncontrolled } from './ControlledVsUncontrolled';
import { UseEffectCleanup } from './UseEffectCleanup';
import { YouMightNotNeedAnEffect } from './YouMightNotNeedAnEffect';
import { UseLayoutEffectFlicker } from './UseLayoutEffectFlicker';
import { UseRefEscapeHatch } from './UseRefEscapeHatch';
import { PortalsAndImperativeHandle } from './PortalsAndImperativeHandle';
import { RerenderMemoCascade } from './RerenderMemoCascade';
import { UseCallbackUseMemoBench } from './UseCallbackUseMemoBench';
import { VirtualizedListDemo } from './VirtualizedListDemo';
import { CodeSplittingAndUseId } from './CodeSplittingAndUseId';
import { ContextApiArchitecture } from './ContextApiArchitecture';
import { UseReducerLaunchpad } from './UseReducerLaunchpad';
import { CustomHooksArsenal } from './CustomHooksArsenal';
import { UseTransitionDemo } from './UseTransitionDemo';
import { UseDeferredValueDemo } from './UseDeferredValueDemo';
import { SuspenseErrorBoundaries } from './SuspenseErrorBoundaries';
import { ReactFiberVisualizer } from './ReactFiberVisualizer';
import { RoutingAndProtectedLayouts } from './RoutingAndProtectedLayouts';
import { RouteAndComponentLazyLoading } from './RouteAndComponentLazyLoading';
import { ZustandVsReduxToolkit } from './ZustandVsReduxToolkit';
import { ServerStateTanStack } from './ServerStateTanStack';
import { ProductionFormsAndTesting } from './ProductionFormsAndTesting';

export const ScenarioRenderer: React.FC<{ topicId: string }> = ({ topicId }) => {
  switch (topicId) {
    // Chapter 1: Core Mental Model & Foundations
    case 'declarative-vs-imperative':
      return <DeclarativeVsImperative />;
    case 'jsx-under-the-hood':
      return <JsxUnderTheHood />;
    case 'components-and-props':
      return <ComponentsAndProps />;
    case 'virtual-dom-and-diffing':
      return <VirtualDomDiffing />;
    case 'keys-and-state-reset':
      return <KeysAndStateReset />;

    // Chapter 2: State & Interactivity
    case 'usestate-and-batching':
      return <UseStateBatching />;
    case 'immutable-state-updates':
      return <ImmutableStateUpdates />;
    case 'lifting-state-up':
      return <LiftingStateUp />;
    case 'controlled-vs-uncontrolled':
      return <ControlledVsUncontrolled />;

    // Chapter 3: Lifecycle & Side Effects
    case 'useeffect-and-cleanup':
      return <UseEffectCleanup />;
    case 'you-might-not-need-an-effect':
      return <YouMightNotNeedAnEffect />;
    case 'uselayouteffect-vs-useeffect':
      return <UseLayoutEffectFlicker />;
    case 'useref-escape-hatch':
      return <UseRefEscapeHatch />;
    case 'portals-and-imperative-handle':
      return <PortalsAndImperativeHandle />;

    // Chapter 4: Performance & Optimization Architecture
    case 'rerender-cascades-and-memo':
      return <RerenderMemoCascade />;
    case 'usecallback-and-usememo':
      return <UseCallbackUseMemoBench />;
    case 'virtualized-lists':
      return <VirtualizedListDemo />;
    case 'code-splitting-and-useid':
      return <CodeSplittingAndUseId />;

    // Chapter 5: State Architecture & Design Patterns
    case 'context-api-architecture':
      return <ContextApiArchitecture />;
    case 'usereducer-state-machine':
      return <UseReducerLaunchpad />;
    case 'custom-hooks-arsenal':
      return <CustomHooksArsenal />;

    // Chapter 6: Concurrent Mode & Internal Fiber Loop
    case 'concurrent-mode-and-usetransition':
      return <UseTransitionDemo />;
    case 'usedeferredvalue':
      return <UseDeferredValueDemo />;
    case 'suspense-and-error-boundaries':
      return <SuspenseErrorBoundaries />;
    case 'react-fiber-deep-dive':
      return <ReactFiberVisualizer />;

    // Chapter 7: Production Ecosystem & Architecture
    case 'routing-and-protected-layouts':
      return <RoutingAndProtectedLayouts />;
    case 'route-and-component-lazy-loading':
      return <RouteAndComponentLazyLoading />;
    case 'zustand-vs-redux-toolkit':
      return <ZustandVsReduxToolkit />;
    case 'server-state-caching-optimistic':
      return <ServerStateTanStack />;
    case 'production-forms-and-testing':
      return <ProductionFormsAndTesting />;

    default:
      return (
        <div className="p-8 text-center text-slate-500 font-mono text-sm">
          Interactive Scenario loading for topic: {topicId}...
        </div>
      );
  }
};

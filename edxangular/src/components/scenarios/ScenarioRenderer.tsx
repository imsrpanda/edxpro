import React from 'react';
import { StandaloneComponentsDemo } from './StandaloneComponentsDemo';
import { TemplateBindingsDemo } from './TemplateBindingsDemo';
import { ModernControlFlowDemo } from './ModernControlFlowDemo';
import { ContentProjectionPipesLetDemo } from './ContentProjectionPipesLetDemo';
import { SignalInputsOutputsDemo } from './SignalInputsOutputsDemo';
import { SignalsCoreDemo } from './SignalsCoreDemo';
import { LinkedSignalDemo } from './LinkedSignalDemo';
import { RxjsFlatteningOperatorsDemo } from './RxjsFlatteningOperatorsDemo';
import { RxjsSignalsInteropDemo } from './RxjsSignalsInteropDemo';
import { HierarchicalDiDemo } from './HierarchicalDiDemo';
import { ChangeDetectionOnPushDemo } from './ChangeDetectionOnPushDemo';
import { ZonelessAngularDemo } from './ZonelessAngularDemo';
import { ReactiveTypedFormsDemo } from './ReactiveTypedFormsDemo';
import { FunctionalInterceptorsDemo } from './FunctionalInterceptorsDemo';
import { TokenRefreshSecurityDemo } from './TokenRefreshSecurityDemo';
import { DeferrableViewsDemo } from './DeferrableViewsDemo';
import { SignalQueriesDemo } from './SignalQueriesDemo';
import { NgrxSignalsStoreDemo } from './NgrxSignalsStoreDemo';
import { TestingAndProductionDemo } from './TestingAndProductionDemo';
import { DefaultScenarioFallback } from './DefaultScenarioFallback';

export const ScenarioRenderer: React.FC<{ topicId: string }> = ({ topicId }) => {
  switch (topicId) {
    // Chapter 1: The Modern Angular Mental Model & Standalone Era
    case 'standalone-components-era':
      return <StandaloneComponentsDemo />;
    case 'template-syntax-bindings':
      return <TemplateBindingsDemo />;
    case 'modern-control-flow':
      return <ModernControlFlowDemo />;
    case 'content-projection-pipes-let':
      return <ContentProjectionPipesLetDemo />;
    case 'signal-inputs-outputs':
      return <SignalInputsOutputsDemo />;

    // Chapter 2: The Signals Revolution & Reactive Primitives
    case 'signals-core-primitives':
      return <SignalsCoreDemo />;
    case 'linked-signal-state':
      return <LinkedSignalDemo />;
    case 'rxjs-core-flattening-operators':
      return <RxjsFlatteningOperatorsDemo />;
    case 'rxjs-signals-interop':
      return <RxjsSignalsInteropDemo />;
    case 'two-way-model-signals':
      return <SignalInputsOutputsDemo />;

    // Chapter 3: Dependency Injection & Services Arsenal
    case 'hierarchical-di-tree':
    case 'service-scopes-lifecycles':
      return <HierarchicalDiDemo />;

    // Chapter 4: Lifecycle Hooks & Modern Change Detection
    case 'signals-lifecycle-hooks':
      return <SignalQueriesDemo />;
    case 'change-detection-onpush':
      return <ChangeDetectionOnPushDemo />;
    case 'zoneless-angular':
      return <ZonelessAngularDemo />;

    // Chapter 5: Forms, Validation & HTTP Pipeline
    case 'reactive-typed-forms':
    case 'custom-async-validators':
      return <ReactiveTypedFormsDemo />;
    case 'functional-http-interceptors':
      return <TokenRefreshSecurityDemo />;
    case 'angular-resource-api':
      return <FunctionalInterceptorsDemo />;

    // Chapter 6: Routing, Lazy Loading & Deferrable Views
    case 'standalone-routing-input-guards':
    case 'functional-route-guards':
      return <DefaultScenarioFallback topicId="standalone-routing-input-guards" />;
    case 'deferrable-views-defer':
      return <DeferrableViewsDemo />;
    case 'signal-queries-dynamic-components':
    case 'viewcontainer-dynamic-components':
      return <SignalQueriesDemo />;

    // Chapter 7: Enterprise Architecture, Performance & NgRx
    case 'ngrx-signals-store':
    case 'ngrx-component-store':
      return <NgrxSignalsStoreDemo />;
    case 'testing-signals-production-shipping':
      return <TestingAndProductionDemo />;

    default:
      return <DefaultScenarioFallback topicId={topicId} />;
  }
};

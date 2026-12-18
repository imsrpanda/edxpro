import React from 'react';
import { SkeletorHouseBuilderLab } from './SkeletorHouseBuilderLab';
import { SemanticVsDivSoupLab } from './SemanticVsDivSoupLab';
import { DialogPopoverLab } from './DialogPopoverLab';
import { FormValidationLab } from './FormValidationLab';
import { ResponsiveImageArtDirectionLab } from './ResponsiveImageArtDirectionLab';
import { A11yLiveRegionLab } from './A11yLiveRegionLab';
import { WebComponentsShadowDomLab } from './WebComponentsShadowDomLab';
import { DefaultScenarioFallback } from './DefaultScenarioFallback';

interface ScenarioRendererProps {
  topicId: string;
}

export const ScenarioRenderer: React.FC<ScenarioRendererProps> = ({ topicId }) => {
  switch (topicId) {
    case 'why-html-meet-skeletor-web-builder':
      return <SkeletorHouseBuilderLab />;

    case 'clean-structure-semantic-tags-vs-div-soup':
    case 'semantic-document-architecture':
    case 'heading-outline-and-sectioning':
    case 'text-level-semantics-data-time':
      return <SemanticVsDivSoupLab />;

    case 'native-dialog-and-backdrop':
    case 'the-popover-api':
    case 'interactive-disclosure-details-summary':
      return <DialogPopoverLab />;

    case 'form-constraint-validation-validitystate':
    case 'accessible-forms-and-autocomplete':
      return <FormValidationLab />;

    case 'responsive-images-picture-art-direction':
    case 'srcset-sizes-and-avif-webp-ladders':
    case 'modern-image-optimization-loading-priority':
      return <ResponsiveImageArtDirectionLab />;

    case 'accessibility-tree-and-first-rule-of-aria':
    case 'aria-live-regions-screen-readers':
    case 'keyboard-navigation-tabindex-focus-trap':
      return <A11yLiveRegionLab />;

    case 'shadow-dom-and-custom-elements':
    case 'declarative-shadow-dom-and-template-slot':
      return <WebComponentsShadowDomLab />;

    default:
      return <DefaultScenarioFallback topicId={topicId} />;
  }
};

import React from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { ModernTechTemplate } from './ModernTechTemplate';
import { SiliconValleyAtsTemplate } from './SiliconValleyAtsTemplate';
import { MinimalistExecutiveTemplate } from './MinimalistExecutiveTemplate';
import { TwoColumnSidebarTemplate } from './TwoColumnSidebarTemplate';
import { CreativeStudioTemplate } from './CreativeStudioTemplate';
import { NordicCleanTemplate } from './NordicCleanTemplate';
import { CompactOnePagerTemplate } from './CompactOnePagerTemplate';
import { CorporateEmeraldTemplate } from './CorporateEmeraldTemplate';
import { AcademicCvTemplate } from './AcademicCvTemplate';
import { StartupFounderTemplate } from './StartupFounderTemplate';
import { CyberDarkAccentTemplate } from './CyberDarkAccentTemplate';
import { IvyLeagueClassicTemplate } from './IvyLeagueClassicTemplate';
import { GridModernTemplate } from './GridModernTemplate';
import { EditorialMagazineTemplate } from './EditorialMagazineTemplate';
import { HybridTimelineTemplate } from './HybridTimelineTemplate';

interface ResumeRendererProps {
  data: ResumeData;
  theme: ThemeConfig;
  className?: string;
}

export const ResumeRenderer: React.FC<ResumeRendererProps> = ({ data, theme, className = '' }) => {
  const fontClass = {
    sans: 'font-sans',
    jakarta: 'font-jakarta',
    roboto: 'font-roboto',
    serif: 'font-serif',
    display: 'font-display',
    mono: 'font-mono'
  }[theme.fontFamily] || 'font-sans';

  const sizeClass = {
    compact: 'text-[12px]',
    normal: 'text-[13px]',
    relaxed: 'text-[14px]'
  }[theme.fontSize] || 'text-[13px]';

  const spacingClass = {
    compact: 'leading-tight',
    normal: 'leading-normal',
    spacious: 'leading-relaxed'
  }[theme.spacing] || 'leading-normal';

  const renderSelectedTemplate = () => {
    switch (theme.templateId) {
      case 'modern-tech':
        return <ModernTechTemplate data={data} theme={theme} />;
      case 'silicon-valley-ats':
        return <SiliconValleyAtsTemplate data={data} theme={theme} />;
      case 'minimalist-executive':
        return <MinimalistExecutiveTemplate data={data} theme={theme} />;
      case 'two-column-sidebar':
        return <TwoColumnSidebarTemplate data={data} theme={theme} />;
      case 'creative-studio':
        return <CreativeStudioTemplate data={data} theme={theme} />;
      case 'nordic-clean':
        return <NordicCleanTemplate data={data} theme={theme} />;
      case 'compact-one-pager':
        return <CompactOnePagerTemplate data={data} theme={theme} />;
      case 'corporate-emerald':
        return <CorporateEmeraldTemplate data={data} theme={theme} />;
      case 'academic-cv':
        return <AcademicCvTemplate data={data} theme={theme} />;
      case 'startup-founder':
        return <StartupFounderTemplate data={data} theme={theme} />;
      case 'cyber-dark-accent':
        return <CyberDarkAccentTemplate data={data} theme={theme} />;
      case 'ivy-league-classic':
        return <IvyLeagueClassicTemplate data={data} theme={theme} />;
      case 'grid-modern':
        return <GridModernTemplate data={data} theme={theme} />;
      case 'editorial-magazine':
        return <EditorialMagazineTemplate data={data} theme={theme} />;
      case 'hybrid-timeline':
        return <HybridTimelineTemplate data={data} theme={theme} />;
      default:
        return <ModernTechTemplate data={data} theme={theme} />;
    }
  };

  return (
    <div
      id="printable-resume"
      className={`w-full max-w-[850px] mx-auto shadow-2xl rounded-sm print:shadow-none print:m-0 print:max-w-none print:w-full ${fontClass} ${sizeClass} ${spacingClass} ${className}`}
      style={{
        // Define CSS variable for dynamic accent
        ['--theme-accent' as any]: theme.accentColor
      }}
    >
      {renderSelectedTemplate()}
    </div>
  );
};

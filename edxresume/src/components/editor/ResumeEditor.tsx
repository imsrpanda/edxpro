import React, { useState } from 'react';
import { ResumeData, ThemeConfig } from '../../types/resume';
import { PersonalInfoForm } from './PersonalInfoForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { CertificationsForm } from './CertificationsForm';
import { DesignCustomizer } from './DesignCustomizer';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  FolderGit2, 
  Award, 
  Palette, 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  ArrowRight 
} from 'lucide-react';

export type EditorTabType = 'design' | 'personal' | 'experience' | 'skills' | 'education' | 'projects' | 'certifications';

interface ResumeEditorProps {
  data: ResumeData;
  theme: ThemeConfig;
  onDataChange: (data: ResumeData) => void;
  onThemeChange: (theme: ThemeConfig) => void;
  activeTab?: EditorTabType;
  onTabChange?: (tab: EditorTabType) => void;
  onPreview?: () => void;
}

export const ResumeEditor: React.FC<ResumeEditorProps> = ({
  data,
  theme,
  onDataChange,
  onThemeChange,
  activeTab: controlledTab,
  onTabChange: controlledOnTabChange,
  onPreview
}) => {
  const [internalTab, setInternalTab] = useState<EditorTabType>('design');

  const activeTab = controlledTab !== undefined ? controlledTab : internalTab;
  const handleTabClick = (tab: EditorTabType) => {
    if (controlledOnTabChange) {
      controlledOnTabChange(tab);
    } else {
      setInternalTab(tab);
    }
  };

  const tabs: { id: EditorTabType; shortLabel: string; fullLabel: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'design', shortLabel: 'Template', fullLabel: 'Template & Style', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'personal', shortLabel: 'Bio', fullLabel: 'Personal Info', icon: <User className="w-3.5 h-3.5" /> },
    { id: 'experience', shortLabel: 'Experience', fullLabel: 'Work Experience', icon: <Briefcase className="w-3.5 h-3.5" />, badge: data.experiences.length },
    { id: 'skills', shortLabel: 'Skills', fullLabel: 'Skills & Tech', icon: <Code2 className="w-3.5 h-3.5" />, badge: data.skillCategories.length },
    { id: 'education', shortLabel: 'Education', fullLabel: 'Education', icon: <GraduationCap className="w-3.5 h-3.5" />, badge: data.educations.length },
    { id: 'projects', shortLabel: 'Projects', fullLabel: 'Projects', icon: <FolderGit2 className="w-3.5 h-3.5" />, badge: data.projects.length },
    { id: 'certifications', shortLabel: 'Certs', fullLabel: 'Certifications', icon: <Award className="w-3.5 h-3.5" />, badge: data.certifications.length }
  ];

  const currentTabIndex = tabs.findIndex(t => t.id === activeTab);
  const prevTab = currentTabIndex > 0 ? tabs[currentTabIndex - 1] : null;
  const nextTab = currentTabIndex < tabs.length - 1 ? tabs[currentTabIndex + 1] : null;
  const progressPercent = Math.round(((currentTabIndex + 1) / tabs.length) * 100);

  return (
    <div className="flex flex-col h-full bg-slate-950/70 border border-slate-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
      {/* 1. Editor Tabs Navigation Strip */}
      <div className="flex items-center gap-1 sm:gap-1.5 p-1.5 sm:p-2 bg-slate-900/90 border-b border-slate-800 overflow-x-auto custom-scrollbar">
        {tabs.map((tab, idx) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.fullLabel}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isActive ? 'bg-blue-800 text-white' : 'bg-slate-800 text-slate-300'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 2. Mobile Section Stepper Banner (Visible on mobile/tablets < 1024px) */}
      <div className="lg:hidden bg-slate-900/70 border-b border-slate-800/80 px-3 py-2">
        <div className="flex items-center justify-between text-xs">
          <button
            onClick={() => prevTab && handleTabClick(prevTab.id)}
            disabled={!prevTab}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${
              prevTab ? 'text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer' : 'text-slate-600 cursor-not-allowed opacity-50'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-[11px]">Prev</span>
          </button>

          <div className="text-center font-medium">
            <span className="text-[11px] text-blue-400 font-mono font-bold">Step {currentTabIndex + 1} of {tabs.length}:</span>{' '}
            <span className="text-white font-bold">{tabs[currentTabIndex]?.fullLabel}</span>
          </div>

          <button
            onClick={() => nextTab && handleTabClick(nextTab.id)}
            disabled={!nextTab}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${
              nextTab ? 'text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer' : 'text-slate-600 cursor-not-allowed opacity-50'
            }`}
          >
            <span className="text-[11px]">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Thin progress bar */}
        <div className="w-full bg-slate-800 h-1 rounded-full mt-2 overflow-hidden">
          <div 
            className="bg-blue-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 3. Tab Form Content Panel */}
      <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 custom-scrollbar pb-24 lg:pb-6 space-y-6">
        {activeTab === 'design' && (
          <DesignCustomizer theme={theme} onChange={onThemeChange} />
        )}
        {activeTab === 'personal' && (
          <PersonalInfoForm data={data.personal} onChange={(p) => onDataChange({ ...data, personal: p })} />
        )}
        {activeTab === 'experience' && (
          <ExperienceForm experiences={data.experiences} onChange={(e) => onDataChange({ ...data, experiences: e })} />
        )}
        {activeTab === 'skills' && (
          <SkillsForm categories={data.skillCategories} onChange={(s) => onDataChange({ ...data, skillCategories: s })} />
        )}
        {activeTab === 'education' && (
          <EducationForm educations={data.educations} onChange={(edu) => onDataChange({ ...data, educations: edu })} />
        )}
        {activeTab === 'projects' && (
          <ProjectsForm projects={data.projects} onChange={(proj) => onDataChange({ ...data, projects: proj })} />
        )}
        {activeTab === 'certifications' && (
          <CertificationsForm certifications={data.certifications} onChange={(c) => onDataChange({ ...data, certifications: c })} />
        )}

        {/* 4. Bottom Guided Step Flow (Super Helpful on Mobile) */}
        <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
          {onPreview && (
            <button
              onClick={onPreview}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-blue-400" />
              <span>Preview Live</span>
            </button>
          )}

          {nextTab ? (
            <button
              onClick={() => handleTabClick(nextTab.id)}
              className="ml-auto px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>Continue to {nextTab.fullLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            onPreview && (
              <button
                onClick={onPreview}
                className="ml-auto px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition-all cursor-pointer"
              >
                <span>Finished! View Final Resume</span>
                <Eye className="w-3.5 h-3.5" />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

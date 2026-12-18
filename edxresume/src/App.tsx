import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ResumeEditor, EditorTabType } from './components/editor/ResumeEditor';
import { ResumePreviewStage } from './components/preview/ResumePreviewStage';
import { ResumeRenderer } from './components/templates/ResumeRenderer';
import { ResumeData, ThemeConfig } from './types/resume';
import { sampleSeniorEngineer } from './data/sampleResumes';
import { templates } from './data/templates';
import { Sliders, Eye, Palette, Printer, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const STORAGE_KEY_DATA = 'edxresume_data_v1';
const STORAGE_KEY_THEME = 'edxresume_theme_v1';

export const App: React.FC = () => {
  // Load saved data or default to Senior Engineer
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return sampleSeniorEngineer;
  });

  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_THEME);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      templateId: 'modern-tech',
      accentColor: '#2563eb',
      fontFamily: 'sans',
      fontSize: 'normal',
      spacing: 'normal'
    };
  });

  // Responsive default viewMode: mobile screens start on 'editor'
  const [viewMode, setViewMode] = useState<'split' | 'editor' | 'preview'>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      return 'editor';
    }
    return 'split';
  });

  const [editorActiveTab, setEditorActiveTab] = useState<EditorTabType>('design');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Auto-save to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(resumeData));
    } catch (e) {
      console.error(e);
    }
  }, [resumeData]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_THEME, JSON.stringify(themeConfig));
    } catch (e) {
      console.error(e);
    }
  }, [themeConfig]);

  // Handle window resize between mobile and desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024 && viewMode === 'split') {
        setViewMode('editor');
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [viewMode]);

  // Handle Print / Save as PDF
  const handlePrint = () => {
    window.print();
  };

  // Export JSON file
  const handleExportJson = () => {
    const jsonStr = JSON.stringify(resumeData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (resumeData.personal.fullName || 'resume').toLowerCase().replace(/\s+/g, '_');
    link.href = url;
    link.download = `${safeName}_resume.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Import JSON file
  const handleImportJson = (imported: ResumeData) => {
    setResumeData(imported);
    confetti({ particleCount: 30, spread: 50 });
  };

  // Copy Clean Plain Text for ATS job portals
  const handleCopyText = () => {
    const { personal, experiences, educations, skillCategories, projects, certifications } = resumeData;
    let text = `${personal.fullName.toUpperCase()}\n${personal.title}\n${personal.email} | ${personal.phone} | ${personal.location}\n`;
    if (personal.website) text += `Website: ${personal.website}\n`;
    if (personal.linkedin) text += `LinkedIn: ${personal.linkedin}\n`;
    if (personal.github) text += `GitHub: ${personal.github}\n`;
    text += `\nSUMMARY:\n${personal.summary}\n`;

    if (experiences.length > 0) {
      text += `\nEXPERIENCE:\n`;
      experiences.forEach(exp => {
        text += `\n${exp.role} — ${exp.company} (${exp.location})\n${exp.startDate} - ${exp.isCurrent ? 'Present' : exp.endDate}\n`;
        exp.bullets.forEach(b => { text += `• ${b}\n`; });
      });
    }

    if (skillCategories.length > 0) {
      text += `\nSKILLS:\n`;
      skillCategories.forEach(cat => {
        text += `${cat.name}: ${cat.skills.join(', ')}\n`;
      });
    }

    if (projects.length > 0) {
      text += `\nPROJECTS:\n`;
      projects.forEach(p => {
        text += `\n${p.title} (${p.techStack.join(', ')})\n`;
        p.bullets.forEach(b => { text += `• ${b}\n`; });
      });
    }

    if (educations.length > 0) {
      text += `\nEDUCATION:\n`;
      educations.forEach(edu => {
        text += `${edu.degree} in ${edu.fieldOfStudy} — ${edu.institution} (${edu.startDate} - ${edu.endDate})\n`;
      });
    }

    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const currentTemplate = templates.find(t => t.id === themeConfig.templateId) || templates[0];

  return (
    <>
      {/* 1. Main Interactive Studio (Editor & Preview Canvas) - Completely hidden in print */}
      <div className="print:hidden min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white pb-16 lg:pb-0">
        {/* Top Navigation */}
        <Navbar
          onLoadSample={(s) => setResumeData(s)}
          onPrint={handlePrint}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onCopyText={handleCopyText}
          isCopied={isCopied}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Main Studio Workspace */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-2.5 sm:p-6 lg:p-8 flex flex-col">
          {/* Template & Active Style Ribbon */}
          <div className="flex items-center justify-between pb-2.5 text-xs font-mono text-slate-400 print:hidden flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 hidden xs:inline">Template:</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-blue-950/70 border border-blue-800 text-blue-300 font-bold">
                {currentTemplate.name}
              </span>
              <span className="text-slate-600 hidden sm:inline">&bull;</span>
              <span className="hidden sm:inline text-slate-400">{currentTemplate.category}</span>
            </div>

            <div className="text-[11px] text-slate-500 flex items-center gap-1 font-sans">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Auto-Saved
            </div>
          </div>

          {/* Dynamic Layout Stage */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 min-h-0 lg:min-h-[650px]">
            {/* Left: Interactive Form Editor */}
            {(viewMode === 'split' || viewMode === 'editor') && (
              <div className={`h-full ${viewMode === 'editor' ? 'lg:col-span-12 max-w-4xl mx-auto w-full' : 'lg:col-span-5'}`}>
                <ResumeEditor
                  data={resumeData}
                  theme={themeConfig}
                  onDataChange={setResumeData}
                  onThemeChange={setThemeConfig}
                  activeTab={editorActiveTab}
                  onTabChange={setEditorActiveTab}
                  onPreview={() => setViewMode('preview')}
                />
              </div>
            )}

            {/* Right: Live Interactive Render Preview */}
            {(viewMode === 'split' || viewMode === 'preview') && (
              <div className={`h-full flex flex-col items-center justify-start overflow-y-auto p-2 sm:p-6 rounded-2xl sm:rounded-3xl bg-slate-900/40 border border-slate-800/80 custom-scrollbar ${
                viewMode === 'preview' ? 'lg:col-span-12' : 'lg:col-span-7'
              }`}>
                <ResumePreviewStage
                  data={resumeData}
                  theme={themeConfig}
                  onPrint={handlePrint}
                />
              </div>
            )}
          </div>
        </main>

        {/* Sticky Bottom Mobile Navigation Bar (Visible on mobile/tablet screens < 1024px) */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 p-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] flex items-center justify-around shadow-2xl print:hidden">
          <button
            onClick={() => {
              setViewMode('editor');
              if (editorActiveTab === 'design') setEditorActiveTab('personal');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === 'editor' && editorActiveTab !== 'design'
                ? 'text-blue-400 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Edit Form</span>
          </button>

          <button
            onClick={() => {
              setViewMode('editor');
              setEditorActiveTab('design');
            }}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === 'editor' && editorActiveTab === 'design'
                ? 'text-blue-400 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span>Templates</span>
          </button>

          <button
            onClick={() => setViewMode('preview')}
            className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
              viewMode === 'preview'
                ? 'text-blue-400 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-500/30 active:scale-95 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>PDF</span>
          </button>
        </div>
      </div>

      {/* 2. Dedicated Clean Print Root - ONLY rendered and visible when printing */}
      <div id="print-root" className="hidden print:block w-full bg-white text-slate-900 m-0 p-0">
        <ResumeRenderer data={resumeData} theme={themeConfig} />
      </div>
    </>
  );
};

export default App;

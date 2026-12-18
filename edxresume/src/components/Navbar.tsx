import React, { useRef, useState } from 'react';
import {
  Printer,
  Download,
  Upload,
  Copy,
  Check,
  Sparkles,
  FileText,
  Sliders,
  Eye,
  Columns2,
  Menu,
  X,
  Palette,
  ExternalLink
} from 'lucide-react';
import { ResumeData } from '../types/resume';
import { sampleSeniorEngineer, sampleProductManager, sampleEntryGraduate, emptyResume } from '../data/sampleResumes';

interface NavbarProps {
  onLoadSample: (sample: ResumeData) => void;
  onPrint: () => void;
  onExportJson: () => void;
  onImportJson: (data: ResumeData) => void;
  onCopyText: () => void;
  isCopied: boolean;
  viewMode: 'split' | 'editor' | 'preview';
  onViewModeChange: (mode: 'split' | 'editor' | 'preview') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onLoadSample,
  onPrint,
  onExportJson,
  onImportJson,
  onCopyText,
  isCopied,
  viewMode,
  onViewModeChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.personal) {
          onImportJson(json);
          setMobileMenuOpen(false);
        } else {
          alert('Invalid resume JSON format.');
        }
      } catch (err) {
        alert('Failed to parse JSON file.');
      }
    };
    reader.readAsText(file);
    if (e.target) e.target.value = '';
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/90 border-b border-slate-800/80 print:hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo & Branding */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black shadow-md shadow-blue-500/20 text-sm tracking-tight shrink-0">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">
                  Resume<span className="text-blue-400">Verse</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-800/60 font-bold">
                  15 Templates
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                  ATS Ready
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden lg:block">
                Modern Executive, Tech &amp; Creative Resume Studio by edxpro
              </p>
            </div>
          </div>

          {/* Desktop Center: View Mode Switcher */}
          <div className="hidden lg:flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => onViewModeChange('split')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${viewMode === 'split' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>Split View</span>
            </button>
            <button
              onClick={() => onViewModeChange('editor')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${viewMode === 'editor' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Editor</span>
            </button>
            <button
              onClick={() => onViewModeChange('preview')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${viewMode === 'preview' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview Full</span>
            </button>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Desktop Sample Loader */}
            <div className="hidden sm:block relative group">
              <button className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 flex items-center gap-1.5 cursor-pointer">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Load Sample</span>
              </button>
              <div className="absolute right-0 top-full mt-2 w-56 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 text-xs">
                <button
                  onClick={() => onLoadSample(sampleSeniorEngineer)}
                  className="w-full text-left p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 block cursor-pointer"
                >
                  <div className="font-bold text-white">Staff Full-Stack Architect</div>
                  <div className="text-[10px] text-slate-500">Sarah Chen (9+ YOE, Stripe/Uber)</div>
                </button>
                <button
                  onClick={() => onLoadSample(sampleProductManager)}
                  className="w-full text-left p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 block cursor-pointer"
                >
                  <div className="font-bold text-white">Principal Product Leader</div>
                  <div className="text-[10px] text-slate-500">Alex Morgan (AI &amp; Growth)</div>
                </button>
                <button
                  onClick={() => onLoadSample(sampleEntryGraduate)}
                  className="w-full text-left p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 block cursor-pointer"
                >
                  <div className="font-bold text-white">Junior CS Graduate</div>
                  <div className="text-[10px] text-slate-500">Leo Martinez (Internships &amp; Projects)</div>
                </button>
                <div className="h-px bg-slate-800 my-1" />
                <button
                  onClick={() => onLoadSample(emptyResume)}
                  className="w-full text-left p-2 rounded-xl text-rose-400 hover:bg-rose-950/40 block cursor-pointer font-bold"
                >
                  Clear / Start Blank
                </button>
              </div>
            </div>

            {/* Desktop Copy Text */}
            <button
              onClick={onCopyText}
              className="hidden md:flex px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 items-center gap-1.5 cursor-pointer"
              title="Copy plain text for job applications"
            >
              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{isCopied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            {/* Desktop Export JSON */}
            <button
              onClick={onExportJson}
              className="hidden lg:flex px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 items-center gap-1.5 cursor-pointer"
              title="Export JSON backup"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save JSON</span>
            </button>

            {/* Desktop Import JSON */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".json"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="hidden lg:flex px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold border border-slate-800 items-center gap-1.5 cursor-pointer"
              title="Import JSON backup"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Load JSON</span>
            </button>

            {/* Print / PDF Button (Always Visible) */}
            <button
              onClick={onPrint}
              className="px-3 sm:px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shrink-0"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Print / PDF</span>
            </button>

            {/* Mobile Menu Hamburger (Visible on mobile/tablet) */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800 transition-colors cursor-pointer"
              aria-label="Open Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden print:hidden flex flex-col justify-end bg-black/80 backdrop-blur-md">
          <div className="bg-slate-950 border-t border-slate-800 rounded-t-3xl p-5 space-y-4 max-h-[85vh] overflow-y-auto custom-scrollbar shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <span className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" /> Resume Actions &amp; Tools
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile View Mode Switcher */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono uppercase text-slate-400 font-bold block">View Screen</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onViewModeChange('editor');
                    setMobileMenuOpen(false);
                  }}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${viewMode === 'editor' ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                >
                  <Sliders className="w-3.5 h-3.5" /> Edit Form
                </button>
                <button
                  onClick={() => {
                    onViewModeChange('preview');
                    setMobileMenuOpen(false);
                  }}
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${viewMode === 'preview' ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                >
                  <Eye className="w-3.5 h-3.5" /> Full Preview
                </button>
              </div>
            </div>

            {/* Mobile Load Sample Profiles */}
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase text-slate-400 font-bold block">Load Pre-Filled Sample Profile</span>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <button
                  onClick={() => {
                    onLoadSample(sampleSeniorEngineer);
                    setMobileMenuOpen(false);
                  }}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-left hover:border-slate-700"
                >
                  <div className="font-bold text-white">Staff Full-Stack Architect</div>
                  <div className="text-[10px] text-slate-400">Sarah Chen (9+ YOE, Stripe/Uber)</div>
                </button>

                <button
                  onClick={() => {
                    onLoadSample(sampleProductManager);
                    setMobileMenuOpen(false);
                  }}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-left hover:border-slate-700"
                >
                  <div className="font-bold text-white">Principal Product Leader</div>
                  <div className="text-[10px] text-slate-400">Alex Morgan (AI &amp; Growth)</div>
                </button>

                <button
                  onClick={() => {
                    onLoadSample(sampleEntryGraduate);
                    setMobileMenuOpen(false);
                  }}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-left hover:border-slate-700"
                >
                  <div className="font-bold text-white">Junior CS Graduate</div>
                  <div className="text-[10px] text-slate-400">Leo Martinez (Internships &amp; Projects)</div>
                </button>

                <button
                  onClick={() => {
                    onLoadSample(emptyResume);
                    setMobileMenuOpen(false);
                  }}
                  className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 font-bold text-center"
                >
                  Clear / Start Blank
                </button>
              </div>
            </div>

            {/* Mobile Tools */}
            <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
              <button
                onClick={() => {
                  onCopyText();
                  setMobileMenuOpen(false);
                }}
                className="w-full p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4 text-blue-400" />
                <span>{isCopied ? 'Copied Plain Text!' : 'Copy Plain Text for Job Sites'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onExportJson();
                    setMobileMenuOpen(false);
                  }}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4 text-blue-400" />
                  <span>Save JSON</span>
                </button>

                <button
                  onClick={() => {
                    fileInputRef.current?.click();
                  }}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold flex items-center justify-center gap-1.5"
                >
                  <Upload className="w-4 h-4 text-blue-400" />
                  <span>Load JSON</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

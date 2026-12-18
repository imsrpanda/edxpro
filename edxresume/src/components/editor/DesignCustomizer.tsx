import React, { useState } from 'react';
import { ThemeConfig, TemplateId, FontFamily, FontSize, Spacing } from '../../types/resume';
import { templates, colorPalettes, fontFamilies } from '../../data/templates';
import { Palette, Layout, Type, Check, Sparkles } from 'lucide-react';

interface DesignCustomizerProps {
  theme: ThemeConfig;
  onChange: (updated: ThemeConfig) => void;
}

export const DesignCustomizer: React.FC<DesignCustomizerProps> = ({ theme, onChange }) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', 'Technical', 'ATS Clean', 'Executive', 'Modern', 'Creative', 'Academic'];

  const filteredTemplates = templates.filter(t => {
    if (categoryFilter === 'All') return true;
    return t.category === categoryFilter;
  });

  return (
    <div className="space-y-6">
      {/* 1. Template Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Layout className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-bold text-white">Choose Template ({templates.length} Modern Designs)</h3>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1 rounded-lg font-medium transition-all cursor-pointer whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
          {filteredTemplates.map((tpl) => {
            const isSelected = theme.templateId === tpl.id;
            return (
              <button
                key={tpl.id}
                onClick={() => onChange({ ...theme, templateId: tpl.id })}
                className={`p-3.5 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-blue-950/70 border-blue-500 ring-2 ring-blue-500/30 shadow-lg'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-white">{tpl.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-semibold">
                      {tpl.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-slate-800/80 text-[10px] font-mono text-slate-500">
                  <span>{tpl.category}</span>
                  {isSelected && (
                    <span className="text-blue-400 flex items-center gap-1 font-bold">
                      <Check className="w-3 h-3" /> Active
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Accent Color Palette */}
      <div className="space-y-3 pt-3 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <Palette className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white">Accent Theme Color</h3>
        </div>
        <div className="flex items-center gap-2.5 flex-wrap">
          {colorPalettes.map((c) => {
            const isSelected = theme.accentColor === c.hex;
            return (
              <button
                key={c.hex}
                onClick={() => onChange({ ...theme, accentColor: c.hex })}
                className={`w-9 h-9 rounded-xl ${c.bgClass} flex items-center justify-center transition-all cursor-pointer ${
                  isSelected ? 'ring-3 ring-white shadow-lg scale-110' : 'hover:scale-105 opacity-80 hover:opacity-100'
                }`}
                title={c.name}
              >
                {isSelected && <Check className="w-4 h-4 text-white" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Typography & Sizing */}
      <div className="space-y-3 pt-3 border-t border-slate-800">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-blue-400" />
          <h3 className="text-sm font-bold text-white">Font Family &amp; Density</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {fontFamilies.map((f) => (
            <button
              key={f.id}
              onClick={() => onChange({ ...theme, fontFamily: f.id as FontFamily })}
              className={`p-2.5 rounded-xl border text-xs text-left cursor-pointer transition-all ${
                theme.fontFamily === f.id
                  ? 'bg-blue-950/70 border-blue-500 text-white font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <span className="block truncate">{f.name}</span>
            </button>
          ))}
        </div>

        {/* Density & Spacing */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="space-y-1 text-xs">
            <label className="text-slate-400 block font-semibold">Font Size</label>
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              {(['compact', 'normal', 'relaxed'] as FontSize[]).map((sz) => (
                <button
                  key={sz}
                  onClick={() => onChange({ ...theme, fontSize: sz })}
                  className={`flex-1 py-1 rounded-lg text-[11px] capitalize cursor-pointer transition-all ${
                    theme.fontSize === sz ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1 text-xs">
            <label className="text-slate-400 block font-semibold">Line Spacing</label>
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              {(['compact', 'normal', 'spacious'] as Spacing[]).map((sp) => (
                <button
                  key={sp}
                  onClick={() => onChange({ ...theme, spacing: sp })}
                  className={`flex-1 py-1 rounded-lg text-[11px] capitalize cursor-pointer transition-all ${
                    theme.spacing === sp ? 'bg-blue-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

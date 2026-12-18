import React from 'react';
import { X, Sparkles, ArrowRight, Play, Quote } from 'lucide-react';
import { SAMPLE_SCRIPTS } from '../utils/sampleScripts';

export const SampleScriptsModal = ({ isOpen, onClose, onSelectScript }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-2xl bg-slate-950 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-600/30 text-purple-400 border border-purple-500/30 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Curated Sample Audio Scripts</h2>
              <p className="text-xs text-slate-400">
                Click any script to load it into the editor with emotional tags and pauses
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Script Cards List */}
        <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
          {SAMPLE_SCRIPTS.map((s) => (
            <div
              key={s.id}
              onClick={() => {
                onSelectScript(s.text);
                onClose();
              }}
              className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/60 hover:bg-slate-900 transition-all cursor-pointer group space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white group-hover:text-purple-300 transition-colors">
                    {s.title}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {s.category}
                  </span>
                </div>
                <span className="text-xs text-purple-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Load <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>

              <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-sans bg-slate-950/60 p-2.5 rounded-xl border border-slate-900 font-mono text-[11px]">
                {s.text}
              </p>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="pt-2 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { 
  FileText, 
  Clock, 
  Tag, 
  Sparkles, 
  Plus, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Volume2,
  PauseCircle
} from 'lucide-react';
import { parseScript, estimateDuration } from '../utils/scriptParser';

export const ScriptEditor = ({
  text,
  onChange,
  speed,
  selectedEmotion,
  isGenerating
}) => {
  const textareaRef = useRef(null);
  const [showInspector, setShowInspector] = useState(false);

  // Compute parsed segments and metrics
  const segments = parseScript(text, selectedEmotion, speed);
  const durationEst = estimateDuration(segments, speed);
  const wordCount = text.trim() ? text.trim().split(/\s+/).filter(Boolean).length : 0;
  const pauseCount = segments.filter(s => s.type === 'pause').length;
  const speechCount = segments.filter(s => s.type === 'speech').length;

  // Insert tag at cursor position
  const handleInsertTag = (tag) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      onChange(text + ' ' + tag);
      return;
    }

    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const before = text.substring(0, start);
    const after = text.substring(end);

    const needsPreSpace = before.length > 0 && !before.endsWith(' ');
    const needsPostSpace = after.length > 0 && !after.startsWith(' ');

    const inserted = `${needsPreSpace ? ' ' : ''}${tag}${needsPostSpace ? ' ' : ' '}`;
    const newText = before + inserted + after;
    onChange(newText);

    // Reposition cursor right after inserted tag
    setTimeout(() => {
      textarea.focus();
      const newPos = start + inserted.length;
      textarea.setSelectionRange(newPos, newPos);
    }, 10);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 sm:space-y-4">
      {/* Header & Quick Insert Tag Toolbar */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-white">Interactive Script Studio</h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>{wordCount} words</span>
            <span>&bull;</span>
            <span className="flex items-center gap-1 text-purple-300">
              <Clock className="w-3.5 h-3.5" /> ~{durationEst}s
            </span>
          </div>
        </div>

        {/* Quick Insert Buttons Toolbar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs custom-scrollbar">
          <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap flex items-center gap-1 shrink-0">
            <Plus className="w-3 h-3" /> Insert:
          </span>

          {/* Pause Tags */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => handleInsertTag('[pause:0.5s]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
              title="Insert 0.5s breathing pause"
            >
              ⏸️ 0.5s
            </button>
            <button
              type="button"
              onClick={() => handleInsertTag('[pause:1s]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
              title="Insert 1.0s dramatic pause"
            >
              ⏸️ 1s
            </button>
            <button
              type="button"
              onClick={() => handleInsertTag('[pause:2s]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
              title="Insert 2.0s long pause"
            >
              ⏸️ 2s
            </button>
          </div>

          <span className="text-slate-700 shrink-0">|</span>

          {/* Emotion Tags */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => handleInsertTag('[emotion:excited]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-amber-950/40 hover:bg-amber-900/50 border border-amber-800/60 text-amber-300 hover:text-amber-200 text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
            >
              ✨ Excited
            </button>
            <button
              type="button"
              onClick={() => handleInsertTag('[emotion:calm]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-800/60 text-emerald-300 hover:text-emerald-200 text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
            >
              🌿 Calm
            </button>
            <button
              type="button"
              onClick={() => handleInsertTag('[emotion:sad]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-blue-950/40 hover:bg-blue-900/50 border border-blue-800/60 text-blue-300 hover:text-blue-200 text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
            >
              😢 Sad
            </button>
            <button
              type="button"
              onClick={() => handleInsertTag('[emotion:angry]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-rose-950/40 hover:bg-rose-900/50 border border-rose-800/60 text-rose-300 hover:text-rose-200 text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
            >
              ⚡ Angry
            </button>
            <button
              type="button"
              onClick={() => handleInsertTag('[emotion:whisper]')}
              disabled={isGenerating}
              className="px-2.5 py-1 rounded-lg bg-purple-950/40 hover:bg-purple-900/50 border border-purple-800/60 text-purple-300 hover:text-purple-200 text-[11px] font-mono font-medium transition-all cursor-pointer whitespace-nowrap active:scale-95 disabled:opacity-50"
            >
              🤫 Whisper
            </button>
          </div>
        </div>
      </div>

      {/* Script Textarea */}
      <div className="relative">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => onChange(e.target.value)}
          disabled={isGenerating}
          rows={6}
          placeholder="Enter text here or use tags like [emotion:excited] Hello! [pause:1s] [emotion:calm] Welcome to EdxVoice..."
          className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 font-sans text-sm leading-relaxed custom-scrollbar disabled:opacity-60 resize-y min-h-[140px]"
        />
      </div>

      {/* Bottom Info Bar & Segment Inspector Toggle */}
      <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
        <div className="flex items-center gap-2">
          <span>{text.length} characters</span>
          {pauseCount > 0 && (
            <>
              <span>&bull;</span>
              <span className="text-amber-400 font-mono font-semibold">{pauseCount} pause tag{pauseCount > 1 ? 's' : ''}</span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setShowInspector(!showInspector)}
          className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-purple-300 transition-colors cursor-pointer font-mono"
        >
          <span>{showInspector ? 'Hide' : 'Inspect'} Segments ({segments.length})</span>
          {showInspector ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Collapsible Segment Inspector */}
      {showInspector && (
        <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 mt-2">
          <div className="text-[11px] font-mono uppercase text-slate-400 font-bold flex items-center justify-between">
            <span>Audio Plan ({speechCount} speech blocks, {pauseCount} pauses)</span>
            <span>Total: ~{durationEst}s</span>
          </div>

          <div className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar pr-1">
            {segments.map((seg, idx) => (
              <div 
                key={idx}
                className="flex items-start gap-2 p-2 rounded-lg bg-slate-900/70 border border-slate-800/80 text-xs"
              >
                <span className="font-mono text-[10px] text-slate-500 w-6 shrink-0 pt-0.5">
                  #{idx + 1}
                </span>

                {seg.type === 'pause' ? (
                  <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[11px] font-semibold">
                    <PauseCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Silence Buffer: {seg.duration}s</span>
                  </div>
                ) : (
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-800">
                        {seg.emotion || 'neutral'}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500">
                        {(seg.speed || speed).toFixed(1)}x speed
                      </span>
                    </div>
                    <p className="text-slate-300 text-xs leading-normal">
                      &quot;{seg.text}&quot;
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

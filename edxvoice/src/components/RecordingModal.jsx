import React, { useState } from 'react';
import { 
  X, 
  Mic, 
  Monitor, 
  Radio, 
  CheckCircle2, 
  AlertCircle, 
  Square, 
  Sparkles,
  Download,
  Info
} from 'lucide-react';

export const RecordingModal = ({
  isOpen,
  onClose,
  isRecording,
  recordingTime,
  totalEstimatedTime,
  currentSegmentIndex,
  totalSegments,
  onStartRecording,
  onStopRecording,
  voiceName
}) => {
  const [captureMode, setCaptureMode] = useState('tab'); // 'tab' | 'mic'

  if (!isOpen) return null;

  const formatSecs = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m < 10 ? '0' : ''}${m}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white ${
              isRecording ? 'bg-rose-600 animate-pulse' : 'bg-emerald-600'
            }`}>
              {isRecording ? <Radio className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {isRecording ? 'Recording Speech in Progress...' : 'Record & Download Audio'}
              </h3>
              <p className="text-xs text-slate-400">
                {isRecording ? `Voiced by ${voiceName || 'Selected Voice'}` : 'Export speech into standard 16-bit PCM WAV / WebM'}
              </p>
            </div>
          </div>

          {!isRecording && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* State A: Currently Recording */}
        {isRecording ? (
          <div className="space-y-5 py-4">
            {/* Visualizer animation */}
            <div className="flex items-center justify-center gap-1.5 h-16 bg-slate-950/80 rounded-2xl border border-rose-900/40 p-4">
              {[35, 75, 45, 90, 60, 85, 40, 100, 70, 50, 80, 45, 95, 55, 30].map((h, i) => (
                <span
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-rose-500 to-amber-400 rounded-full animate-wave"
                  style={{
                    height: `${h}%`,
                    animationDelay: `${(i * 0.07).toFixed(2)}s`
                  }}
                />
              ))}
            </div>

            {/* Timer & Segment Progress */}
            <div className="flex items-center justify-between text-xs font-mono bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="flex items-center gap-2 text-rose-400 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                RECORDING {formatSecs(recordingTime)}
              </span>
              <span className="text-slate-400">
                Segment {currentSegmentIndex + 1} of {totalSegments || 1} &bull; Est: ~{totalEstimatedTime}s
              </span>
            </div>

            <p className="text-xs text-slate-400 text-center leading-relaxed">
              Speaking script with pauses and prosody. Audio will automatically stop and prepare your download when finished!
            </p>

            {/* Stop Early Button */}
            <button
              type="button"
              onClick={onStopRecording}
              className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 transition-all cursor-pointer active:scale-95"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Stop &amp; Save Recording Now</span>
            </button>
          </div>
        ) : (
          /* State B: Pre-Recording Configuration & Setup */
          <div className="space-y-4">
            {/* Capture Mode Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setCaptureMode('tab')}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  captureMode === 'tab'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>Tab Audio (Best Quality)</span>
              </button>

              <button
                type="button"
                onClick={() => setCaptureMode('mic')}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  captureMode === 'mic'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Mic className="w-4 h-4" />
                <span>Microphone / Loopback</span>
              </button>
            </div>

            {/* Mode Explanation & Instructions */}
            {captureMode === 'tab' ? (
              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <Info className="w-4 h-4" />
                  <span>How Tab Audio Recording Works (3 Simple Steps):</span>
                </div>
                <ol className="space-y-1.5 list-decimal list-inside text-slate-300 text-[11px] leading-relaxed">
                  <li>
                    Click <strong className="text-white">Start Recording &amp; Synthesize</strong> below.
                  </li>
                  <li>
                    In the browser popup, choose <strong className="text-white">Current Tab</strong> (or This Screen).
                  </li>
                  <li>
                    <strong className="text-emerald-300">Crucial:</strong> Check the box that says <strong className="text-white">&quot;Also share tab audio&quot;</strong>, then click Share.
                  </li>
                </ol>
                <p className="text-[10px] text-slate-400 pt-1 border-t border-slate-800/80">
                  ⚡ Speech plays automatically and is captured into clean 16-bit PCM WAV. The screen share indicator closes as soon as speech finishes!
                </p>
              </div>
            ) : (
              <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <Info className="w-4 h-4" />
                  <span>Direct Microphone / Audio Input Recording:</span>
                </div>
                <p className="text-[11px] leading-relaxed text-slate-300">
                  Records directly from your default microphone, headset, or stereo loopback audio device.
                </p>
                <p className="text-[10px] text-slate-400">
                  Tip: Turn up your speaker volume so your microphone captures the synthetic speech clearly, or select Stereo Mix if enabled.
                </p>
              </div>
            )}

            {/* Quick summary */}
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
              <span>Voice: <strong className="text-white">{voiceName || 'System Voice'}</strong></span>
              <span>Estimated duration: <strong className="text-emerald-400">~{totalEstimatedTime}s</strong></span>
            </div>

            {/* Start Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onStartRecording(captureMode)}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-600/30 transition-all cursor-pointer active:scale-95"
              >
                <Radio className="w-4 h-4" />
                <span>Start Recording &amp; Synthesize</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

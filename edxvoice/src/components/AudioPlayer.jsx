import React, { useRef, useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  Download, 
  Volume2, 
  VolumeX, 
  Sparkles,
  FileAudio,
  Radio,
  Check,
  RefreshCw
} from 'lucide-react';

export const AudioPlayer = ({
  // Recorded/Synthesized audio outputs
  audioUrl,
  audioDuration,
  audioBlob,
  webmBlob,
  voiceName,
  onClearAudio,
  // Live Instant Speech state
  isSpeakingLive,
  onStopLive,
  currentSegmentIndex,
  totalSegments,
  // Recording state
  isRecording
}) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  // Sync duration when new audioUrl arrives
  useEffect(() => {
    if (audioUrl) {
      setCurrentTime(0);
      setIsPlaying(false);
      if (audioRef.current) {
        audioRef.current.load();
      }
    }
  }, [audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error(e));
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || audioDuration || 0);
    }
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
    setIsMuted(val === 0);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume || 1;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const formatTime = (secs) => {
    if (isNaN(secs) || secs < 0) return '00:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const fileSizeKB = audioBlob ? Math.round(audioBlob.size / 1024) : 0;

  // 1. If currently speaking live (and not recorded yet)
  if (isSpeakingLive && !audioUrl) {
    return (
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-800/40 shadow-xl space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center animate-pulse">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white">Live Speech Playback</span>
                <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Speaking...
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Playing in real-time through Web Speech synthesizer ({voiceName || 'Selected Voice'})
              </p>
            </div>
          </div>

          <button
            onClick={onStopLive}
            className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-rose-500/20 transition-all cursor-pointer active:scale-95"
          >
            <Square className="w-3.5 h-3.5 fill-current" /> Stop Audio
          </button>
        </div>

        {/* Live Audio Waves Animation */}
        <div className="flex items-center justify-center gap-1.5 py-2">
          {[40, 70, 30, 90, 50, 80, 40, 100, 60, 40, 75, 30, 85, 45].map((h, i) => (
            <span
              key={i}
              className="w-1 bg-gradient-to-t from-emerald-500 to-teal-300 rounded-full animate-wave"
              style={{
                height: `${h}%`,
                animationDelay: `${(i * 0.08).toFixed(2)}s`
              }}
            />
          ))}
        </div>

        {totalSegments > 0 && (
          <div className="text-[11px] font-mono text-emerald-400/90 text-center">
            Speaking Segment {currentSegmentIndex + 1} of {totalSegments}
          </div>
        )}
      </div>
    );
  }

  // 2. If recorded / synthesized audio is available
  if (audioUrl) {
    return (
      <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-800/40 shadow-xl space-y-3.5">
        <audio
          ref={audioRef}
          src={audioUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
        />

        {/* Top Details & One-Click Download Buttons */}
        <div className="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <FileAudio className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-white">Recorded Speech Master</span>
            <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
              {voiceName || 'System Voice'}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
              16-bit PCM &bull; {fileSizeKB} KB
            </span>

            {/* Download WAV button */}
            <a
              href={audioUrl}
              download={`edxvoice_${Date.now()}.wav`}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-500/25 transition-all active:scale-95 cursor-pointer"
              title="Download Master WAV Audio File"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download WAV</span>
            </a>

            {/* Clear Audio */}
            {onClearAudio && (
              <button
                type="button"
                onClick={onClearAudio}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
                title="Clear Audio"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Play / Seek / Time Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 transition-all active:scale-95 cursor-pointer shrink-0"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>

          <span className="font-mono text-xs text-slate-400 w-12 text-right shrink-0">
            {formatTime(currentTime)}
          </span>

          {/* Audio Scrubber */}
          <input
            type="range"
            min="0"
            max={duration || audioDuration || 1}
            step="0.01"
            value={currentTime}
            onChange={handleSeek}
            className="flex-1 h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />

          <span className="font-mono text-xs text-emerald-300 w-12 shrink-0">
            {formatTime(duration || audioDuration)}
          </span>

          {/* Volume & Mute */}
          <div className="hidden md:flex items-center gap-1.5 pl-2 border-l border-slate-800">
            <button
              onClick={toggleMute}
              className="text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-16 h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
};

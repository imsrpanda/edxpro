import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { VoiceControls } from './components/VoiceControls';
import { ScriptEditor } from './components/ScriptEditor';
import { AudioPlayer } from './components/AudioPlayer';
import { RecordingModal } from './components/RecordingModal';
import { SampleScriptsModal } from './components/SampleScriptsModal';
import { parseScript, estimateDuration } from './utils/scriptParser';
import { EMOTION_PRESETS } from './utils/speechProfiles';
import { SAMPLE_SCRIPTS } from './utils/sampleScripts';
import { LiveAudioRecorder } from './utils/audioRecorder';
import { 
  Play, 
  Square, 
  Sparkles, 
  AlertCircle, 
  Volume2, 
  ShieldCheck, 
  Download,
  Radio,
  FileAudio
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const App = () => {
  // Script text and voice parameters
  const [text, setText] = useState(SAMPLE_SCRIPTS[0].text);
  const [speed, setSpeed] = useState(1.0);
  const [pitch, setPitch] = useState(1.0);
  const [volume, setVolume] = useState(1.0);
  const [selectedEmotion, setSelectedEmotion] = useState('neutral');

  // Web Speech API Voice States
  const [webVoices, setWebVoices] = useState([]);
  const [availableLanguages, setAvailableLanguages] = useState([]);
  const [selectedLanguage, setSelectedLanguage] = useState('in'); // Default to Indian voices on startup!
  const [selectedWebVoice, setSelectedWebVoice] = useState(null);

  // Live Playback State
  const [isSpeakingLive, setIsSpeakingLive] = useState(false);
  const [isPreviewingVoice, setIsPreviewingVoice] = useState(false);
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [totalSegments, setTotalSegments] = useState(0);
  const isStoppingRef = useRef(false);

  // Recording & Download States
  const [isRecordingModalOpen, setIsRecordingModalOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState(null);
  const [recordedAudioBlob, setRecordedAudioBlob] = useState(null);
  const [recordedWebmBlob, setRecordedWebmBlob] = useState(null);
  const [recordedAudioDuration, setRecordedAudioDuration] = useState(0);

  // UI state
  const [isSampleModalOpen, setIsSampleModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Audio Recorder instance & Timer refs
  const audioRecorderRef = useRef(null);
  const recordingTimerRef = useRef(null);

  // 1. Initialize Web Speech API Voices
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        setWebVoices(voices);

        const langs = Array.from(new Set(voices.map(v => v.lang))).filter(Boolean).sort();
        setAvailableLanguages(langs);

        setSelectedWebVoice((current) => {
          if (current) return current;
          // Prefer Indian English (en-IN) or Hindi (hi-IN) or system default
          return (
            voices.find(v => v.lang === 'en-IN' || (v.lang && v.lang.toLowerCase().includes('in'))) ||
            voices.find(v => v.lang && v.lang.startsWith('hi')) ||
            voices.find(v => v.lang && v.lang.startsWith('en') && v.default) ||
            voices[0]
          );
        });
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
      window.speechSynthesis.cancel();
      if (audioRecorderRef.current) {
        audioRecorderRef.current.stop();
      }
    };
  }, []);

  // Filter Web Speech voices by selected language or region
  const filteredWebVoices = webVoices.filter(v => {
    if (selectedLanguage === 'all') return true;
    if (selectedLanguage === 'in') {
      const l = (v.lang || '').toLowerCase();
      const n = (v.name || '').toLowerCase();
      return (
        l.includes('in') ||
        n.includes('india') ||
        n.includes('hindi') ||
        n.includes('heera') ||
        n.includes('neerja') ||
        n.includes('prabhat') ||
        n.includes('swara') ||
        n.includes('madhur') ||
        l.startsWith('hi') ||
        l === 'en-in' ||
        l.startsWith('ta') ||
        l.startsWith('te') ||
        l.startsWith('mr') ||
        l.startsWith('bn')
      );
    }
    if (selectedLanguage === 'europe') {
      const l = (v.lang || '').toLowerCase();
      return (
        l.startsWith('es') ||
        l.startsWith('fr') ||
        l.startsWith('de') ||
        l.startsWith('it') ||
        l.startsWith('pt') ||
        l.startsWith('ru')
      );
    }
    if (selectedLanguage === 'asia') {
      const l = (v.lang || '').toLowerCase();
      return (
        l.startsWith('ja') ||
        l.startsWith('ko') ||
        l.startsWith('zh') ||
        l.startsWith('ar')
      );
    }
    return v.lang === selectedLanguage || v.lang.startsWith(selectedLanguage);
  });

  // Automatically update selected voice when language filter changes
  const handleLanguageChange = (newLang) => {
    setSelectedLanguage(newLang);
    const matching = webVoices.filter(v => {
      if (newLang === 'all') return true;
      if (newLang === 'in') {
        const l = (v.lang || '').toLowerCase();
        const n = (v.name || '').toLowerCase();
        return (
          l.includes('in') ||
          n.includes('india') ||
          n.includes('hindi') ||
          n.includes('heera') ||
          n.includes('neerja') ||
          n.includes('prabhat') ||
          n.includes('swara') ||
          n.includes('madhur') ||
          l.startsWith('hi') ||
          l === 'en-in'
        );
      }
      if (newLang === 'europe') {
        const l = (v.lang || '').toLowerCase();
        return l.startsWith('es') || l.startsWith('fr') || l.startsWith('de') || l.startsWith('it');
      }
      if (newLang === 'asia') {
        const l = (v.lang || '').toLowerCase();
        return l.startsWith('ja') || l.startsWith('ko') || l.startsWith('zh') || l.startsWith('ar');
      }
      return v.lang === newLang || v.lang.startsWith(newLang);
    });
    if (matching.length > 0) {
      setSelectedWebVoice(matching[0]);
    }
  };

  // 2. Play preview test of selected voice
  const handlePreviewVoice = () => {
    if (!window.speechSynthesis) return;

    if (isPreviewingVoice) {
      window.speechSynthesis.cancel();
      setIsPreviewingVoice(false);
      return;
    }

    window.speechSynthesis.cancel();
    setIsPreviewingVoice(true);

    const isHindi = selectedWebVoice?.lang?.startsWith('hi');
    const isIndian = (selectedWebVoice?.lang || '').includes('IN') || (selectedWebVoice?.name || '').toLowerCase().includes('india');
    
    let sampleText = "Hello! This is a preview of my voice on EdxVoice.";
    if (isHindi) {
      sampleText = "नमस्ते! यह एडुएक्सवॉयस पर मेरी आवाज़ का नमूना है।";
    } else if (isIndian) {
      sampleText = "Namaste! This is a preview of my Indian English voice on EdxVoice.";
    }

    const utterance = new SpeechSynthesisUtterance(sampleText);
    if (selectedWebVoice) utterance.voice = selectedWebVoice;
    utterance.rate = speed;
    utterance.pitch = pitch;
    utterance.volume = volume;

    utterance.onend = () => setIsPreviewingVoice(false);
    utterance.onerror = () => setIsPreviewingVoice(false);

    window.speechSynthesis.speak(utterance);
  };

  // 3. Play live speech with inline pause & emotion chaining
  const playLiveSpeech = async () => {
    if (!window.speechSynthesis) {
      alert('Your browser does not support the Web Speech API.');
      return;
    }

    const segments = parseScript(text, selectedEmotion, speed);
    if (segments.length === 0) return;

    window.speechSynthesis.cancel();
    isStoppingRef.current = false;
    setIsSpeakingLive(true);
    setTotalSegments(segments.length);

    for (let i = 0; i < segments.length; i++) {
      if (isStoppingRef.current) break;
      setCurrentSegmentIndex(i);

      const seg = segments[i];

      if (seg.type === 'pause') {
        const pauseMs = (seg.duration || 1.0) * 1000;
        await new Promise(r => setTimeout(r, pauseMs));
      } else if (seg.type === 'speech' && seg.text) {
        await new Promise((resolve) => {
          if (isStoppingRef.current) {
            resolve();
            return;
          }

          const utterance = new SpeechSynthesisUtterance(seg.text);

          if (selectedWebVoice) {
            utterance.voice = selectedWebVoice;
          }

          // Prosody Emotion & Pitch/Rate Multipliers
          const emotionProfile = EMOTION_PRESETS.find(e => e.id === seg.emotion) || EMOTION_PRESETS[0];
          const segmentSpeed = seg.speed || speed;
          utterance.rate = Math.max(0.5, Math.min(2.0, segmentSpeed * emotionProfile.rate));
          utterance.pitch = Math.max(0.5, Math.min(1.8, pitch * emotionProfile.pitch));
          utterance.volume = volume;

          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();

          window.speechSynthesis.speak(utterance);
        });
      }
    }

    setIsSpeakingLive(false);
    setCurrentSegmentIndex(0);
    setTotalSegments(0);
  };

  const stopLiveSpeech = () => {
    isStoppingRef.current = true;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingLive(false);
    setIsPreviewingVoice(false);
  };

  // 4. Recording & Audio Export Flow
  const startRecordingWorkflow = async (captureType = 'tab') => {
    setErrorMessage(null);
    try {
      const recorder = new LiveAudioRecorder();
      await recorder.start(captureType);
      audioRecorderRef.current = recorder;

      setIsRecording(true);
      setRecordingTime(0);

      // Start recording timer
      const startTime = Date.now();
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(Math.floor((Date.now() - startTime) / 1000));
      }, 500);

      // Speak script segments through synthesis while recording
      const segments = parseScript(text, selectedEmotion, speed);
      isStoppingRef.current = false;
      setTotalSegments(segments.length);

      for (let i = 0; i < segments.length; i++) {
        if (isStoppingRef.current) break;
        setCurrentSegmentIndex(i);

        const seg = segments[i];

        if (seg.type === 'pause') {
          const pauseMs = (seg.duration || 1.0) * 1000;
          await new Promise(r => setTimeout(r, pauseMs));
        } else if (seg.type === 'speech' && seg.text) {
          await new Promise((resolve) => {
            if (isStoppingRef.current) {
              resolve();
              return;
            }

            const utterance = new SpeechSynthesisUtterance(seg.text);
            if (selectedWebVoice) utterance.voice = selectedWebVoice;

            const emotionProfile = EMOTION_PRESETS.find(e => e.id === seg.emotion) || EMOTION_PRESETS[0];
            const segmentSpeed = seg.speed || speed;
            utterance.rate = Math.max(0.5, Math.min(2.0, segmentSpeed * emotionProfile.rate));
            utterance.pitch = Math.max(0.5, Math.min(1.8, pitch * emotionProfile.pitch));
            utterance.volume = volume;

            utterance.onend = () => resolve();
            utterance.onerror = () => resolve();

            window.speechSynthesis.speak(utterance);
          });
        }
      }

      // Buffer 400ms tail for natural reverb
      await new Promise(r => setTimeout(r, 400));
      finishRecording();
    } catch (err) {
      console.error('Audio recording error:', err);
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
      setIsRecording(false);
      setErrorMessage(err.message || 'Failed to capture audio stream.');
    }
  };

  const finishRecording = () => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    if (audioRecorderRef.current) {
      const result = audioRecorderRef.current.stop();
      if (result && result.wavBlob) {
        if (recordedAudioUrl) {
          URL.revokeObjectURL(recordedAudioUrl);
        }

        const url = URL.createObjectURL(result.wavBlob);
        setRecordedAudioUrl(url);
        setRecordedAudioBlob(result.wavBlob);
        setRecordedWebmBlob(result.webmBlob);
        setRecordedAudioDuration(result.duration);

        confetti({ particleCount: 40, spread: 70, origin: { y: 0.6 } });
      }
    }

    setIsRecording(false);
    setIsRecordingModalOpen(false);
  };

  const handleStopRecordingEarly = () => {
    isStoppingRef.current = true;
    finishRecording();
  };

  const handleClearAudio = () => {
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
    }
    setRecordedAudioUrl(null);
    setRecordedAudioBlob(null);
    setRecordedWebmBlob(null);
    setRecordedAudioDuration(0);
  };

  // Estimated script duration
  const segments = parseScript(text, selectedEmotion, speed);
  const estimatedDuration = estimateDuration(segments, speed);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-600 selection:text-white pb-12">
      {/* Top Studio Navbar */}
      <Navbar
        onResetScript={() => setText('')}
        onOpenSamples={() => setIsSampleModalOpen(true)}
        isGenerating={isSpeakingLive || isRecording}
      />

      {/* Main Studio Canvas */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-3.5 sm:p-6 lg:p-8 space-y-6">
        {/* Error Notification Alert */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-950/70 border border-rose-800 text-rose-200 text-xs flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-rose-400 hover:text-white underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 1. Voice & Prosody Controls */}
        <VoiceControls
          webVoices={filteredWebVoices}
          selectedLanguage={selectedLanguage}
          onLanguageChange={handleLanguageChange}
          availableLanguages={availableLanguages}
          selectedWebVoice={selectedWebVoice}
          onWebVoiceChange={setSelectedWebVoice}
          selectedEmotion={selectedEmotion}
          onEmotionChange={setSelectedEmotion}
          speed={speed}
          onSpeedChange={setSpeed}
          pitch={pitch}
          onPitchChange={setPitch}
          volume={volume}
          onVolumeChange={setVolume}
          isGenerating={isSpeakingLive || isRecording}
          onPreviewVoice={handlePreviewVoice}
          isPreviewingVoice={isPreviewingVoice}
        />

        {/* 2. Interactive Script Editor */}
        <ScriptEditor
          text={text}
          onChange={setText}
          speed={speed}
          selectedEmotion={selectedEmotion}
          isGenerating={isSpeakingLive || isRecording}
        />

        {/* 3. Action Command Bar: Speak Live & Record & Download */}
        <div className="flex items-center justify-between flex-wrap gap-3 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">100% Client-Side In-Browser Synthesis &bull; Zero API Key</span>
            <span className="sm:hidden">Zero-API Client Side</span>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Primary Action 1: Speak Live */}
            <button
              type="button"
              onClick={isSpeakingLive ? stopLiveSpeech : playLiveSpeech}
              disabled={!text.trim() || isRecording}
              className={`px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer ${
                isSpeakingLive
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-500/25'
                  : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-600'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {isSpeakingLive ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop Speech</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                  <span>Listen / Speak</span>
                </>
              )}
            </button>

            {/* Primary Action 2: Record & Download Audio */}
            <button
              type="button"
              onClick={() => setIsRecordingModalOpen(true)}
              disabled={isSpeakingLive || isRecording || !text.trim()}
              className="px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-lg shadow-emerald-600/30 transition-all active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-4 h-4" />
              <span>Record &amp; Download (.wav)</span>
            </button>
          </div>
        </div>

        {/* 4. Audio Player & WAV Scrubber */}
        <AudioPlayer
          audioUrl={recordedAudioUrl}
          audioDuration={recordedAudioDuration}
          audioBlob={recordedAudioBlob}
          webmBlob={recordedWebmBlob}
          voiceName={selectedWebVoice ? `${selectedWebVoice.name} (${selectedWebVoice.lang})` : 'System Voice'}
          onClearAudio={handleClearAudio}
          isSpeakingLive={isSpeakingLive}
          onStopLive={stopLiveSpeech}
          currentSegmentIndex={currentSegmentIndex}
          totalSegments={totalSegments}
          isRecording={isRecording}
        />
      </main>

      {/* Recording Setup & Progress Modal */}
      <RecordingModal
        isOpen={isRecordingModalOpen}
        onClose={() => setIsRecordingModalOpen(false)}
        isRecording={isRecording}
        recordingTime={recordingTime}
        totalEstimatedTime={estimatedDuration}
        currentSegmentIndex={currentSegmentIndex}
        totalSegments={totalSegments}
        onStartRecording={startRecordingWorkflow}
        onStopRecording={handleStopRecordingEarly}
        voiceName={selectedWebVoice?.name}
      />

      {/* Sample Scripts Picker Modal */}
      <SampleScriptsModal
        isOpen={isSampleModalOpen}
        onClose={() => setIsSampleModalOpen(false)}
        onSelectScript={(script) => setText(script)}
      />
    </div>
  );
};

export default App;

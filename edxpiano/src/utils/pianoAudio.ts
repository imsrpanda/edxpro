import { InstrumentVoice } from '../types';
import { midiToFrequency, noteToMidi } from './musicTheory';

interface ActiveVoice {
  stop: (immediate?: boolean) => void;
}

class PianoAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeVoices = new Map<string, ActiveVoice>();
  private volume = 0.75;
  private sustain = false;
  private voice: InstrumentVoice = 'grand';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      // Subtle soft compressor to prevent clipping on big chords
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.15;

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public setSustain(enabled: boolean) {
    this.sustain = enabled;
  }

  public setVoice(voice: InstrumentVoice) {
    this.voice = voice;
  }

  public playNote(note: string, durationMs?: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Retrigger cleanly if same note is already sounding
    const existing = this.activeVoices.get(note);
    if (existing) {
      existing.stop(true);
      this.activeVoices.delete(note);
    }

    const freq = midiToFrequency(noteToMidi(note));
    const now = ctx.currentTime;

    const noteGain = ctx.createGain();
    noteGain.connect(this.masterGain);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();

    if (this.voice === 'grand') {
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.25;

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(7500, freq * 6), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(600, freq * 2), now + 1.4);

      osc1.connect(filter);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      filter.connect(noteGain);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.55, now + 0.012);
      noteGain.gain.exponentialRampToValueAtTime(0.18, now + 0.45);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + (this.sustain ? 3.2 : 1.8));
    } else if (this.voice === 'electric') {
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 3, now);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.28, now);
      osc2Gain.gain.exponentialRampToValueAtTime(0.02, now + 0.25);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3800, now);

      osc1.connect(filter);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);
      filter.connect(noteGain);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.5, now + 0.01);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + (this.sustain ? 3.0 : 1.6));
    } else if (this.voice === 'synth') {
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(freq * 1.004, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(900, now + 0.9);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(noteGain);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.24, now + 0.035);
      noteGain.gain.exponentialRampToValueAtTime(0.12, now + 0.5);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + (this.sustain ? 2.8 : 1.4));
    } else {
      // musicbox
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq * 2, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 4, now);

      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.14;

      osc1.connect(noteGain);
      osc2.connect(osc2Gain);
      osc2Gain.connect(noteGain);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(0.42, now + 0.005);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + (this.sustain ? 2.2 : 1.1));
    }

    osc1.start(now);
    osc2.start(now);

    let stopped = false;
    const cleanup = (immediate = false) => {
      if (stopped || !this.ctx) return;
      stopped = true;
      const t = this.ctx.currentTime;
      const release = immediate ? 0.04 : this.sustain ? 1.1 : 0.25;
      try {
        noteGain.gain.cancelScheduledValues(t);
        noteGain.gain.setValueAtTime(Math.max(0.001, noteGain.gain.value), t);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, t + release);
        osc1.stop(t + release + 0.02);
        osc2.stop(t + release + 0.02);
      } catch {
        // Ignore already stopped oscillators
      }
    };

    this.activeVoices.set(note, { stop: cleanup });

    if (durationMs && durationMs > 0) {
      setTimeout(() => {
        this.stopNote(note);
      }, durationMs);
    }
  }

  public stopNote(note: string) {
    const voice = this.activeVoices.get(note);
    if (voice) {
      voice.stop(false);
      this.activeVoices.delete(note);
    }
  }

  public stopAll() {
    this.activeVoices.forEach((v) => v.stop(true));
    this.activeVoices.clear();
  }
}

export const pianoAudio = new PianoAudioEngine();

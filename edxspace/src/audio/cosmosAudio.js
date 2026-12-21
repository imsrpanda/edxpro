/**
 * Procedural Web Audio API space soundscape generator.
 * Zero external audio assets — synthesizes an evolving ambient drone
 * whose pitch, harmonic balance, and filter cutoff respond to cosmic zoom scale.
 */
class CosmosAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.filter = null;
    this.subOsc = null;
    this.padOsc1 = null;
    this.padOsc2 = null;
    this.shimmerOsc = null;
    this.lfo = null;
    this.isPlaying = false;
    this.currentScale = 2.0;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    // Master output chain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(420, this.ctx.currentTime);
    this.filter.Q.setValueAtTime(2.4, this.ctx.currentTime);

    // Subtle stereo delay for deep space spaciousness
    const delay = this.ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.38, this.ctx.currentTime);
    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.32, this.ctx.currentTime);

    this.filter.connect(this.masterGain);
    this.filter.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Sub-bass drone
    this.subOsc = this.ctx.createOscillator();
    this.subOsc.type = 'sine';
    this.subOsc.frequency.setValueAtTime(55, this.ctx.currentTime);
    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.38, this.ctx.currentTime);
    this.subOsc.connect(subGain);
    subGain.connect(this.filter);

    // Warm fifth pad
    this.padOsc1 = this.ctx.createOscillator();
    this.padOsc1.type = 'triangle';
    this.padOsc1.frequency.setValueAtTime(110, this.ctx.currentTime);
    const padGain1 = this.ctx.createGain();
    padGain1.gain.setValueAtTime(0.18, this.ctx.currentTime);
    this.padOsc1.connect(padGain1);
    padGain1.connect(this.filter);

    // Detuned harmonic pad
    this.padOsc2 = this.ctx.createOscillator();
    this.padOsc2.type = 'sine';
    this.padOsc2.frequency.setValueAtTime(164.81, this.ctx.currentTime);
    const padGain2 = this.ctx.createGain();
    padGain2.gain.setValueAtTime(0.14, this.ctx.currentTime);
    this.padOsc2.connect(padGain2);
    padGain2.connect(this.filter);

    // Ethereal high shimmer
    this.shimmerOsc = this.ctx.createOscillator();
    this.shimmerOsc.type = 'sine';
    this.shimmerOsc.frequency.setValueAtTime(329.63, this.ctx.currentTime);
    const shimmerGain = this.ctx.createGain();
    shimmerGain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    this.shimmerOsc.connect(shimmerGain);
    shimmerGain.connect(this.filter);

    // Slow breathing LFO on filter cutoff
    this.lfo = this.ctx.createOscillator();
    this.lfo.type = 'sine';
    this.lfo.frequency.setValueAtTime(0.11, this.ctx.currentTime);
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(110, this.ctx.currentTime);
    this.lfo.connect(lfoGain);
    lfoGain.connect(this.filter.frequency);

    this.subOsc.start();
    this.padOsc1.start();
    this.padOsc2.start();
    this.shimmerOsc.start();
    this.lfo.start();
  }

  async start() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.22, now, 0.6);
    this.isPlaying = true;
    this.updateScale(this.currentScale);
  }

  stop() {
    if (!this.ctx || !this.masterGain) {
      this.isPlaying = false;
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.35);
    this.isPlaying = false;
  }

  async toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  updateScale(logScale, isSurfaceMode = false) {
    this.currentScale = logScale;
    if (!this.ctx || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const clamped = Math.max(0, Math.min(8.6, logScale));
    const t = clamped / 8.6;

    // Base frequency rises subtly as we zoom out into galactic/cosmic scales
    const baseFreq = isSurfaceMode ? 46 : 48 + t * 44;
    const cutoff = isSurfaceMode ? 320 : 260 + Math.sin(t * Math.PI) * 620 + t * 420;

    this.subOsc.frequency.setTargetAtTime(baseFreq, now, 0.25);
    this.padOsc1.frequency.setTargetAtTime(baseFreq * 2.0, now, 0.25);
    this.padOsc2.frequency.setTargetAtTime(baseFreq * 2.996, now, 0.25);
    this.shimmerOsc.frequency.setTargetAtTime(baseFreq * (isSurfaceMode ? 4.0 : 5.99), now, 0.3);
    this.filter.frequency.setTargetAtTime(cutoff, now, 0.3);
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.isPlaying = false;
  }
}

export const cosmosAudio = new CosmosAudioEngine();

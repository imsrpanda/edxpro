import { encodeWAV } from './audioEncoder';

/**
 * Live audio recorder that captures browser tab/system audio or microphone audio,
 * and produces standard 16-bit PCM WAV and WebM audio blobs.
 */
export class LiveAudioRecorder {
  constructor() {
    this.stream = null;
    this.audioContext = null;
    this.source = null;
    this.processor = null;
    this.mediaRecorder = null;
    this.pcmChunks = [];
    this.webmChunks = [];
    this.sampleRate = 44100;
    this.startTime = 0;
    this.isRecording = false;
  }

  /**
   * Start audio capture
   * @param {'tab' | 'mic'} captureType
   */
  async start(captureType = 'tab') {
    this.pcmChunks = [];
    this.webmChunks = [];

    if (captureType === 'tab') {
      if (!navigator.mediaDevices?.getDisplayMedia) {
        throw new Error('Your browser does not support getDisplayMedia for tab audio recording.');
      }
      this.stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        }
      });
    } else {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Your browser does not support getUserMedia for audio recording.');
      }
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        }
      });
    }

    const audioTracks = this.stream.getAudioTracks();
    if (!audioTracks || audioTracks.length === 0) {
      this.stop();
      throw new Error(
        captureType === 'tab'
          ? 'No audio track detected! Please make sure you check "Share tab audio" or "Also share audio" when selecting the tab or window.'
          : 'No microphone audio track detected. Please check your audio input permissions.'
      );
    }

    // Set up Web Audio API to capture raw Float32 PCM samples
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.audioContext = new AudioContextClass();
    this.sampleRate = this.audioContext.sampleRate;
    this.source = this.audioContext.createMediaStreamSource(this.stream);

    // Buffer size 4096 samples
    this.processor = this.audioContext.createScriptProcessor(4096, 1, 1);
    this.processor.onaudioprocess = (e) => {
      const channelData = e.inputBuffer.getChannelData(0);
      this.pcmChunks.push(new Float32Array(channelData));
    };

    this.source.connect(this.processor);
    this.processor.connect(this.audioContext.destination);

    // Also record WebM via MediaRecorder for fallback
    try {
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
        ? 'audio/webm;codecs=opus'
        : 'audio/webm';
      this.mediaRecorder = new MediaRecorder(this.stream, { mimeType });
      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          this.webmChunks.push(e.data);
        }
      };
      this.mediaRecorder.start(100);
    } catch (err) {
      console.warn('MediaRecorder not available, relying on PCM WAV', err);
    }

    this.startTime = Date.now();
    this.isRecording = true;
  }

  /**
   * Stop audio capture and return encoded WAV and WebM Blobs
   */
  stop() {
    if (!this.isRecording && !this.stream) {
      return null;
    }

    const elapsedSec = (Date.now() - this.startTime) / 1000;
    this.isRecording = false;

    // Stop MediaRecorder
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch (e) {
        console.error('Error stopping MediaRecorder:', e);
      }
    }

    // Disconnect Web Audio nodes
    if (this.processor) {
      this.processor.onaudioprocess = null;
      try {
        this.processor.disconnect();
      } catch (e) {}
      this.processor = null;
    }
    if (this.source) {
      try {
        this.source.disconnect();
      } catch (e) {}
      this.source = null;
    }
    if (this.audioContext && this.audioContext.state !== 'closed') {
      try {
        this.audioContext.close();
      } catch (e) {}
      this.audioContext = null;
    }

    // Stop all media tracks (closes the screen share / mic indicator)
    if (this.stream) {
      this.stream.getTracks().forEach((track) => {
        try {
          track.stop();
        } catch (e) {}
      });
      this.stream = null;
    }

    // Assemble 16-bit PCM WAV Blob
    let wavBlob = null;
    if (this.pcmChunks.length > 0) {
      const totalLen = this.pcmChunks.reduce((acc, c) => acc + c.length, 0);
      const combined = new Float32Array(totalLen);
      let offset = 0;
      for (const chunk of this.pcmChunks) {
        combined.set(chunk, offset);
        offset += chunk.length;
      }
      wavBlob = encodeWAV(combined, this.sampleRate);
    }

    // Assemble WebM Blob
    let webmBlob = null;
    if (this.webmChunks.length > 0) {
      webmBlob = new Blob(this.webmChunks, { type: 'audio/webm' });
    }

    return {
      wavBlob: wavBlob || webmBlob,
      webmBlob,
      duration: elapsedSec,
      sampleRate: this.sampleRate,
    };
  }
}

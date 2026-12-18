/**
 * Encodes a 32-bit float audio buffer into a standard 16-bit PCM WAV Blob.
 * Compatible with all desktop/mobile audio players and browsers.
 *
 * @param {Float32Array} samples - Audio samples in range [-1.0, 1.0]
 * @param {number} sampleRate - Audio sampling rate (e.g. 24000 Hz)
 * @returns {Blob} WAV Audio Blob with MIME type audio/wav
 */
export function encodeWAV(samples, sampleRate = 24000) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  // Helper to write ASCII string to DataView
  const writeString = (view, offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  // 1. RIFF chunk descriptor
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true); // ChunkSize
  writeString(view, 8, 'WAVE');

  // 2. fmt sub-chunk
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // Subchunk1Size (16 for PCM)
  view.setUint16(20, 1, true); // AudioFormat (1 = PCM)
  view.setUint16(22, 1, true); // NumChannels (1 = Mono)
  view.setUint32(24, sampleRate, true); // SampleRate
  view.setUint32(28, sampleRate * 2, true); // ByteRate (SampleRate * NumChannels * BitsPerSample/8)
  view.setUint16(32, 2, true); // BlockAlign (NumChannels * BitsPerSample/8)
  view.setUint16(34, 16, true); // BitsPerSample (16 bits)

  // 3. data sub-chunk
  writeString(view, 36, 'data');
  view.setUint32(40, samples.length * 2, true); // Subchunk2Size

  // Write 16-bit linear PCM audio samples
  let offset = 44;
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

/**
 * Creates a silent audio buffer of a specified duration.
 *
 * @param {number} durationSeconds - Duration of silence in seconds
 * @param {number} sampleRate - Audio sampling rate (e.g. 24000 Hz)
 * @returns {Float32Array} Buffer of zeros
 */
export function createSilence(durationSeconds, sampleRate = 24000) {
  const sampleCount = Math.floor(Math.max(0.05, durationSeconds) * sampleRate);
  return new Float32Array(sampleCount);
}

/**
 * Concatenates multiple Float32Array audio buffers into a single buffer.
 *
 * @param {Float32Array[]} buffers - Array of Float32Array segments
 * @returns {Float32Array} Joined audio buffer
 */
export function concatenateAudio(buffers) {
  if (!buffers || buffers.length === 0) {
    return new Float32Array(0);
  }
  if (buffers.length === 1) {
    return buffers[0];
  }

  const totalLength = buffers.reduce((acc, b) => acc + b.length, 0);
  const result = new Float32Array(totalLength);

  let offset = 0;
  for (const buffer of buffers) {
    result.set(buffer, offset);
    offset += buffer.length;
  }

  return result;
}

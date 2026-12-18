/**
 * Zero-API-Key Speech Synthesis Engine for Kannada
 * Features:
 * - Prioritizes kn-IN (Kannada India) system voice
 * - Smart phonetic fallback to hi-IN or en-IN with transliteration if kn-IN is missing on user OS
 * - Ajji Speed mode (0.75x) for tricky retroflex pronunciation (ಳ, ಣ, ಞ)
 */

let cachedVoices = [];

function loadVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return [];
  if (cachedVoices.length > 0) return cachedVoices;
  cachedVoices = window.speechSynthesis.getVoices() || [];
  return cachedVoices;
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices() || [];
  };
}

/**
 * Speaks Kannada text with zero external API dependencies.
 * 
 * @param {string} kannadaText - Native script text (e.g., 'ಸ್ವಲ್ಪ ಅಡ್ಜಸ್ಟ್ ಮಾಡಿ')
 * @param {string} fallbackText - Latin transliteration or Devanagari text for fallback voice
 * @param {boolean} isAjjiSpeed - If true, speaks at 0.75x rate for clear articulation
 * @param {function} onEndCallback - Optional callback when speech finishes
 */
export function playKannadaSpeech(
  kannadaText,
  fallbackText = '',
  isAjjiSpeed = false,
  onEndCallback = null
) {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    console.warn('Web Speech API is not supported in this browser.');
    if (onEndCallback) onEndCallback();
    return;
  }

  // Cancel any active speech to avoid queue pileup
  window.speechSynthesis.cancel();

  const voices = loadVoices();

  // 1. Check for native Kannada voice
  const knVoice = voices.find(
    v => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('kn')) ||
         (v.name && v.name.toLowerCase().includes('kannada'))
  );

  // 2. Check for Hindi voice fallback
  const hiVoice = voices.find(
    v => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('hi')) ||
         (v.name && v.name.toLowerCase().includes('hindi'))
  );

  // 3. Check for Indian English voice fallback
  const inVoice = voices.find(
    v => (v.lang && (v.lang === 'en-IN' || v.lang.includes('IN'))) ||
         (v.name && v.name.toLowerCase().includes('india'))
  );

  const bestVoice = knVoice || hiVoice || inVoice || voices[0];

  // If using native Kannada voice, speak Kannada script.
  // If falling back to Hindi/English voice, speak transliterated/phonetic text for natural clarity.
  const textToSpeak = knVoice 
    ? kannadaText 
    : (fallbackText || kannadaText);

  const utterance = new SpeechSynthesisUtterance(textToSpeak);

  if (bestVoice) {
    utterance.voice = bestVoice;
  }

  // Speed: Normal is 0.95x, Ajji Speed is 0.72x
  utterance.rate = isAjjiSpeed ? 0.72 : 0.95;
  utterance.pitch = 1.0;

  utterance.onend = () => {
    if (onEndCallback) onEndCallback();
  };
  utterance.onerror = (e) => {
    console.warn('Speech synthesis error:', e);
    if (onEndCallback) onEndCallback();
  };

  window.speechSynthesis.speak(utterance);
}

export function stopKannadaSpeech() {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

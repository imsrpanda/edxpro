/**
 * Emotion Presets for prosody mapping in Web Speech API
 */
export const EMOTION_PRESETS = [
  {
    id: 'neutral',
    label: 'Neutral',
    icon: '🎙️',
    description: 'Natural baseline reading tone',
    pitch: 1.0,
    rate: 1.0,
    color: 'from-slate-600 to-slate-700',
    borderColor: 'border-slate-700',
    badgeColor: 'bg-slate-800 text-slate-300',
  },
  {
    id: 'excited',
    label: 'Excited',
    icon: '✨',
    description: 'High energy, uplifted pitch, enthusiastic tempo',
    pitch: 1.3,
    rate: 1.15,
    color: 'from-amber-600 to-orange-600',
    borderColor: 'border-amber-500',
    badgeColor: 'bg-amber-950/80 text-amber-300 border-amber-800',
  },
  {
    id: 'calm',
    label: 'Calm',
    icon: '🌿',
    description: 'Relaxed, smooth, lower tempo for meditation or intros',
    pitch: 0.95,
    rate: 0.88,
    color: 'from-emerald-600 to-teal-600',
    borderColor: 'border-emerald-500',
    badgeColor: 'bg-emerald-950/80 text-emerald-300 border-emerald-800',
  },
  {
    id: 'sad',
    label: 'Sad',
    icon: '😢',
    description: 'Somber, lower pitch and deliberate pace',
    pitch: 0.8,
    rate: 0.82,
    color: 'from-blue-600 to-cyan-700',
    borderColor: 'border-blue-500',
    badgeColor: 'bg-blue-950/80 text-blue-300 border-blue-800',
  },
  {
    id: 'angry',
    label: 'Angry',
    icon: '⚡',
    description: 'Sharp attack, elevated pitch, assertive pacing',
    pitch: 1.25,
    rate: 1.2,
    color: 'from-rose-600 to-red-700',
    borderColor: 'border-rose-500',
    badgeColor: 'bg-rose-950/80 text-rose-300 border-rose-800',
  },
  {
    id: 'whisper',
    label: 'Whisper',
    icon: '🤫',
    description: 'Intimate, soft, reduced pitch register',
    pitch: 0.75,
    rate: 0.85,
    color: 'from-purple-600 to-indigo-700',
    borderColor: 'border-purple-500',
    badgeColor: 'bg-purple-950/80 text-purple-300 border-purple-800',
  },
];

/**
 * Regional Voice Groups for intuitive browsing
 */
export const REGIONAL_GROUPS = [
  { id: 'in', label: '🇮🇳 India (English & Hindi)', icon: '🇮🇳' },
  { id: 'en-US', label: '🇺🇸 English (US)', icon: '🇺🇸' },
  { id: 'en-GB', label: '🇬🇧 English (UK)', icon: '🇬🇧' },
  { id: 'europe', label: '🇪🇺 Europe', icon: '🇪🇺' },
  { id: 'asia', label: '🌏 Asia & Mideast', icon: '🌏' },
  { id: 'all', label: '🌍 All Languages', icon: '🌍' },
];

/**
 * Common human-friendly language display names for IETF language tags
 */
export const LANGUAGE_DISPLAY_NAMES = {
  // Indian Languages & Accents
  'en-IN': '🇮🇳 English (India)',
  'hi-IN': '🇮🇳 Hindi (India) हिन्दी',
  'bn-IN': '🇮🇳 Bengali (India) বাংলা',
  'ta-IN': '🇮🇳 Tamil (India) தமிழ்',
  'te-IN': '🇮🇳 Telugu (India) తెలుగు',
  'mr-IN': '🇮🇳 Marathi (India) मराठी',
  'gu-IN': '🇮🇳 Gujarati (India) ગુજરાતી',
  'kn-IN': '🇮🇳 Kannada (India) ಕನ್ನಡ',
  'ml-IN': '🇮🇳 Malayalam (India) മലയാളം',
  'pa-IN': '🇮🇳 Punjabi (India) ਪੰਜਾਬੀ',
  'ur-IN': '🇮🇳 Urdu (India) اردو',

  // Major World Languages
  'en-US': '🇺🇸 English (United States)',
  'en-GB': '🇬🇧 English (United Kingdom)',
  'en-AU': '🇦🇺 English (Australia)',
  'en-CA': '🇨🇦 English (Canada)',
  'es-ES': '🇪🇸 Spanish (Spain) Español',
  'es-MX': '🇲🇽 Spanish (Mexico)',
  'fr-FR': '🇫🇷 French (France) Français',
  'fr-CA': '🇨🇦 French (Canada)',
  'de-DE': '🇩🇪 German (Germany) Deutsch',
  'it-IT': '🇮🇹 Italian (Italy) Italiano',
  'pt-BR': '🇧🇷 Portuguese (Brazil)',
  'pt-PT': '🇵🇹 Portuguese (Portugal)',
  'ru-RU': '🇷🇺 Russian (Russia) Русский',
  'ja-JP': '🇯🇵 Japanese (Japan) 日本語',
  'ko-KR': '🇰🇷 Korean (Korea) 한국어',
  'zh-CN': '🇨🇳 Chinese (Simplified) 中文',
  'zh-TW': '🇹🇼 Chinese (Traditional)',
  'ar-SA': '🇸🇦 Arabic (Saudi Arabia) العربية',
  'nl-NL': '🇳🇱 Dutch (Netherlands)',
  'pl-PL': '🇵🇱 Polish (Poland) Polski',
  'tr-TR': '🇹🇷 Turkish (Turkey) Türkçe',
  'vi-VN': '🇻🇳 Vietnamese (Vietnam) Tiếng Việt',
  'th-TH': '🇹🇭 Thai (Thailand) ไทย',
  'id-ID': '🇮🇩 Indonesian (Indonesia)',
  'sv-SE': '🇸🇪 Swedish (Sweden)',
  'el-GR': '🇬🇷 Greek (Greece)',
  'he-IL': '🇮🇱 Hebrew (Israel)',
  'uk-UA': '🇺🇦 Ukrainian (Ukraine)',
};

/**
 * Helper to get a human-friendly language name
 */
export function getLanguageDisplayName(langCode) {
  if (!langCode) return 'System Default';
  if (LANGUAGE_DISPLAY_NAMES[langCode]) {
    return LANGUAGE_DISPLAY_NAMES[langCode];
  }
  const normalized = langCode.replace('_', '-');
  if (LANGUAGE_DISPLAY_NAMES[normalized]) {
    return LANGUAGE_DISPLAY_NAMES[normalized];
  }
  const primary = normalized.split('-')[0].toLowerCase();
  for (const [key, name] of Object.entries(LANGUAGE_DISPLAY_NAMES)) {
    if (key.toLowerCase().startsWith(primary)) {
      return name.split('(')[0].trim() + ` (${langCode})`;
    }
  }
  return langCode;
}

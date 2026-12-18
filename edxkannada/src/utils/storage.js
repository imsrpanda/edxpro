/**
 * LocalStorage state persistence for EdxKannada
 */

const STORAGE_KEY = 'edxkannada_user_state_v1';

const DEFAULT_STATE = {
  bridgeLanguage: 'english', // 'english' | 'hindi'
  xp: 0,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  lifelines: 3, // "Adjust Maadi" tokens
  completedEpisodes: [],
  masteredWords: [],
  savedWords: ['ph-1', 'ph-6'], // defaults with Swalpa Adjust Maadi & Oota Aaytha
  ajjiSpeed: false, // 0.75x speed
};

export function loadUserState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    
    // Check daily streak
    const today = new Date().toISOString().split('T')[0];
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const lastDate = new Date(parsed.lastActiveDate);
      const currDate = new Date(today);
      const diffDays = Math.round((currDate - lastDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        parsed.streak = (parsed.streak || 1) + 1;
      } else if (diffDays > 1) {
        parsed.streak = 1;
      }
      parsed.lastActiveDate = today;
      saveUserState(parsed);
    }

    return { ...DEFAULT_STATE, ...parsed };
  } catch (err) {
    console.warn('Failed to load user state from localStorage', err);
    return DEFAULT_STATE;
  }
}

export function saveUserState(state) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Failed to save user state to localStorage', err);
  }
}

export function resetUserState() {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    localStorage.removeItem(STORAGE_KEY);
    return DEFAULT_STATE;
  } catch (err) {
    return DEFAULT_STATE;
  }
}

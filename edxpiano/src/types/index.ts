export type InstrumentVoice = 'grand' | 'electric' | 'synth' | 'musicbox';

export type PlayMode = 'free' | 'practice' | 'autoplay';

export interface PianoKeyDef {
  note: string;       // e.g., "C4", "C#4"
  pitchClass: string; // e.g., "C", "C#"
  octave: number;     // e.g., 4
  isBlack: boolean;
  frequency: number;
  solfege: string;    // Do, Re, Mi...
  shortcut?: string;  // Optional computer keyboard key
}

export interface SongNote {
  note: string;       // e.g., "C4"
  beats: number;      // e.g., 1, 0.5, 2
  lyric?: string;     // Optional lyric syllable or hint
}

export interface Song {
  id: string;
  title: string;
  composer: string;
  category?: 'Classic' | 'Bollywood';
  difficulty: 'Beginner' | 'Easy' | 'Intermediate';
  bpm: number;
  emoji: string;
  description: string;
  notes: SongNote[];
}

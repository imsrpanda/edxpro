import { PianoKeyDef } from '../types';

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
const SOLFEGE_MAP: Record<string, string> = {
  C: 'Do',
  'C#': 'Di',
  D: 'Re',
  'D#': 'Ri',
  E: 'Mi',
  F: 'Fa',
  'F#': 'Fi',
  G: 'Sol',
  'G#': 'Si',
  A: 'La',
  'A#': 'Li',
  B: 'Ti',
};

export function noteToMidi(note: string): number {
  const match = /^([A-G]#?)(\d)$/.exec(note);
  if (!match) return 60;
  const [, pitch, octStr] = match;
  const idx = NOTE_NAMES.indexOf(pitch as (typeof NOTE_NAMES)[number]);
  const octave = Number(octStr);
  return (octave + 1) * 12 + idx;
}

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function buildKeysForRange(startOctave: number, endOctave: number): PianoKeyDef[] {
  const keys: PianoKeyDef[] = [];
  for (let oct = startOctave; oct <= endOctave; oct++) {
    for (const pitch of NOTE_NAMES) {
      const note = `${pitch}${oct}`;
      const midi = noteToMidi(note);
      keys.push({
        note,
        pitchClass: pitch,
        octave: oct,
        isBlack: pitch.includes('#'),
        frequency: midiToFrequency(midi),
        solfege: SOLFEGE_MAP[pitch] || pitch,
      });
    }
  }
  // Include top C of endOctave + 1 for complete scale feel
  const topOct = endOctave + 1;
  const topNote = `C${topOct}`;
  keys.push({
    note: topNote,
    pitchClass: 'C',
    octave: topOct,
    isBlack: false,
    frequency: midiToFrequency(noteToMidi(topNote)),
    solfege: 'Do',
  });
  return keys;
}

export function detectChordName(activeNotes: string[]): string | null {
  if (activeNotes.length < 3) return null;
  const uniquePitches = Array.from(
    new Set(activeNotes.map((n) => n.replace(/\d+$/, '')))
  );
  if (uniquePitches.length < 3) return null;

  const pitchIndices = uniquePitches.map((p) =>
    NOTE_NAMES.indexOf(p as (typeof NOTE_NAMES)[number])
  );

  for (const rootIdx of pitchIndices) {
    const intervals = pitchIndices.map((idx) => (idx - rootIdx + 12) % 12);
    const rootName = NOTE_NAMES[rootIdx];
    if (intervals.includes(4) && intervals.includes(7)) {
      if (intervals.includes(11)) return `${rootName} Maj7`;
      if (intervals.includes(10)) return `${rootName}7`;
      return `${rootName} Major`;
    }
    if (intervals.includes(3) && intervals.includes(7)) {
      if (intervals.includes(10)) return `${rootName}m7`;
      return `${rootName} Minor`;
    }
    if (intervals.includes(5) && intervals.includes(7)) {
      return `${rootName}sus4`;
    }
    if (intervals.includes(3) && intervals.includes(6)) {
      return `${rootName}dim`;
    }
  }
  return null;
}

export function getKeyboardMapping(baseOctave: number): Record<string, string> {
  const nextOct = baseOctave + 1;
  return {
    a: `C${baseOctave}`,
    w: `C#${baseOctave}`,
    s: `D${baseOctave}`,
    e: `D#${baseOctave}`,
    d: `E${baseOctave}`,
    f: `F${baseOctave}`,
    t: `F#${baseOctave}`,
    g: `G${baseOctave}`,
    y: `G#${baseOctave}`,
    h: `A${baseOctave}`,
    u: `A#${baseOctave}`,
    j: `B${baseOctave}`,
    k: `C${nextOct}`,
    o: `C#${nextOct}`,
    l: `D${nextOct}`,
    p: `D#${nextOct}`,
    ';': `E${nextOct}`,
  };
}

export function getShortcutForNote(note: string, baseOctave: number): string | undefined {
  const map = getKeyboardMapping(baseOctave);
  for (const [key, mappedNote] of Object.entries(map)) {
    if (mappedNote === note) return key.toUpperCase();
  }
  return undefined;
}

import { consonants, vowels, type Letter } from './letters';
import type { AudioKey } from './types';

export type Syllable = {
  id: string; // e.g. "ba", "baa", "shoo"
  text: string; // what is shown on the tile
  consonantId: string;
  vowelId: string;
  long: boolean; // true for the long vowel (aa, ee, ii, oo, uu)
  audio: AudioKey; // e.g. "syllables/baa" → assets/audio/syllables/baa.mp3
};

function makeSyllable(c: Letter, v: Letter, long: boolean): Syllable {
  const text = c.lower + v.lower + (long ? v.lower : '');
  return { id: text, text, consonantId: c.id, vowelId: v.id, long, audio: `syllables/${text}` };
}

// Every consonant + every vowel, short and long: 21 × 5 × 2 = 210 syllables.
// Generated from data/letters.ts so nothing is hand-written.
export const syllables: Syllable[] = consonants.flatMap((c) =>
  vowels.flatMap((v) => [makeSyllable(c, v, false), makeSyllable(c, v, true)]),
);

// For one consonant: the 5 vowels, each with its short and long syllable.
export function syllableRowsFor(consonantId: string) {
  return vowels.map((v) => ({
    vowel: v,
    short: syllables.find((s) => s.consonantId === consonantId && s.vowelId === v.id && !s.long)!,
    long: syllables.find((s) => s.consonantId === consonantId && s.vowelId === v.id && s.long)!,
  }));
}

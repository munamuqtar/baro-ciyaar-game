import type { AudioFile } from './types';

export type Letter = {
  id: string;
  upper: string; // shown big, e.g. "B" or "Kh"
  lower: string; // e.g. "b" or "kh"
  type: 'shibbane' | 'shaqal'; // consonant | vowel
  word: string; // simple Somali example word
  english: string; // developer note only — never shown to children
  audio: AudioFile; // the letter sound
  wordAudio: AudioFile; // the example word spoken
};

const letter = (
  upper: string,
  type: Letter['type'],
  word: string,
  english: string,
): Letter => ({
  id: upper.toLowerCase(),
  upper,
  lower: upper.toLowerCase(),
  type,
  word,
  english,
  audio: null,
  wordAudio: null,
});

// The 21 Somali consonants (shibbanayaal), in alphabet order.
export const consonants: Letter[] = [
  letter('B', 'shibbane', 'bisad', 'cat'),
  letter('T', 'shibbane', 'tufaax', 'apple'),
  letter('J', 'shibbane', 'jiir', 'mouse'),
  letter('X', 'shibbane', 'xidig', 'star'),
  letter('Kh', 'shibbane', 'khudaar', 'vegetables'),
  letter('D', 'shibbane', 'dameer', 'donkey'),
  letter('R', 'shibbane', 'rah', 'frog'),
  letter('S', 'shibbane', 'subag', 'butter'),
  letter('Sh', 'shibbane', 'shimbir', 'bird'),
  letter('Dh', 'shibbane', 'dhagax', 'stone'),
  letter('C', 'shibbane', 'caano', 'milk'),
  letter('G', 'shibbane', 'geel', 'camel'),
  letter('F', 'shibbane', 'faras', 'horse'),
  letter('Q', 'shibbane', 'qalin', 'pen'),
  letter('K', 'shibbane', 'kubad', 'ball'),
  letter('L', 'shibbane', 'libaax', 'lion'),
  letter('M', 'shibbane', 'moos', 'banana'),
  letter('N', 'shibbane', 'nal', 'lamp'),
  letter('W', 'shibbane', 'wan', 'ram (male sheep)'),
  letter('H', 'shibbane', 'hooyo', 'mother'),
  letter('Y', 'shibbane', 'yaxaas', 'crocodile'),
];

// The 5 Somali vowels (shaqallo).
export const vowels: Letter[] = [
  letter('A', 'shaqal', 'aabbe', 'father'),
  letter('E', 'shaqal', 'eey', 'dog'),
  letter('I', 'shaqal', 'ilig', 'tooth'),
  letter('O', 'shaqal', 'oday', 'old man'),
  letter('U', 'shaqal', 'ukun', 'egg'),
];

export const letters: Letter[] = [...consonants, ...vowels];

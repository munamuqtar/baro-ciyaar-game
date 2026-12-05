import type { AudioFile } from './types';

export type SomaliNumber = {
  value: number;
  word: string;
  audio: AudioFile;
};

// Numbers 1–10 in Somali.
export const numbers: SomaliNumber[] = [
  { value: 1, word: 'kow', audio: null },
  { value: 2, word: 'labo', audio: null },
  { value: 3, word: 'saddex', audio: null },
  { value: 4, word: 'afar', audio: null },
  { value: 5, word: 'shan', audio: null },
  { value: 6, word: 'lix', audio: null },
  { value: 7, word: 'toddobo', audio: null },
  { value: 8, word: 'siddeed', audio: null },
  { value: 9, word: 'sagaal', audio: null },
  { value: 10, word: 'toban', audio: null },
];

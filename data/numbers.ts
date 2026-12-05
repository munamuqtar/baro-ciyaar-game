import type { AudioKey } from './types';

export type SomaliNumber = {
  value: number;
  word: string;
  audio: AudioKey; // e.g. "numbers/3" → assets/audio/numbers/3.mp3
};

const WORDS = ['kow', 'laba', 'saddex', 'afar', 'shan', 'lix', 'toddoba', 'siddeed', 'sagaal', 'toban'];

// Numbers 1–10 in Somali.
export const numbers: SomaliNumber[] = WORDS.map((word, i) => ({
  value: i + 1,
  word,
  audio: `numbers/${i + 1}`,
}));

export function findNumber(value: number | string | undefined): SomaliNumber | undefined {
  return numbers.find((n) => n.value === Number(value));
}

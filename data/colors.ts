import type { AudioFile } from './types';

export type SomaliColor = {
  id: string;
  word: string;
  english: string; // developer note only — never shown to children
  hex: string; // the color itself
  textHex: string; // readable text color on top of it
  audio: AudioFile;
};

export const colors: SomaliColor[] = [
  { id: 'cas', word: 'cas', english: 'red', hex: '#E53935', textHex: '#FFFFFF', audio: null },
  { id: 'buluug', word: 'buluug', english: 'blue', hex: '#1E88E5', textHex: '#FFFFFF', audio: null },
  { id: 'cagaar', word: 'cagaar', english: 'green', hex: '#43A047', textHex: '#FFFFFF', audio: null },
  { id: 'jaalle', word: 'jaalle', english: 'yellow', hex: '#FDD835', textHex: '#3E2723', audio: null },
  { id: 'madow', word: 'madow', english: 'black', hex: '#212121', textHex: '#FFFFFF', audio: null },
  { id: 'caddaan', word: 'caddaan', english: 'white', hex: '#FFFFFF', textHex: '#3E2723', audio: null },
];

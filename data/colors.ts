import type { AudioKey } from './types';

export type SomaliColor = {
  id: string;
  word: string;
  english: string; // developer note only — never shown to children
  hex: string; // the color itself
  textHex: string; // readable text color on top of it
  audio: AudioKey; // e.g. "colors/cas" → assets/audio/colors/cas.mp3
};

export const colors: SomaliColor[] = [
  { id: 'cas', word: 'cas', english: 'red', hex: '#E53935', textHex: '#FFFFFF', audio: 'colors/cas' },
  { id: 'buluug', word: 'buluug', english: 'blue', hex: '#1E88E5', textHex: '#FFFFFF', audio: 'colors/buluug' },
  { id: 'cagaar', word: 'cagaar', english: 'green', hex: '#43A047', textHex: '#FFFFFF', audio: 'colors/cagaar' },
  { id: 'jaalle', word: 'jaalle', english: 'yellow', hex: '#FDD835', textHex: '#3E2723', audio: 'colors/jaalle' },
  { id: 'madow', word: 'madow', english: 'black', hex: '#212121', textHex: '#FFFFFF', audio: 'colors/madow' },
  { id: 'caddaan', word: 'caddaan', english: 'white', hex: '#FFFFFF', textHex: '#3E2723', audio: 'colors/caddaan' },
];

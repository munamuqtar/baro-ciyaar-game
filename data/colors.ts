import type { AudioKey } from './types';

export type SomaliColor = {
  id: string;
  word: string;
  english: string; // developer note only — never shown to children
  hex: string; // the color itself
  textHex: string; // readable text/arrow color on top of it
  audio: AudioKey; // e.g. "colors/cas" → assets/audio/colors/cas.mp3
  example: {
    emoji: string; // something that has this color (old, widely supported emoji)
    word: string; // its Somali name
    audio: AudioKey; // e.g. "words/tufaax" (shared with the letter words)
  };
};

const color = (
  id: string,
  english: string,
  hex: string,
  textHex: string,
  emoji: string,
  exampleWord: string,
): SomaliColor => ({
  id,
  word: id,
  english,
  hex,
  textHex,
  audio: `colors/${id}`,
  example: { emoji, word: exampleWord, audio: `words/${exampleWord}` },
});

export const somaliColors: SomaliColor[] = [
  color('cas', 'red', '#E53935', '#FFFFFF', '🍎', 'tufaax'),
  color('buluug', 'blue', '#1E88E5', '#FFFFFF', '💧', 'biyo'),
  color('cagaar', 'green', '#43A047', '#FFFFFF', '🌳', 'geed'),
  color('jaalle', 'yellow', '#FDD835', '#3E2723', '🍌', 'moos'),
  color('madow', 'black', '#212121', '#FFFFFF', '🌑', 'habeen'),
  color('caddaan', 'white', '#FFFFFF', '#3E2723', '🥛', 'caano'),
];

export function findColor(id: string | undefined): SomaliColor | undefined {
  return somaliColors.find((c) => c.id === id);
}

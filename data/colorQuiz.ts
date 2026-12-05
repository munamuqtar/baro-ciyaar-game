import { somaliColors, type SomaliColor } from './colors';
import { shuffle } from './random';

export type ColorQuestion = {
  answer: SomaliColor;
  options: SomaliColor[]; // 3 colors
};

export const COLOR_QUESTIONS_PER_ROUND = 5;
export const COLOR_OPTIONS = 3;
export const COLOR_EARLY_ROUNDS = 3;

// Colors that are hard to tell apart for small children (or on a dim cheap screen).
export const COLOR_LOOK_ALIKES: [string, string][] = [
  ['jaalle', 'caddaan'], // yellow / white: both very light
  ['madow', 'buluug'], // black / blue: both dark on a dim screen
];

function looksAlike(a: string, b: string): boolean {
  return COLOR_LOOK_ALIKES.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

/** 5 different colors to find, each with 2 other colors. Early rounds avoid look-alikes. */
export function makeColorRound(roundsPlayed: number): ColorQuestion[] {
  const avoid = roundsPlayed < COLOR_EARLY_ROUNDS;
  return shuffle(somaliColors)
    .slice(0, COLOR_QUESTIONS_PER_ROUND)
    .map((answer) => {
      const chosen: SomaliColor[] = [answer];
      for (const c of shuffle(somaliColors)) {
        if (chosen.length === COLOR_OPTIONS) break;
        if (chosen.some((x) => x.id === c.id)) continue;
        if (avoid && chosen.some((x) => looksAlike(x.id, c.id))) continue;
        chosen.push(c);
      }
      return { answer, options: shuffle(chosen) };
    });
}

import { letters, type Letter } from './letters';

export type LetterForm = 'upper' | 'lower';

export type Question = {
  answer: Letter;
  options: Letter[]; // 3 letters, all shown in the same `form`
  form: LetterForm; // never mix "D" and "d" in one question
};

export const QUESTIONS_PER_ROUND = 5;
export const OPTIONS_PER_QUESTION = 3;

// Letter form for each question: start with capitals (easier), then small letters.
export const ROUND_FORMS: LetterForm[] = ['upper', 'upper', 'upper', 'lower', 'lower'];

// For a child's first rounds, letters that look alike never appear together.
export const EARLY_ROUNDS = 3;

// Pairs of letter ids that small children easily mix up (capital or small form).
export const LOOK_ALIKES: [string, string][] = [
  ['b', 'd'], // b / d
  ['q', 'g'], // q / g
  ['m', 'n'], // M N / m n
  ['m', 'w'], // M / W upside down
  ['n', 'u'], // n / u upside down
  ['n', 'h'], // n / h
  ['i', 'l'], // i / l
  ['i', 'j'], // i / j
  ['c', 'e'], // c / e
  ['c', 'o'], // C / O, c / o
  ['c', 'g'], // C / G
  ['a', 'o'], // a / o
  ['o', 'q'], // O / Q
  ['e', 'f'], // E / F
  ['k', 'x'], // K / X
  ['x', 'y'], // X / Y
  ['s', 'sh'], // S / Sh
  ['d', 'dh'], // D / Dh
  ['k', 'kh'], // K / Kh
  ['h', 'kh'], // h / kh
  ['h', 'sh'], // h / sh
];

export function looksAlike(a: string, b: string): boolean {
  return LOOK_ALIKES.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
}

export function letterInForm(letter: Letter, form: LetterForm): string {
  return form === 'upper' ? letter.upper : letter.lower;
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * One quiz round: 5 different letters to find, each shown with 2 other letters.
 * `roundsPlayed` = rounds the child has finished before; early rounds avoid look-alikes.
 */
export function makeRound(roundsPlayed: number): Question[] {
  const avoidLookAlikes = roundsPlayed < EARLY_ROUNDS;
  return shuffle(letters)
    .slice(0, QUESTIONS_PER_ROUND)
    .map((answer, i) => {
      const chosen: Letter[] = [answer];
      for (const candidate of shuffle(letters)) {
        if (chosen.length === OPTIONS_PER_QUESTION) break;
        if (chosen.some((c) => c.id === candidate.id)) continue;
        if (avoidLookAlikes && chosen.some((c) => looksAlike(c.id, candidate.id))) continue;
        chosen.push(candidate);
      }
      return { answer, options: shuffle(chosen), form: ROUND_FORMS[i % ROUND_FORMS.length] };
    });
}

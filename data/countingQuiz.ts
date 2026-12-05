import { numbers, type SomaliNumber } from './numbers';
import { pickOne, shuffle } from './random';
import type { IllustrationName } from './types';

export type CountingQuestion = {
  answer: SomaliNumber; // how many animals are shown
  options: number[]; // 3 numbers, smallest first (e.g. 2, 4, 5)
  animal: IllustrationName; // drawing shown `answer.value` times
};

export const COUNTING_QUESTIONS_PER_ROUND = 5;

// Highest number for each question: start easy (1–5), then 1–10.
export const COUNTING_RANGES = [5, 5, 5, 10, 10];

// Camel, goat, bird.
export const ANIMALS: IllustrationName[] = ['geel', 'ri', 'shimbir'];

export function makeCountingRound(): CountingQuestion[] {
  const used = new Set<number>();
  return COUNTING_RANGES.slice(0, COUNTING_QUESTIONS_PER_ROUND).map((max) => {
    const inRange = numbers.filter((n) => n.value <= max);
    // Prefer a number we haven't asked yet this round.
    const fresh = inRange.filter((n) => !used.has(n.value));
    const answer = pickOne(fresh.length ? fresh : inRange);
    used.add(answer.value);

    const others = shuffle(inRange.filter((n) => n.value !== answer.value))
      .slice(0, 2)
      .map((n) => n.value);
    return {
      answer,
      options: [answer.value, ...others].sort((a, b) => a - b),
      animal: pickOne(ANIMALS),
    };
  });
}

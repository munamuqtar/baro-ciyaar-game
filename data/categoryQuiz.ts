import type { CategoryItem, EngineCategory } from './categories/types';
import { pickOne, shuffle } from './random';

export type CategoryQuestion = { answer: CategoryItem; options: CategoryItem[]; level: number };

export const CATEGORY_QUESTIONS = 5;
// From level 2 on, this many questions of a round go back to earlier levels (review).
export const REVIEW_QUESTIONS = 1;

/**
 * 5 questions about the newest open level (`level`, 1-based), each with the right
 * item and 2 others, in random order. From level 2 on, one question reviews an
 * earlier level. The same item is not asked twice in a round (when there are enough items).
 */
export function makeCategoryRound(category: EngineCategory, level: number): CategoryQuestion[] {
  const lv = Math.min(Math.max(1, level), category.levels.length);
  const current = category.levels[lv - 1];
  const earlier = category.levels.slice(0, lv - 1).flat();
  const open = [...earlier, ...current];

  const review = earlier.length ? shuffle(earlier).slice(0, REVIEW_QUESTIONS) : [];
  const order = shuffle(current);
  const answers = [
    ...review,
    ...Array.from({ length: CATEGORY_QUESTIONS - review.length }, (_, i) => order[i % order.length] ?? pickOne(current)),
  ];

  return shuffle(answers).map((answer) => {
    // Wrong choices come from the answer's own level when it has enough items, else from all open items.
    const home = current.includes(answer) && current.length >= 3 ? current : open;
    const others = shuffle(home.filter((x) => x.id !== answer.id)).slice(0, 2);
    return { answer, options: shuffle([answer, ...others]), level: lv };
  });
}

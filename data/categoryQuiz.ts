import type { CategoryItem } from './categories/types';
import { pickOne, shuffle } from './random';

export type CategoryQuestion = { answer: CategoryItem; options: CategoryItem[] };

export const CATEGORY_QUESTIONS = 5;

// 5 questions, each with the right item and 2 others, in random order.
// The same item is not asked twice in a round (when there are enough items).
export function makeCategoryRound(items: CategoryItem[]): CategoryQuestion[] {
  const order = shuffle(items);
  return Array.from({ length: CATEGORY_QUESTIONS }, (_, i) => {
    const answer = order[i % order.length] ?? pickOne(items);
    const others = shuffle(items.filter((x) => x.id !== answer.id)).slice(0, 2);
    return { answer, options: shuffle([answer, ...others]) };
  });
}

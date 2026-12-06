import { jirkayga } from './jirkayga';
import { qoyskayga } from './qoyskayga';
import type { AgeGroup, Category, CategoryItem, EngineCategory } from './types';
import { xayawaanka } from './xayawaanka';

// Every card on the home screen, in order.
export const CATEGORIES: Category[] = [
  { kind: 'screen', id: 'xarfaha', title: 'Xarfaha', color: 'sunset', ages: ['3-5', '6-9'], art: { icon: 'letters' }, href: '/xarfaha' },
  { kind: 'screen', id: 'tirinta', title: 'Tirinta', color: 'ocean', ages: ['3-5', '6-9'], art: { icon: 'abacus' }, href: '/tirinta' },
  { kind: 'screen', id: 'midabada', title: 'Midabada', color: 'teal', ages: ['3-5'], art: { icon: 'palette' }, href: '/midabada' },
  { kind: 'screen', id: 'sheekooyin', title: 'Sheekooyin', color: 'indigo', ages: ['3-5', '6-9'], art: { icon: 'book' }, href: '/sheekooyin' },
  xayawaanka,
  jirkayga,
  qoyskayga,
];

export const ENGINE_CATEGORIES: EngineCategory[] = CATEGORIES.filter((c): c is EngineCategory => c.kind === 'engine');

export function findEngineCategory(id: string | undefined): EngineCategory | undefined {
  return ENGINE_CATEGORIES.find((c) => c.id === id);
}

export function categoriesFor(age: AgeGroup | 'all'): Category[] {
  return age === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.ages.includes(age));
}

/** How many levels are open, kept inside the category's real number of levels. */
export function clampLevels(category: EngineCategory, open: number | undefined): number {
  return Math.min(Math.max(1, open ?? 1), category.levels.length);
}

/** The items the child can see: every item of the open levels. */
export function openItems(category: EngineCategory, open: number | undefined): CategoryItem[] {
  return category.levels.slice(0, clampLevels(category, open)).flat();
}

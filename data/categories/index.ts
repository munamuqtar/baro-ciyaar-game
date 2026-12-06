import { jirkayga } from './jirkayga';
import { qoyskayga } from './qoyskayga';
import type { AgeGroup, Category, EngineCategory } from './types';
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

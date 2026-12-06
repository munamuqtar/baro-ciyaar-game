import { item, type EngineCategory } from './types';

// Xayawaanka (animals). Word list approved by the owner (2026-12-06).
const C = 'xayawaanka';

export const xayawaanka: EngineCategory = {
  kind: 'engine',
  id: C,
  title: 'Xayawaanka',
  color: 'tree',
  ages: ['3-5', '6-9'],
  art: { picture: 'libaax' },
  quizTarget: 'silhouette',
  intro: { text: 'Xayawaanka', audio: `categories/${C}/title` },
  items: [
    item(C, 'geel', 'geel', 'geel', 'geela'),
    item(C, 'libaax', 'libaax', 'libaax', 'libaaxa'),
    item(C, 'ari', 'ari', 'ri', 'ariga'),
    item(C, 'lo', "lo'", 'lo', "lo'da"),
    item(C, 'faras', 'faras', 'faras', 'faraska'),
    item(C, 'eey', 'eey', 'eey', 'eeyga'),
    item(C, 'bisad', 'bisad', 'bisad', 'bisadda'),
    item(C, 'shimbir', 'shimbir', 'shimbir', 'shimbirta'),
    item(C, 'maroodi', 'maroodi', 'maroodi', 'maroodiga'),
    item(C, 'jiir', 'jiir', 'jiir', 'jiirka'),
  ],
};

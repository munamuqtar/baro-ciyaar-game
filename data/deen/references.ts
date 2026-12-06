import type { Reference, Review } from './model';

const inReview = (notes: string[]): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes,
  history: [{ status: 'in_review', by: 'developer', at: '2026-12-06', note: 'Filled from the sources; not yet checked.' }],
});

export const REFERENCES: Reference[] = [
  {
    id: 'kitaab-1',
    kind: 'book',
    title: 'صفة صلاة النبي ﷺ من التكبير إلى التسليم كأنك تراها — The Prophet\'s Prayer Described (Sifatu Salaatin-Nabi)',
    author: 'محمد ناصر الدين الألباني — Muhammad Nasir-ud-Din al-Albani',
    edition:
      'مكتبة المعارف للنشر والتوزيع، الرياض (Maktabat al-Ma\'arif, Riyadh). Digital text: usul.ai, source "turath", version v-UT59iuzu. Page numbers are those of this Arabic edition.',
    volume: null,
    review: inReview([
      'Page numbers refer to the ARABIC original. The English translation "The Prophet\'s Prayer Described" has different page numbers.',
      'The digital text has NO harakat on the du\'as, so the Arabic was copied without harakat. Please add them (or tell us which vocalized source to use).',
      'The digital text has typing errors, e.g. p.133 "سبوح قدوح" and p.185 "يفغر" — please compare every text with the printed book.',
      'Edition year not given in the digital metadata — please check the printed copy.',
    ]),
  },
  {
    id: 'quran',
    kind: 'quran',
    title: 'القرآن الكريم — the Qur\'an, Uthmani script (Hafs)',
    author: null,
    edition: 'Quran.com API v4, text_uthmani, retrieved 2026-12-06',
    volume: null,
    review: inReview(['Copied by script, verse by verse, with full harakat.']),
  },
];

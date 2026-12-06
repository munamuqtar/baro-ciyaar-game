import type { Review } from './model';
import { SOURCE_QUOTES, SOURCE_TEXTS, type SourceQuote } from './sourceTexts';

// Points where Al-Albani (secondary reference) and the Shafi'i curriculum may differ.
// The CHILDREN'S text always follows the Shafi'i position (Safinat an-Naja, Matn Abi
// Shuja' and its commentary Fath al-Qarib). Al-Albani's view is kept here for the
// sheikh only. Where the Shafi'i sources do not settle the point, `shafiiComplete`
// is false and `missing` says what is missing. All Arabic comes from the sources
// (copied by scripts/deen-sources.mjs).

export type Difference = {
  id: string;
  topic: string;
  albani: SourceQuote;
  shafii: SourceQuote[]; // empty = not found in the Shafi'i sources
  shafiiComplete: boolean; // false = the quotes do not settle the exact point
  missing: string | null;
  childText: string; // what the children's lesson does now
  appliesTo: string[]; // lesson / recitation ids
  review: Review;
};

const q = (id: string): SourceQuote => {
  const quote = SOURCE_QUOTES[id] ?? SOURCE_TEXTS[id];
  if (!quote) throw new Error(`No quote "${id}" — run npm run deen:sources`);
  return { arabic: quote.arabic, citation: quote.citation };
};

const inReview = (): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes: [],
  history: [{ status: 'in_review', by: 'developer', at: '2026-12-06', note: 'Prepared from the sources for the sheikh.' }],
});

export const DIFFERENCES: Difference[] = [
  {
    id: 'hands-place',
    topic: 'Where the hands are placed when standing',
    albani: q('albani.hands-chest'),
    shafii: [q('abishuja.hayat'), q('fathqarib.hands-place')],
    shafiiComplete: true,
    missing: null,
    childText: 'Right hand on the left hand, below the chest and above the navel (Fath al-Qarib p.81).',
    appliesTo: ['qiyaam'],
    review: inReview(),
  },
  {
    id: 'basmala-aloud',
    topic: 'Reciting the basmala aloud',
    albani: q('albani.basmala'),
    shafii: [q('fathqarib.basmala'), q('fathqarib.jahr')],
    shafiiComplete: false,
    missing:
      'Fath al-Qarib says the basmala is a complete verse of Al-Fatiha (p.76) and lists the prayers recited aloud (p.81), but does not say in so many words that the basmala itself is recited aloud.',
    childText: 'Al-Fatiha is taught with the basmala as its first verse. Nothing is said about reciting it aloud.',
    appliesTo: ['faatixa', 'qiyaam'],
    review: inReview(),
  },
  {
    id: 'hands-or-knees-first',
    topic: 'Going down to sujud: hands or knees first',
    albani: q('albani.hands-first'),
    shafii: [q('fathqarib.knees-first')],
    shafiiComplete: true,
    missing: null,
    childText: 'Knees first, then the hands, then the forehead and the nose (Fath al-Qarib p.77).',
    appliesTo: ['sujuud'],
    review: inReview(),
  },
  {
    id: 'finger',
    topic: 'The index finger in the tashahhud',
    albani: q('albani.finger'),
    shafii: [q('abishuja.hayat'), q('fathqarib.finger')],
    shafiiComplete: true,
    missing: null,
    childText: 'Point with the index finger, raised when saying "illallaah", without moving it (Fath al-Qarib p.82).',
    appliesTo: ['tashahhud'],
    review: inReview(),
  },
  {
    id: 'tashahhud-wording',
    topic: 'Which wording of the tashahhud',
    albani: q('albani.tashahhud-forms'),
    shafii: [q('tashahhud-hore')],
    shafiiComplete: true,
    missing: null,
    childText: 'Uses the fullest tashahhud given in Fath al-Qarib p.78. (Hisn al-Muslim no. 52 — the tashahhud of Ibn Mas\'ud — is kept as a note.)',
    appliesTo: ['tashahhud-hore', 'tashahhud-dambe'],
    review: inReview(),
  },
  {
    id: 'salawat-first-tashahhud',
    topic: 'Salawat on the Prophet ﷺ in the first tashahhud',
    albani: q('albani.salawat-first'),
    shafii: [q('safina.abaad')],
    shafiiComplete: true,
    missing: null,
    childText: 'Follows Safinat: in the first tashahhud the salawat is a sunnah (ab\'ad); in the final tashahhud it is a pillar.',
    appliesTo: ['salawaat', 'tashahhud'],
    review: inReview(),
  },
  {
    id: 'four-refuges',
    topic: 'Seeking refuge from four things before the salam: obligatory or not',
    albani: q('albani.four-refuges'),
    shafii: [],
    shafiiComplete: false,
    missing: "Not mentioned in Safinat an-Naja, Matn Abi Shuja' or Fath al-Qarib (it is not among the pillars they list).",
    childText: 'The du\'a is taught, without saying whether it is obligatory.',
    appliesTo: ['duco-salaanta-kahor'],
    review: inReview(),
  },
  {
    id: 'qunut',
    topic: 'Qunut',
    albani: q('albani.qunut'),
    shafii: [q('abishuja.sunan'), q('safina.abaad'), q('fathqarib.qunut')],
    shafiiComplete: true,
    missing: null,
    childText:
      'Qunut is a sunnah in Subh: standing after ruku\' in the second rak\'ah (Fath al-Qarib p.80). Its wording is a recitation, taken from the editor\'s footnote there.',
    appliesTo: ['qunuut', 'ictidaal', 'rakac-2'],
    review: inReview(),
  },
  {
    id: 'jalsat-istiraha',
    topic: 'The short sitting before standing up (jalsat al-istiraha)',
    albani: q('albani.istiraha'),
    shafii: [q('fathqarib.istiraha')],
    shafiiComplete: true,
    missing: null,
    childText: 'Fath al-Qarib (p.82) names it among the sittings done in iftirash. It is not yet a step in the lessons — add it as a position?',
    appliesTo: ['rakac-2', 'rakac-3', 'rakac-4'],
    review: inReview(),
  },
];

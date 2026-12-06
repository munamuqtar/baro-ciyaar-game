import type { Review } from './model';
import { SOURCE_QUOTES, type SourceQuote } from './sourceTexts';

// Points where Al-Albani (secondary reference) and the Shafi'i curriculum may differ.
// The CHILDREN'S text always follows the Shafi'i position. Al-Albani's view is kept
// here for the sheikh only. Where Safinat an-Naja / Matn Abi Shuja' do not state the
// Shafi'i position, `shafii` is empty (or `shafiiComplete` is false) — the sheikh must
// give it with a source. All Arabic comes from SOURCE_QUOTES (copied by script).

export type Difference = {
  id: string;
  topic: string;
  albani: SourceQuote;
  shafii: SourceQuote[]; // empty = not found in the Shafi'i sources
  shafiiComplete: boolean; // false = the quote does not settle the exact point
  missing: string | null; // what the Shafi'i sources do not say
  childText: string; // what the children's lesson does now
  appliesTo: string[]; // lesson / recitation ids
  review: Review;
};

const q = (id: string): SourceQuote => {
  const quote = SOURCE_QUOTES[id];
  if (!quote) throw new Error(`No quote "${id}" — run npm run deen:sources`);
  return quote;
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
    shafii: [q('abishuja.hayat')],
    shafiiComplete: false,
    missing: "Matn Abi Shuja' says the right hand is placed on the left, but not WHERE (on, below the chest…).",
    childText: 'The lesson says only: the right hand on the left hand. The place is left out until the sheikh gives it.',
    appliesTo: ['qiyaam'],
    review: inReview(),
  },
  {
    id: 'basmala-aloud',
    topic: 'Reciting the basmala aloud',
    albani: q('albani.basmala'),
    shafii: [q('abishuja.arkan'), q('abishuja.hayat')],
    shafiiComplete: false,
    missing: "Matn Abi Shuja' says the basmala is a verse of Al-Fatiha and that reciting aloud is done \"in its place\", but not explicitly whether the basmala is recited aloud.",
    childText: 'Al-Fatiha is taught with the basmala as its first verse. Nothing is said about reciting it aloud.',
    appliesTo: ['faatixa', 'qiyaam'],
    review: inReview(),
  },
  {
    id: 'hands-or-knees-first',
    topic: 'Going down to sujud: hands or knees first',
    albani: q('albani.hands-first'),
    shafii: [],
    shafiiComplete: false,
    missing: "Not mentioned in Safinat an-Naja or Matn Abi Shuja'.",
    childText: 'The lesson does not say which touches the ground first.',
    appliesTo: ['sujuud'],
    review: inReview(),
  },
  {
    id: 'finger',
    topic: 'The index finger in the tashahhud',
    albani: q('albani.finger'),
    shafii: [q('abishuja.hayat')],
    shafiiComplete: false,
    missing: "Matn Abi Shuja' says he points with the index finger; it does not say whether it is moved, or when it is raised.",
    childText: 'The lesson says: point with the index finger. Nothing about moving it.',
    appliesTo: ['tashahhud'],
    review: inReview(),
  },
  {
    id: 'tashahhud-wording',
    topic: 'Which wording of the tashahhud',
    albani: q('albani.tashahhud-forms'),
    shafii: [],
    shafiiComplete: false,
    missing: "Safinat an-Naja and Matn Abi Shuja' do not give the full wording of the tashahhud.",
    childText: 'The lesson uses the tashahhud of Hisn al-Muslim no. 52 (Ibn Mas\'ud) until the sheikh confirms the Shafi\'i wording.',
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
    topic: "Seeking refuge from four things before the salam: obligatory or not",
    albani: q('albani.four-refuges'),
    shafii: [],
    shafiiComplete: false,
    missing: "Not mentioned in Safinat an-Naja or Matn Abi Shuja' (it is not among the pillars they list).",
    childText: 'The du\'a is taught, without saying whether it is obligatory.',
    appliesTo: ['duco-salaanta-kahor'],
    review: inReview(),
  },
  {
    id: 'qunut',
    topic: 'Qunut',
    albani: q('albani.qunut'),
    shafii: [q('abishuja.sunan'), q('safina.abaad')],
    shafiiComplete: false,
    missing: "Matn Abi Shuja' says qunut is a sunnah in Subh (and in witr in the second half of Ramadan); it does not say where in the prayer it is said, nor its wording.",
    childText: 'Follows the Shafi\'i texts: qunut belongs in Subh. It is not yet in the step order, because its place and wording are still missing.',
    appliesTo: ['rakac-2', 'salaadaha'],
    review: inReview(),
  },
  {
    id: 'jalsat-istiraha',
    topic: 'The short sitting before standing up (jalsat al-istiraha)',
    albani: q('albani.istiraha'),
    shafii: [],
    shafiiComplete: false,
    missing: "Not mentioned in Safinat an-Naja or in the recommended acts listed in Matn Abi Shuja'.",
    childText: 'Not in the step order.',
    appliesTo: ['rakac-2', 'rakac-3', 'rakac-4'],
    review: inReview(),
  },
];

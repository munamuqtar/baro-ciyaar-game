// Diinteyda — the content model.
//
// ⚠️ RULES (see docs/DEEN_REVIEW.md):
// - No religious text is written by the developer or by AI. Every Arabic text,
//   transliteration, Somali explanation, step order and ruling comes from the
//   approved book and is checked by the scholar. Until then it stays `null`.
// - Only `published` items are shown to children. Other items are visible only in
//   development builds, clearly marked as drafts.
// - No drawings of prophets, companions or angels.
// - Audio only with written permission; Arabic recitations are recorded by a person.
//
// The shapes below mirror the future Django models (Phase C), so syncing (Phase D)
// can copy them field by field.
import type { IllustrationName } from '../types';

/** Still to be filled from the approved book. */
export type Empty = null;

export type Status = 'draft' | 'in_review' | 'approved' | 'published';
export const STATUS_ORDER: Status[] = ['draft', 'in_review', 'approved', 'published'];

export type ReviewEvent = { status: Status; by: string; at: string; note?: string }; // by = reviewer id or "developer"

export type Review = {
  status: Status;
  reviewerId: string | Empty; // id from reviewers.ts (the app stores the role, never the private name)
  reviewedAt: string | Empty; // YYYY-MM-DD
  notes: string[]; // remarks for the reviewer (sources, differences, doubts)
  history: ReviewEvent[];
};

// ---- Sources -----------------------------------------------------------------

export type Reference = {
  id: string;
  kind: 'book' | 'quran' | 'hadith' | Empty;
  title: string | Empty;
  author: string | Empty;
  edition: string | Empty; // edition / publisher / year
  volume: string | Empty;
  review: Review;
};

/** Where exactly an item comes from: a reference + chapter/page (or surah:ayah, hadith no.). */
export type Citation = {
  referenceId: string | Empty;
  chapter: string | Empty;
  page: string | Empty;
  note: string | Empty;
};

export type Curriculum = {
  id: string;
  name: string; // e.g. "Shafi'i — as taught in Somalia"
  madhhab: 'shafii' | 'hanafi' | 'maliki' | 'hanbali';
};

// ---- Content -----------------------------------------------------------------

export type DeenText = {
  id: string;
  needsArabic: boolean; // false for Somali-only instructions
  arabic: string | Empty; // copied exactly from the source, right-to-left
  harakat: 'full' | 'partial' | 'none' | Empty; // harakat as found in the source (must be "full" before approval)
  transliteration: string | Empty; // Latin letters
  somali: string | Empty; // Somali explanation / meaning for children
  citations: Citation[];
  review: Review;
};

export type AudioAsset = {
  id: string;
  kind: 'arabic' | 'somali';
  file: string | Empty; // audio key, e.g. "deen/arabic/rukuuc-dhikr" → assets/audio/deen/arabic/…mp3
  madeBy: 'person' | 'tts' | Empty; // Arabic MUST be recorded by a person
  speaker: string | Empty; // reciter / speaker (as allowed to be shown)
  source: string | Empty; // where the recording comes from
  licenceNote: string | Empty; // the licence / permission terms
  permissionOnFile: boolean; // written permission is kept (privately)
  review: Review;
};

/** What a drawing may show in Diinteyda. Never prophets, companions or angels. */
export type IllustrationSubject = 'child' | 'place' | 'nature' | 'object';

export type Illustration = {
  id: string;
  name: IllustrationName | Empty; // drawing in components/illustrations (made in Phase B)
  subject: IllustrationSubject;
  description: string; // what it must show (written by the developer, checked by the scholar)
  review: Review; // the scholar checks the posture / action is correct
};

export type Posture =
  | 'wudu'
  | 'standing'
  | 'takbir'
  | 'ruku'
  | 'itidal'
  | 'sujud'
  | 'sitting-between-sujud'
  | 'sitting-tashahhud'
  | 'salam';

export type Step = {
  id: string;
  order: number; // position inside the lesson (the order itself must be checked)
  posture: Posture | Empty;
  title: string | Empty; // short Somali title for children
  explanation: DeenText; // what the child does (Somali; Arabic only if the book has it)
  recitationIds: string[]; // what is said in this step (see recitations.ts)
  illustration: Illustration;
  audio: AudioAsset[]; // the Somali explanation (Arabic audio belongs to the recitation)
  review: Review;
};

/** Something said in salah or wudu (takbir, dhikr, du'a, surah…). */
export type Recitation = DeenText & {
  slot: string; // developer's label for the slot, e.g. "Ruku' dhikr"
  slotConfirmed: boolean; // the scholar confirms this slot belongs in the curriculum
  timesSaid: number | Empty; // e.g. how many times it is repeated (from the book)
  audio: AudioAsset[];
};

export type PrayerSlot = {
  id: 'subax' | 'duhur' | 'casar' | 'maqrib' | 'cishaa';
  name: DeenText; // Somali + Arabic name
  rakahs: number | Empty;
  citations: Citation[];
  review: Review;
};

export type AgeLevel = '3-5' | '6-9' | 'all';

export type LessonKind = 'wudu' | 'daily-prayers' | 'rakah-structure' | 'position' | 'recitations';

export type Lesson = {
  id: string;
  kind: LessonKind;
  title: string; // UI label (to be checked by the scholar)
  ageLevel: AgeLevel; // app decision, not a ruling
  curriculumId: string;
  summary: DeenText; // one or two sentences for children
  steps: Step[];
  prayers?: PrayerSlot[]; // kind "daily-prayers"
  rakahCount?: 2 | 3 | 4; // kind "rakah-structure"
  sequence?: string[]; // kind "rakah-structure": position lesson ids in order (from the book)
  recitationIds?: string[]; // kind "recitations"
  citations: Citation[];
  review: Review;
  version: number; // goes up whenever published content changes (for syncing later)
};

// ---- Builders (empty placeholders) --------------------------------------------

export const draft = (): Review => ({ status: 'draft', reviewerId: null, reviewedAt: null, notes: [], history: [] });

export const emptyText = (id: string, needsArabic = false): DeenText => ({
  id,
  needsArabic,
  arabic: null,
  harakat: null,
  transliteration: null,
  somali: null,
  citations: [],
  review: draft(),
});

export const emptyAudio = (id: string, kind: AudioAsset['kind']): AudioAsset => ({
  id,
  kind,
  file: null,
  madeBy: null,
  speaker: null,
  source: null,
  licenceNote: null,
  permissionOnFile: false,
  review: draft(),
});

export const emptyStep = (
  id: string,
  order: number,
  posture: Posture | null,
  recitationIds: string[],
  picture: string,
): Step => ({
  id,
  order,
  posture,
  title: null,
  explanation: emptyText(`${id}.explanation`),
  recitationIds,
  illustration: { id: `${id}.picture`, name: null, subject: 'child', description: picture, review: draft() },
  audio: [emptyAudio(`${id}.somali-audio`, 'somali')],
  review: draft(),
});

export const emptyRecitation = (id: string, slot: string): Recitation => ({
  ...emptyText(id, true),
  slot,
  slotConfirmed: false,
  timesSaid: null,
  audio: [emptyAudio(`${id}.arabic-audio`, 'arabic'), emptyAudio(`${id}.somali-audio`, 'somali')],
});

/** A daily du'a (eating, home, clothes, sleep, toilet…). */
export type DailyDua = DeenText & {
  slot: string; // developer label, e.g. "Before eating"
  title: string; // Somali title for children, e.g. "Ka hor cuntada"
  question: string; // Somali quiz question, e.g. "Maxaad dhahdaa marka aad wax cunayso?"
  extra: { label: string; textId: string }[]; // related texts (e.g. "if you forgot at the start")
  audio: AudioAsset[]; // Arabic (recorded by a person) + Somali meaning
};

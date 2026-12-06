import { DEFAULT_CURRICULUM } from './config';
import {
  draft,
  emptyStep,
  emptyText,
  type Citation,
  type Lesson,
  type PrayerSlot,
  type Posture,
  type Review,
  type Step,
} from './model';
import { SOURCE_QUOTES } from './sourceTexts';

// All Diinteyda lessons. Curriculum: Shafi'i (as taught in Somalia).
// Rulings and the order of steps come from Safinat an-Naja and Matn Abi Shuja';
// Al-Albani is a SECONDARY reference (details the Shafi'i texts do not describe,
// marked as such; where he differs, see differences.ts). Filled parts are
// "in_review": nothing here is shown to children. Somali texts are drafts.

const FILLED_ON = '2026-12-06';
const DRAFT_TRANSLATION = 'Somali: draft explanation for children, based on the cited pages — sheikh to check.';

const inReview = (notes: string[]): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes,
  history: [{ status: 'in_review', by: 'developer', at: FILLED_ON, note: 'Filled from the sources; not yet checked by the scholar.' }],
});

const c = (referenceId: string, page: string, chapter: string | null = null, note: string | null = null): Citation => ({
  referenceId,
  chapter,
  page,
  note,
});
const SAFINA_FILE = 'OpenITI digital text: page = file page';
const safina = (page: string, chapter: string) => c('safina', page, chapter, SAFINA_FILE);
const abishuja = (page: string, chapter: string | null = null) => c('abishuja', page, chapter);
const fath = (page: string, chapter: string | null = null) => c('fathqarib', page, chapter);
const albani = (page: string, chapter: string | null = null) => c('kitaab-1', page, chapter);
const hisn = (page: string, chapter: string, entry: number) => c('hisn', page, chapter, `no. ${entry}`);

const ARKAN = [safina('4', 'Fasl: the pillars of the prayer'), abishuja('9', 'Fasl: the pillars of the prayer')];
const HAYAT = abishuja('9', 'Fasl: pillars, sunnahs and recommended acts of the prayer');

const lesson = (
  id: string,
  kind: Lesson['kind'],
  title: string,
  ageLevel: Lesson['ageLevel'],
  extra: Partial<Lesson> = {},
): Lesson => ({
  id,
  kind,
  title,
  ageLevel,
  curriculumId: DEFAULT_CURRICULUM,
  summary: emptyText(`${id}.summary`),
  steps: [],
  citations: [],
  review: draft(),
  version: 1,
  ...extra,
});

type StepFill = { title: string; somali: string; citations: Citation[]; notes?: string[] };

function filledStep(id: string, order: number, posture: Posture, recitationIds: string[], picture: string, fill: StepFill): Step {
  const empty = emptyStep(id, order, posture, recitationIds, picture);
  return {
    ...empty,
    title: fill.title,
    explanation: { ...empty.explanation, somali: fill.somali, citations: fill.citations, review: inReview([DRAFT_TRANSLATION]) },
    review: inReview(fill.notes ?? []),
  };
}

// One lesson per position in salah, with one step.
function position(id: string, title: string, posture: Posture, recitationIds: string[], picture: string, fill: StepFill): Lesson {
  return lesson(id, 'position', title, 'all', {
    steps: [filledStep(`${id}.1`, 1, posture, recitationIds, picture, fill)],
    citations: fill.citations,
    review: inReview([]),
  });
}

// ---- Wudu (Safinat: the obligatory parts and their order; Abi Shuja': the sunnahs) ----
const WUDU_FARD = safina('1', 'Fasl: the obligatory parts of wudu');
const WUDU_NIYYA = safina('1', 'Fasl: the intention');
const WUDU_FARD_AS = abishuja('3–4', 'Fasl: the obligatory parts of wudu');
const WUDU_SUNAN = abishuja('4', 'Fasl: the sunnahs of wudu');

const wuduStep = (n: number, key: string, recitationIds: string[], picture: string, fill: StepFill) =>
  filledStep(`weyso.${key}`, n, 'wudu', recitationIds, picture, fill);

const WUDU_STEPS: Step[] = [
  wuduStep(1, 'bismillaah', ['wudu-bilow'], 'A child at a water tap, ready to start', {
    title: 'Ku bilow magaca Alle',
    somali: 'Ku bilow magaca Alle.',
    citations: [WUDU_SUNAN, hisn('19', 'ch. 8: dhikr before wudu', 12)],
    notes: ['A sunnah of wudu (Abi Shuja\' p.4).'],
  }),
  wuduStep(2, 'calaacalaha', [], 'A child washing both palms', {
    title: 'Calaacalaha dhaq',
    somali: 'Labada calaacal saddex jeer dhaq.',
    citations: [WUDU_SUNAN],
    notes: ['A sunnah of wudu (Abi Shuja\' p.4).'],
  }),
  wuduStep(3, 'afka', [], 'A child rinsing the mouth', {
    title: 'Afka luqluq',
    somali: 'Biyo afka ku qaado oo saddex jeer luqluq.',
    citations: [WUDU_SUNAN],
    notes: ['A sunnah of wudu (Abi Shuja\' p.4).'],
  }),
  wuduStep(4, 'sanka', [], 'A child putting water in the nose', {
    title: 'Sanka biyo gali',
    somali: 'Biyo sanka saddex jeer gali.',
    citations: [WUDU_SUNAN],
    notes: ['A sunnah of wudu (Abi Shuja\' p.4).'],
  }),
  wuduStep(5, 'wejiga', [], 'A child washing the face', {
    title: 'Wejiga dhaq',
    somali: 'Wejiga saddex jeer dhaq. Marka aad wejiga bilaabayso, qalbigaaga ku niyayso weysada.',
    citations: [WUDU_FARD, WUDU_NIYYA, WUDU_FARD_AS],
    notes: ['Obligatory (Safinat file p.1). The intention is in the heart, at the first washing of the face (Safinat file p.1, fasl on the intention).'],
  }),
  wuduStep(6, 'gacmaha', [], 'A child washing the right arm up to the elbow', {
    title: 'Gacmaha ilaa xusulka',
    somali: 'Gacmaha saddex jeer dhaq ilaa xusulada. Gacanta midig ka hor gacanta bidix.',
    citations: [WUDU_FARD, WUDU_FARD_AS, WUDU_SUNAN],
    notes: ['Obligatory (Safinat file p.1). Right before left is a sunnah (Abi Shuja\' p.4).'],
  }),
  wuduStep(7, 'madaxa', [], 'A child wiping the head with a wet hand', {
    title: 'Madaxa mari',
    somali: 'Gacan qoyan madaxa qayb ka mid ah ku mari.',
    citations: [WUDU_FARD, WUDU_FARD_AS],
    notes: ['Obligatory: wiping part of the head (Safinat file p.1). Abi Shuja\' p.4 lists doing each part three times as a sunnah — does that apply to the head for children\'s teaching?'],
  }),
  wuduStep(8, 'dhegaha', [], 'A child wiping the ears', {
    title: 'Dhegaha mari',
    somali: 'Dhegaha gudaha iyo dibadda ku mari biyo cusub.',
    citations: [WUDU_SUNAN],
    notes: ['A sunnah of wudu: inside and outside, with new water (Abi Shuja\' p.4).'],
  }),
  wuduStep(9, 'cagaha', [], 'A child washing the right foot up to the ankle', {
    title: 'Cagaha dhaq',
    somali: 'Cagaha saddex jeer dhaq ilaa canqowyada. Cagta midig ka hor cagta bidix.',
    citations: [WUDU_FARD, WUDU_FARD_AS, WUDU_SUNAN],
    notes: ['Obligatory (Safinat file p.1). Right before left is a sunnah (Abi Shuja\' p.4).'],
  }),
  wuduStep(10, 'ducada', ['wudu-dhammaad'], 'A child finished with wudu, smiling', {
    title: 'Ducada weysada kadib',
    somali: 'Markaad dhammayso, dheh ducada.',
    citations: [hisn('19', 'ch. 9: dhikr after wudu', 13)],
    notes: ['The du\'a is from Hisn al-Muslim no. 13. It is not in Safinat or Abi Shuja\'.'],
  }),
];

const WUDU_NOTES = [
  'The six obligatory parts and their order (tartib) come from Safinat (file p.1); the ten sunnahs from Abi Shuja\' (p.4).',
  'The texts do not say where each sunnah comes between the obligatory parts. The order here follows the order of the lists — please confirm.',
  'Not shown to children (yet): running the fingers through a thick beard and between the fingers and toes, and doing it without pause (muwalat) — all sunnahs in Abi Shuja\' p.4.',
  '"Saddex jeer" (three times) follows Abi Shuja\' p.4, where doing each part three times is a sunnah.',
];

// ---- The five prayers (names: Abi Shuja' p.8) --------------------------------------
function prayer(id: PrayerSlot['id'], somali: string, rakahs: number | null, extra: Citation[] = [], notes: string[] = []): PrayerSlot {
  const name = SOURCE_QUOTES[`abishuja.name.${id}`];
  return {
    id,
    name: {
      ...emptyText(`salaadaha.${id}.name`, true),
      arabic: name.arabic,
      harakat: 'none',
      somali,
      citations: [name.citation],
      review: inReview(['Arabic name copied from Matn Abi Shuja\' p.8 (no harakat).', 'Somali name: draft — sheikh to check.']),
    },
    rakahs,
    citations: extra,
    review: inReview(
      rakahs === null
        ? ['Number of rak\'ahs: not given in Safinat or Abi Shuja\' — needs a source.', ...notes]
        : notes,
    ),
  };
}

// ---- Structure of 2, 3, 4 rak'ahs -----------------------------------------------------
const RAKAH = ['qiyaam', 'rukuuc', 'ictidaal', 'sujuud', 'jalsa', 'sujuud'];
const STRUCTURE_CITATIONS = [...ARKAN, albani('156', 'the first tashahhud'), albani('177'), albani('183', 'the final tashahhud')];
const STRUCTURE_NOTES = [
  'The order of the pillars follows Safinat (file p.4) and Abi Shuja\' (p.9): ...the second sujud, the final sitting, the tashahhud, the salawat, the salam, in order (tartib).',
  'Where the first tashahhud comes (after the second rak\'ah) and standing up for the third: from Al-Albani (secondary: p.156, p.177) — the Shafi\'i texts used here only say the first tashahhud is a sunnah.',
  'Qunut (in Subh, after ruku\' of the second rak\'ah) and the short sitting before standing up (jalsat al-istiraha): see "Differences" nos. 8 and 9 — they are not yet separate steps in this order.',
];

// Short summaries for children (Somali drafts, from the step texts).
const SUMMARIES: Record<string, string> = {
  weyso: 'Weysadu waa nadaafad aynu samayno ka hor salaadda. Waxaynu dhaqnaa wejiga, gacmaha iyo cagaha, madaxana waan marnaa.',
  salaadaha: 'Maalin kasta waxaynu tukannaa shan salaadood: Subax, Duhur, Casar, Maqrib iyo Cishaa.',
  'rakac-2': 'Salaad laba rakcadood ah: laba jeer ayaynu istaagnaa, rukuucnaa oo sujuudnaa. Kadib tashahhud iyo salaan.',
  'rakac-3': 'Salaad saddex rakcadood ah: laba rakcadood kadib waan fadhiisannaa oo tashahhud akhrinnaa, kadib rakcad kale, kadib tashahhud iyo salaan.',
  'rakac-4': 'Salaad afar rakcadood ah: laba rakcadood kadib waan fadhiisannaa oo tashahhud akhrinnaa, kadib laba rakcadood oo kale, kadib tashahhud iyo salaan.',
  takbiir: 'Salaadda waxaynu ku bilownaa takbiirka: labada gacmood ayaynu kor u qaadnaa.',
  qiyaam: 'Marka aynu istaagno, waxaynu akhrinnaa Suuradda Al-Faatixa.',
  rukuuc: 'Rukuuca waxaynu u foorarsannaa, oo Alle ayaynu nazaahinnaa.',
  ictidaal: 'Rukuuca kadib, si toos ah ayaynu u istaagnaa.',
  sujuud: 'Sujuudda foolka iyo sanka ayaynu dhulka dhignaa, oo Alle ayaynu nazaahinnaa.',
  jalsa: 'Labada sujuud dhexdooda waan fadhiisannaa, oo Alle ayaynu dambi dhaaf weydiisannaa.',
  tashahhud: 'Tashahhudka waan fadhiisannaa, oo waxaynu akhrinnaa attaxiyyaatu iyo salawaadka Nabiga ﷺ.',
  salaanta: 'Salaadda waxaynu ku dhammaynaa salaan: dhanka midig iyo dhanka bidix.',
  akhrinta: 'Halkan waxaa ku qoran waxa aynu ku akhrinno salaadda iyo weysada.',
};

function withSummary(l: Lesson): Lesson {
  const somali = SUMMARIES[l.id];
  if (!somali) return l;
  return {
    ...l,
    summary: {
      ...l.summary,
      somali,
      citations: l.citations,
      review: inReview(['Somali: draft summary for children, made from the step texts — sheikh to check.']),
    },
  };
}

const ALL_LESSONS: Lesson[] = [
  lesson('weyso', 'wudu', 'Weysada', 'all', {
    steps: WUDU_STEPS,
    citations: [WUDU_FARD, WUDU_FARD_AS, WUDU_SUNAN],
    review: inReview(WUDU_NOTES),
  }),

  lesson('salaadaha', 'daily-prayers', 'Shanta salaadood', 'all', {
    prayers: [
      prayer('subax', 'Subax', 2, [albani('156', 'the first tashahhud')], [
        'Two rak\'ahs: from Al-Albani p.156 (secondary reference) — no Shafi\'i source found in Safinat or Abi Shuja\'.',
      ]),
      prayer('duhur', 'Duhur', null, [], []),
      prayer('casar', 'Casar', null),
      prayer('maqrib', 'Maqrib', null),
      prayer('cishaa', 'Cishaa', null),
    ],
    citations: [abishuja('8', 'Book of the prayer')],
    review: inReview([
      'The five obligatory prayers are listed in Matn Abi Shuja\' p.8 (with their times).',
      'Fath al-Qarib p.86: the obligatory prayers are 17 rak\'ahs a day in total — it does not give the number for each prayer.',
    ]),
  }),

  lesson('rakac-2', 'rakah-structure', 'Salaad laba rakcadood ah', '6-9', {
    rakahCount: 2,
    sequence: ['takbiir', ...RAKAH, ...RAKAH, 'tashahhud', 'salaanta'],
    citations: STRUCTURE_CITATIONS,
    review: inReview(STRUCTURE_NOTES),
  }),
  lesson('rakac-3', 'rakah-structure', 'Salaad saddex rakcadood ah', '6-9', {
    rakahCount: 3,
    sequence: ['takbiir', ...RAKAH, ...RAKAH, 'tashahhud', ...RAKAH, 'tashahhud', 'salaanta'],
    citations: STRUCTURE_CITATIONS,
    review: inReview(STRUCTURE_NOTES),
  }),
  lesson('rakac-4', 'rakah-structure', 'Salaad afar rakcadood ah', '6-9', {
    rakahCount: 4,
    sequence: ['takbiir', ...RAKAH, ...RAKAH, 'tashahhud', ...RAKAH, ...RAKAH, 'tashahhud', 'salaanta'],
    citations: STRUCTURE_CITATIONS,
    review: inReview(STRUCTURE_NOTES),
  }),

  // The positions — children's text follows the Shafi'i texts.
  position('takbiir', 'Takbiiratul-ixraam', 'takbir', ['takbiiratul-ixraam'], 'A child raising both hands for the opening takbir', {
    title: 'Takbiirka',
    somali: 'Labada gacmood kor u qaad ilaa garbaha, oo dheh takbiirka.',
    citations: [...ARKAN, HAYAT, fath('80', 'recommended acts')],
    notes: [
      'Takbiratul ihram is a pillar; raising the hands with it is a recommended act (Abi Shuja\' p.9), up to the shoulders (Fath al-Qarib p.80).',
      'Al-Albani (secondary, p.86) also mentions the ears — not used in the children\'s text.',
    ],
  }),
  position('qiyaam', 'Istaagga (Qiyaam)', 'standing', ['istiftaax', 'tacawwudh', 'faatixa', 'suurad-gaaban'], 'A child standing on a prayer mat', {
    title: 'Istaagga',
    somali: 'Si toos ah u istaag. Gacanta midig saar gacanta bidix, xabadka hoostiisa iyo xuddunta korkeeda.',
    citations: [...ARKAN, HAYAT, fath('81', 'recommended acts')],
    notes: ['Standing (if able) is a pillar; the right hand on the left is a recommended act (Abi Shuja\' p.9), below the chest and above the navel (Fath al-Qarib p.81). See "Differences" no. 1.'],
  }),
  position('rukuuc', 'Rukuuca', 'ruku', ['takbiir-intiqaal', 'rukuuc-dhikr'], "A child in ruku'", {
    title: 'Rukuuca',
    somali: 'Dheh takbiirka oo foorarso. Calaacalaha jilbaha saar, dhabarkana si siman u fidi. Xoogaa ku degso.',
    citations: [...ARKAN, HAYAT, fath('76–77', 'pillars: ruku\'')],
    notes: [
      'Ruku\' and being still in it (tuma\'nina) are pillars (Safinat file p.4, Abi Shuja\' p.9).',
      'The fullest ruku\' — back and neck level, holding the knees with the hands: Fath al-Qarib p.77.',
    ],
  }),
  position('ictidaal', 'Ictidaalka', 'itidal', ['ictidaal-kac', 'ictidaal-taagan', 'qunuut'], "A child standing straight after ruku'", {
    title: 'Ictidaalka',
    somali: 'Madaxa kor u qaad ilaa aad si toos ah u istaagto. Xoogaa ku degso.',
    citations: [...ARKAN, HAYAT],
    notes: [
      'Rising, standing straight and being still in it are pillars (Safinat file p.4, Abi Shuja\' p.9). Raising the hands when rising is a recommended act (Abi Shuja\' p.9).',
      'In Subh, in the second rak\'ah, the qunut is said here (Fath al-Qarib p.80) — see "Differences" no. 8.',
    ],
  }),
  position('sujuud', 'Sujuudda', 'sujud', ['takbiir-intiqaal', 'sujuud-dhikr'], 'A child in sujud', {
    title: 'Sujuudda',
    somali:
      'Dheh takbiirka oo sujuud: marka hore jilbaha dhulka dhig, kadib calaacalaha, kadib foolka iyo sanka. Faraha cagaha dhulka saar. Xoogaa ku degso.',
    citations: [...ARKAN, safina('5', 'Khatima: the parts of sujud'), fath('77', 'pillars: sujud')],
    notes: [
      'The seven parts of sujud: Safinat (file p.5). The fullest way — knees, then hands, then forehead and nose: Fath al-Qarib p.77. See "Differences" no. 3.',
    ],
  }),
  position('jalsa', 'Fadhiga labada sujuud', 'sitting-between-sujud', ['takbiir-intiqaal', 'jalsa-duco'], 'A child sitting between the two sujud', {
    title: 'Fadhiga labada sujuud',
    somali: 'Dheh takbiirka oo madaxa kor u qaad. Ku fadhiiso cagta bidix, cagta midigna taag. Xoogaa ku degso.',
    citations: [...ARKAN, HAYAT, fath('82', 'recommended acts: iftirash')],
    notes: [
      'Sitting between the sujud and being still in it are pillars; sitting on the left foot (iftirash) in all sittings except the last is a recommended act (Abi Shuja\' p.9).',
      'Iftirash — sitting on the left foot with the right foot upright: Fath al-Qarib p.82.',
    ],
  }),
  position(
    'tashahhud',
    'Tashahhudka',
    'sitting-tashahhud',
    ['tashahhud-hore', 'tashahhud-dambe', 'salawaat', 'duco-salaanta-kahor'],
    'A child sitting for the tashahhud',
    {
      title: 'Tashahhudka',
      somali:
        'Fadhiiso, gacmahana bowdyaha saar. Gacanta bidix fidi. Gacanta midig xidh, farta suulka ku xigta mooyee: kor u qaad marka aad leedahay "illallaah", hana dhaqaajin.',
      citations: [...ARKAN, HAYAT, safina('6', 'Fasl: the ab\'ad of the prayer'), fath('82', 'recommended acts: the index finger')],
      notes: [
        'Hands on the thighs, the left open, the right closed except the index finger which points: recommended acts (Abi Shuja\' p.9). Iftirash in the first sitting, tawarruk in the last (Abi Shuja\' p.9).',
        'The final sitting, the tashahhud and the salawat in it are pillars; the first tashahhud is a sunnah (Safinat file p.4 and p.6).',
        'The index finger is raised at "illallaah" and not moved (Fath al-Qarib p.82) — see "Differences" no. 4.',
      ],
    },
  ),
  position('salaanta', 'Salaanta', 'salam', ['salaan'], 'A child turning the head to the right, then to the left', {
    title: 'Salaanta',
    somali: 'Madaxa u jeedi dhanka midig oo salaan. Kadibna dhanka bidix u jeedi oo salaan.',
    citations: [...ARKAN, HAYAT, fath('79', 'pillars: the salam')],
    notes: [
      'The first salam is a pillar and the second is a recommended act (Abi Shuja\' p.9). The fullest: twice, to the right and to the left (Fath al-Qarib p.79).',
    ],
  }),

  lesson('akhrinta', 'recitations', 'Waxa la akhriyo', '6-9', {
    review: inReview(['Lists the recitations of section B in the order they are said.']),
    recitationIds: [
      'takbiiratul-ixraam',
      'istiftaax',
      'tacawwudh',
      'faatixa',
      'suurad-gaaban',
      'takbiir-intiqaal',
      'rukuuc-dhikr',
      'ictidaal-kac',
      'ictidaal-taagan',
      'sujuud-dhikr',
      'jalsa-duco',
      'tashahhud-hore',
      'tashahhud-dambe',
      'salawaat',
      'duco-salaanta-kahor',
      'qunuut',
      'salaan',
      'wudu-bilow',
      'wudu-dhammaad',
    ],
  }),
];

export const LESSONS: Lesson[] = ALL_LESSONS.map(withSummary);

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

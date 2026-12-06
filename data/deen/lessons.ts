import { DEFAULT_CURRICULUM } from './config';
import { draft, emptyStep, emptyText, type Citation, type Lesson, type PrayerSlot, type Posture, type Review, type Step } from './model';

// All Diinteyda lessons.
// Filled from Al-Albani, "Sifat Salat an-Nabi" (kitaab-1, Arabic page numbers) where
// the book says it; everything else stays EMPTY. Filled parts are "in_review":
// nothing here is shown to children. Somali explanations are draft translations.

const FILLED_ON = '2026-12-06';
const DRAFT_TRANSLATION = 'Somali: draft explanation for children, based on the cited pages — sheikh to check.';
const ALBANI_VS_SHAFII = "The Shafi'i curriculum may differ here — please write the Shafi'i position with its source.";

const inReview = (notes: string[]): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes,
  history: [{ status: 'in_review', by: 'developer', at: FILLED_ON, note: 'Filled from the sources; not yet checked by the scholar.' }],
});

const albani = (page: string, chapter: string | null = null): Citation => ({ referenceId: 'kitaab-1', chapter, page, note: null });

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

// One lesson per position in salah, with one step filled from the book.
function position(
  id: string,
  title: string,
  posture: Posture,
  recitationIds: string[],
  picture: string,
  fill: StepFill,
): Lesson {
  const empty = emptyStep(`${id}.1`, 1, posture, recitationIds, picture);
  const step: Step = {
    ...empty,
    title: fill.title,
    explanation: { ...empty.explanation, somali: fill.somali, citations: fill.citations, review: inReview([DRAFT_TRANSLATION]) },
    review: inReview(fill.notes ?? []),
  };
  return lesson(id, 'position', title, 'all', { steps: [step], citations: fill.citations, review: inReview([]) });
}

const prayer = (id: PrayerSlot['id']): PrayerSlot => ({
  id,
  name: emptyText(`salaadaha.${id}.name`, true),
  rakahs: null,
  citations: [],
  review: draft(),
});

// One rak'ah, as the book describes it (pp.86–155).
const RAKAH = ['qiyaam', 'rukuuc', 'ictidaal', 'sujuud', 'jalsa', 'sujuud'];
const STRUCTURE_NOTES = [
  'Order of positions as described in the book: one rak\'ah pp.86–155, the first tashahhud after the second rak\'ah (p.156), standing up for the third (p.177), the final tashahhud (p.183) and the salam (p.187).',
  "The book also describes a short sitting before standing up (jalsat al-istiraha, p.154). It is not in our list of positions — add it as a position?",
  `Qunut: the book says it was done in the five prayers only for a calamity (p.178). ${ALBANI_VS_SHAFII}`,
];
const structureCitations = [albani('86–155'), albani('156', 'التشهد الأول'), albani('177'), albani('183', 'التشهد الأخير'), albani('187', 'التسليم')];

export const LESSONS: Lesson[] = [
  // Wudu: not in Sifat Salat an-Nabi (it starts at the takbir) — needs another source.
  lesson('weyso', 'wudu', 'Weysada', 'all', {
    review: { ...draft(), notes: ['Not in Sifat Salat an-Nabi (it starts at the takbir). Needs another source.'] },
  }),

  // The 5 daily prayers. The book only says (p.156) that Subh has two rak'ahs.
  lesson('salaadaha', 'daily-prayers', 'Shanta salaadood', 'all', {
    prayers: [
      {
        ...prayer('subax'),
        rakahs: 2,
        citations: [albani('156', 'التشهد الأول')],
        review: inReview(['p.156: "if the prayer is two rak\'ahs, like Subh". Names and the other prayers are not listed in this book — need another source.']),
      },
      prayer('duhur'),
      prayer('casar'),
      prayer('maqrib'),
      prayer('cishaa'),
    ],
  }),

  // How a 2, 3 and 4 rak'ah prayer is built.
  lesson('rakac-2', 'rakah-structure', 'Salaad laba rakcadood ah', '6-9', {
    rakahCount: 2,
    sequence: ['takbiir', ...RAKAH, ...RAKAH, 'tashahhud', 'salaanta'],
    citations: structureCitations,
    review: inReview(STRUCTURE_NOTES),
  }),
  lesson('rakac-3', 'rakah-structure', 'Salaad saddex rakcadood ah', '6-9', {
    rakahCount: 3,
    sequence: ['takbiir', ...RAKAH, ...RAKAH, 'tashahhud', ...RAKAH, 'tashahhud', 'salaanta'],
    citations: structureCitations,
    review: inReview(STRUCTURE_NOTES),
  }),
  lesson('rakac-4', 'rakah-structure', 'Salaad afar rakcadood ah', '6-9', {
    rakahCount: 4,
    sequence: ['takbiir', ...RAKAH, ...RAKAH, 'tashahhud', ...RAKAH, ...RAKAH, 'tashahhud', 'salaanta'],
    citations: structureCitations,
    review: inReview([...STRUCTURE_NOTES, 'In the 3rd and 4th rak\'ahs the book mentions Al-Fatiha only, sometimes a few more verses in Zuhr (p.177).']),
  }),

  // The positions.
  position('takbiir', 'Takbiiratul-ixraam', 'takbir', ['takbiiratul-ixraam'], 'A child raising both hands for the opening takbir', {
    title: 'Takbiirka',
    somali: 'Labada gacmood kor u qaad, faraha oo toosan, ilaa garbaha ama ilaa dhegaha. Kadib dheh takbiirka.',
    citations: [albani('86')],
    notes: ['The book (p.86): the hands are raised with, after or before the takbir, to the shoulders or sometimes to the ears.'],
  }),
  position('qiyaam', 'Istaagga (Qiyaam)', 'standing', ['istiftaax', 'tacawwudh', 'faatixa', 'suurad-gaaban'], 'A child standing on a prayer mat', {
    title: 'Istaagga',
    somali: 'Gacanta midig saar gacanta bidix, xabadka dushiisa. Indhaha u jeedi meesha aad ku sujuudayso.',
    citations: [albani('87–88'), albani('89')],
    notes: [`Hands on the chest (p.88). ${ALBANI_VS_SHAFII}`],
  }),
  position('rukuuc', 'Rukuuca', 'ruku', ['takbiir-intiqaal', 'rukuuc-dhikr'], "A child in ruku'", {
    title: 'Rukuuca',
    somali: 'Dheh takbiirka oo foorarso. Calaacalaha jilbaha saar, faraha kala bixi, dhabarkana si siman u fidi.',
    citations: [albani('128'), albani('129', 'صفة الركوع')],
  }),
  position('ictidaal', 'Ictidaalka', 'itidal', ['ictidaal-kac', 'ictidaal-taagan'], "A child standing straight after ruku'", {
    title: 'Ictidaalka',
    somali: 'Madaxa iyo dhabarka kor u qaad ilaa aad si toos ah u istaagto.',
    citations: [albani('135', 'الاعتدال من الركوع وما يقول فيه'), albani('136')],
    notes: ['The book (p.136): the hands are raised when standing up from ruku\', as in the opening takbir.'],
  }),
  position('sujuud', 'Sujuudda', 'sujud', ['takbiir-intiqaal', 'sujuud-dhikr'], 'A child in sujud', {
    title: 'Sujuudda',
    somali:
      'Dheh takbiirka oo sujuud. Dhulka dhig wejiga iyo sanka, labada calaacal, labada jilib iyo faraha cagaha. Suxulada dhulka ha dhigin.',
    citations: [albani('139'), albani('142–143'), albani('144')],
    notes: [`Going down: the book says hands before knees (p.140). ${ALBANI_VS_SHAFII}`],
  }),
  position('jalsa', 'Fadhiga labada sujuud', 'sitting-between-sujud', ['takbiir-intiqaal', 'jalsa-duco'], 'A child sitting between the two sujud', {
    title: 'Fadhiga labada sujuud',
    somali: 'Dheh takbiirka oo madaxa kor u qaad. Ku fadhiiso cagta bidix, cagta midigna taag.',
    citations: [albani('151', 'الرفع من السجود')],
  }),
  position(
    'tashahhud',
    'Tashahhudka',
    'sitting-tashahhud',
    ['tashahhud-hore', 'tashahhud-dambe', 'salawaat', 'duco-salaanta-kahor'],
    'A child sitting for the tashahhud',
    {
      title: 'Tashahhudka',
      somali: 'Fadhiiso. Gacmaha bowdyaha saar. Gacanta midig, farta suulka ku xigta qiblada ugu fiiq.',
      citations: [albani('156–157'), albani('158', 'تحريك الإصبع في التشهد'), albani('183', 'التشهد الأخير')],
      notes: [
        `Moving the finger (p.158: "يحركها يدعو بها"). ${ALBANI_VS_SHAFII}`,
        'Final tashahhud: sitting with tawarruk (p.183).',
      ],
    },
  ),
  position('salaanta', 'Salaanta', 'salam', ['salaan'], 'A child turning the head to the right, then to the left', {
    title: 'Salaanta',
    somali: 'Madaxa u jeedi dhanka midig oo salaan, kadibna dhanka bidix.',
    citations: [albani('187', 'التسليم')],
  }),

  // All recitations and du'as of salah and wudu in one list.
  lesson('akhrinta', 'recitations', 'Waxa la akhriyo', '6-9', {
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
      'salaan',
      'wudu-bilow',
      'wudu-dhammaad',
    ],
  }),
];

export function findLesson(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

import { DEFAULT_CURRICULUM } from './config';
import { draft, emptyStep, emptyText, type Lesson, type PrayerSlot, type Posture } from './model';

// All Diinteyda lessons — STRUCTURE ONLY. Every text is empty until it is filled
// from the approved book and checked by the scholar. Steps that need a list from
// the book (wudu steps, the order of positions in a rak'ah) start empty too.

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

// One lesson per position in salah, each with one step to fill.
const position = (id: string, title: string, posture: Posture, recitationIds: string[], picture: string) =>
  lesson(id, 'position', title, 'all', { steps: [emptyStep(`${id}.1`, 1, posture, recitationIds, picture)] });

const prayer = (id: PrayerSlot['id']): PrayerSlot => ({
  id,
  name: emptyText(`salaadaha.${id}.name`, true),
  rakahs: null,
  citations: [],
  review: draft(),
});

export const LESSONS: Lesson[] = [
  // Wudu: the steps (how many, their order and wording) come from the book.
  lesson('weyso', 'wudu', 'Weysada', 'all'),

  // The 5 daily prayers: names and number of rak'ahs from the book.
  lesson('salaadaha', 'daily-prayers', 'Shanta salaadood', 'all', {
    prayers: [prayer('subax'), prayer('duhur'), prayer('casar'), prayer('maqrib'), prayer('cishaa')],
  }),

  // How a 2, 3 and 4 rak'ah prayer is built: the order of positions from the book.
  lesson('rakac-2', 'rakah-structure', 'Salaad laba rakcadood ah', '6-9', { rakahCount: 2, sequence: [] }),
  lesson('rakac-3', 'rakah-structure', 'Salaad saddex rakcadood ah', '6-9', { rakahCount: 3, sequence: [] }),
  lesson('rakac-4', 'rakah-structure', 'Salaad afar rakcadood ah', '6-9', { rakahCount: 4, sequence: [] }),

  // The positions. The linked recitations are proposals for the scholar to check.
  position('takbiir', 'Takbiiratul-ixraam', 'takbir', ['takbiiratul-ixraam'], 'A child raising both hands for the opening takbir'),
  position('qiyaam', 'Istaagga (Qiyaam)', 'standing', ['istiftaax', 'tacawwudh', 'faatixa', 'suurad-gaaban'], 'A child standing on a prayer mat'),
  position('rukuuc', 'Rukuuca', 'ruku', ['takbiir-intiqaal', 'rukuuc-dhikr'], 'A child in ruku\''),
  position('ictidaal', 'Ictidaalka', 'itidal', ['ictidaal-kac', 'ictidaal-taagan'], 'A child standing straight after ruku\''),
  position('sujuud', 'Sujuudda', 'sujud', ['takbiir-intiqaal', 'sujuud-dhikr'], 'A child in sujud'),
  position('jalsa', 'Fadhiga labada sujuud', 'sitting-between-sujud', ['takbiir-intiqaal', 'jalsa-duco'], 'A child sitting between the two sujud'),
  position('tashahhud', 'Tashahhudka', 'sitting-tashahhud', ['tashahhud-hore', 'tashahhud-dambe', 'salawaat', 'duco-salaanta-kahor'], 'A child sitting for the tashahhud'),
  position('salaanta', 'Salaanta', 'salam', ['salaan'], 'A child turning the head to the right, then to the left'),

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

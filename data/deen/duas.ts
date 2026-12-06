import { emptyAudio, emptyText, type DailyDua, type Review } from './model';
import { SOURCE_TEXTS } from './sourceTexts';

// Ducooyinka — daily du'as, copied EXACTLY from Hisn al-Muslim (vocalized) by
// scripts/deen-sources.mjs. Somali titles, meanings and quiz questions are DRAFTS
// for the sheikh to check. Status "in_review": nothing here is shown to children.
// Audio: deen/arabic/<id>.mp3 must be recorded by a PERSON (never text-to-speech).

const inReview = (notes: string[]): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes,
  history: [{ status: 'in_review', by: 'developer', at: '2026-12-06', note: 'Filled from Hisn al-Muslim; not yet checked by the scholar.' }],
});

type Fill = { slot: string; title: string; question: string; somali: string; transliteration: string; notes?: string[]; extra?: DailyDua['extra'] };

function dua(id: string, fill: Fill): DailyDua {
  const src = SOURCE_TEXTS[id];
  if (!src) throw new Error(`No source text for "${id}" — run npm run deen:sources`);
  return {
    ...emptyText(id, true),
    arabic: src.arabic,
    harakat: src.harakat,
    transliteration: fill.transliteration,
    somali: fill.somali,
    citations: [src.citation],
    slot: fill.slot,
    title: fill.title,
    question: fill.question,
    extra: fill.extra ?? [],
    audio: [emptyAudio(`${id}.arabic-audio`, 'arabic'), emptyAudio(`${id}.somali-audio`, 'somali')],
    review: inReview([
      ...src.edits.map((e) => `Copying: ${e}`),
      'Transliteration made from the vocalized Arabic (Somali-style spelling) — please check.',
      'Somali title, meaning and quiz question: drafts for children — sheikh to check.',
      ...(fill.notes ?? []),
    ]),
  };
}

export const DUAS: DailyDua[] = [
  dua('dua.cunto-kahor', {
    slot: 'Before eating',
    title: 'Ka hor cuntada',
    question: 'Maxaad dhahdaa marka aad wax cunayso?',
    transliteration: 'Bismillaah.',
    somali: 'Magaca Alle ayaan ku bilaabayaa.',
    extra: [{ label: 'If you forgot at the start', textId: 'dua.cunto-kahor-hilmaan' }],
  }),
  dua('dua.cunto-kadib', {
    slot: 'After eating',
    title: 'Cuntada kadib',
    question: 'Maxaad dhahdaa marka aad cuntada dhammayso?',
    transliteration: 'Alxamdu lillaahil-ladhii adcamanii haadhaa, wa razaqaniihi, min ghayri xawlin minnii wa laa quwwah.',
    somali: 'Mahad waxaa leh Alle, ee i quudiyay cuntadan, oo iga arzaaqay, iyada oo aan xoog iyo awood toona aan anigu lahayn.',
  }),
  dua('dua.guri-bixid', {
    slot: 'Leaving home',
    title: 'Markaad guriga ka baxayso',
    question: 'Maxaad dhahdaa marka aad guriga ka baxayso?',
    transliteration: 'Bismillaah, tawakkaltu calallaah, wa laa xawla wa laa quwwata illaa billaah.',
    somali: 'Magaca Alle ayaan ku baxayaa. Alle ayaan isku halleeyay. Xoog iyo awood midna ma jirto, Alle mooyee.',
  }),
  dua('dua.guri-gelid', {
    slot: 'Entering home',
    title: 'Markaad guriga gelayso',
    question: 'Maxaad dhahdaa marka aad guriga gelayso?',
    transliteration: 'Bismillaahi walajnaa, wa bismillaahi kharajnaa, wa calallaahi rabbinaa tawakkalnaa.',
    somali: 'Magaca Alle ayaan ku galnay, magaca Alle ayaan ku baxnay, Alle oo ah Rabbigeen ayaanu isku hallaynay. Kadib salaan dadka guriga.',
    notes: ['The Somali meaning adds the instruction from the book ("then greet your family"), which is done, not recited.'],
  }),
  dua('dua.dhar', {
    slot: 'Wearing clothes',
    title: 'Markaad dhar xiranayso',
    question: 'Maxaad dhahdaa marka aad dhar xiranayso?',
    transliteration: 'Alxamdu lillaahil-ladhii kasaanii haadhaa (ath-thawba) wa razaqaniihi min ghayri xawlin minnii wa laa quwwah.',
    somali: 'Mahad waxaa leh Alle, ee i huwiyay dharkan, oo iga arzaaqay, iyada oo aan xoog iyo awood toona aan anigu lahayn.',
    notes: ['The word in brackets in the book ("the garment") — keep it in the children\'s text?'],
  }),
  dua('dua.hurdo', {
    slot: 'Before sleep',
    title: 'Ka hor hurdada',
    question: 'Maxaad dhahdaa marka aad seexanayso?',
    transliteration: 'Bismika Allaahumma amuutu wa axyaa.',
    somali: 'Alloow, magacaaga ayaan ku seexanayaa, kuna toosayaa.',
    notes: [
      'The Somali is softened for young children: the words literally mean "I die and I live" (sleep is like a small death). Is this wording acceptable?',
      'Hisn al-Muslim has 13 dhikrs for sleep (nos. 99–111). This is no. 105.',
    ],
  }),
  dua('dua.toosid', {
    slot: 'Waking up',
    title: 'Markaad toosto',
    question: 'Maxaad dhahdaa marka aad hurdada ka toosto?',
    transliteration: 'Alxamdu lillaahil-ladhii axyaanaa bacda maa amaatanaa, wa ilayhin-nushuur.',
    somali: 'Mahad waxaa leh Alle, ee na soo nooleeyay kadib markuu na seexiyay, xaggiisaana loo noqon doonaa.',
  }),
  dua('dua.musqul-gelid', {
    slot: 'Entering the toilet',
    title: 'Markaad musqusha gelayso',
    question: 'Maxaad dhahdaa marka aad musqusha gelayso?',
    transliteration: '[Bismillaah] Allaahumma innii acuudhu bika minal-khubthi wal-khabaa\'ith.',
    somali: 'Magaca Alle ayaan ku galayaa. Alloow, waxaan kaa magan galayaa shayaadiinta lab iyo dhaddigba.',
    notes: ['"Bismillaah" is in square brackets in the book (from another narration). Keep it for children?'],
  }),
  dua('dua.musqul-bixid', {
    slot: 'Leaving the toilet',
    title: 'Markaad musqusha ka baxayso',
    question: 'Maxaad dhahdaa marka aad musqusha ka baxayso?',
    transliteration: 'Ghufraanaka.',
    somali: 'Alloow, dambi dhaaf ayaan ku weydiisanayaa.',
  }),
];

/** Texts only used as "extra" (e.g. if you forgot to say Bismillaah at the start). */
export const DUA_EXTRA_TEXTS = {
  'dua.cunto-kahor-hilmaan': {
    ...SOURCE_TEXTS['dua.cunto-kahor-hilmaan'],
    transliteration: 'Bismillaahi fii awwalihi wa aakhirihi.',
    somali: 'Magaca Alle, bilowgeeda iyo dhammaadkeeda.',
  },
};

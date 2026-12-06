import { emptyRecitation, type Citation, type Recitation, type Review } from './model';
import { SOURCE_TEXTS } from './sourceTexts';

// Everything that is SAID in wudu and salah.
// The slot list is only a PROPOSAL: the scholar confirms each slot (slotConfirmed)
// or tells us to remove it.
//
// Arabic: copied EXACTLY by scripts/deen-sources.mjs (data/deen/sourceTexts.ts).
// Somali: draft translations for children — the sheikh must check them.
// Transliteration: only where the source has full harakat (the Qur'an).
// Status "in_review": nothing here is shown to children.

const FILLED_ON = '2026-12-06';
const DRAFT_TRANSLATION = 'Somali: draft translation for children — sheikh to check.';
const ALBANI_VS_SHAFII = "The Shafi'i curriculum may differ here — please write the Shafi'i position with its source.";

const inReview = (notes: string[]): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes,
  history: [{ status: 'in_review', by: 'developer', at: FILLED_ON, note: 'Filled from the sources; not yet checked by the scholar.' }],
});

const albani = (page: string, chapter: string | null = null): Citation => ({ referenceId: 'kitaab-1', chapter, page, note: null });

type Fill = {
  somali: string;
  transliteration?: string;
  timesSaid?: number;
  notes?: string[];
  moreCitations?: Citation[];
};

function fromSource(id: string, slot: string, fill: Fill): Recitation {
  const src = SOURCE_TEXTS[id];
  if (!src) throw new Error(`No source text for "${id}" — run npm run deen:sources`);
  return {
    ...emptyRecitation(id, slot),
    arabic: src.arabic,
    harakat: src.harakat,
    transliteration: fill.transliteration ?? null,
    somali: fill.somali,
    timesSaid: fill.timesSaid ?? null,
    citations: [src.citation, ...(fill.moreCitations ?? [])],
    review: inReview([
      ...src.edits.map((e) => `Copying: ${e}`),
      ...(src.harakat === 'full' ? [] : ['Harakat: none in the source — please add them.']),
      DRAFT_TRANSLATION,
      ...(fill.notes ?? []),
    ]),
  };
}

const notInBook = (r: Recitation): Recitation => ({
  ...r,
  review: { ...r.review, notes: ['Not in Sifat Salat an-Nabi (it starts at the takbir). Needs another source.'] },
});

export const RECITATIONS: Recitation[] = [
  notInBook(emptyRecitation('wudu-bilow', 'Wudu — what is said at the start')),
  notInBook(emptyRecitation('wudu-dhammaad', "Wudu — du'a after wudu")),

  fromSource('takbiiratul-ixraam', 'Opening takbir (takbiratul ihram)', {
    somali: 'Alle ayaa ka weyn wax walba.',
  }),
  fromSource('istiftaax', "Opening du'a (istiftah)", {
    somali: 'Alloow, waad nazaahantahay, mahadna adigaa leh. Magacaagu waa barakaysan yahay, weynaantaaduna way sarraysaa. Ilaah aan adiga ahayn ma jiro.',
    notes: ["The book lists 12 opening du'as (pp.91–94); this is no. 5. Which one(s) should children learn?"],
  }),
  fromSource('tacawwudh', "Seeking refuge (ta'awwudh) before Al-Fatiha", {
    somali: 'Waxaan Alle ka magan galayaa shaydaanka la eryay iyo xumaantiisa.',
    notes: [
      'The Somali is simplified (the three words after "ar-rajim" are not translated one by one).',
      `The book says (p.95) the basmala is then recited but not aloud. ${ALBANI_VS_SHAFII}`,
    ],
  }),
  fromSource('faatixa', 'Surah Al-Fatiha', {
    transliteration:
      'Bismillaahir-raxmaanir-raxiim. Alxamdu lillaahi rabbil-caalamiin. Ar-raxmaanir-raxiim. Maaliki yawmid-diin. Iyyaaka nacbudu wa iyyaaka nastaciin. Ihdinas-siraadal-mustaqiim. Siraadal-ladhiina ancamta calayhim ghayril-maghduubi calayhim wa lad-daalliin.',
    somali:
      'Magaca Alle ee Naxariista badan iyo Naxariista joogtada ah. Mahad waxaa leh Alle, Rabbiga caalamka. Naxariista badan iyo Naxariista joogtada ah. Boqorka Maalinta Abaal-marinta. Adiga kaliya ayaan caabudnaa, adiga kaliya ayaan kaalmo weydiisannaa. Na hanuuni jidka toosan. Jidka kuwaad nicmaysay, ee aan ahayn kuwa laga cadhooday iyo kuwa lumay.',
    notes: ['Transliteration made from the vocalized Qur\'an text (Somali-style spelling) — please check.'],
  }),
  fromSource('suurad-gaaban', 'A short surah after Al-Fatiha', {
    transliteration: 'Qul huwallaahu axad. Allaahus-samad. Lam yalid wa lam yuulad. Wa lam yakun lahu kufuwan axad.',
    somali: 'Dheh: Isagu waa Alle, Kali ah. Alle waa kan wax walba u baahan yihiin. Ma dhalin, lamana dhalin. Wax la mid ahna ma jiro.',
    notes: [
      'Example only (Al-Ikhlas). Which short surahs should children learn?',
      'Transliteration made from the vocalized Qur\'an text (Somali-style spelling) — please check.',
    ],
  }),
  fromSource('takbiir-intiqaal', 'Takbir when moving between positions', {
    somali: 'Alle ayaa ka weyn wax walba.',
    moreCitations: [albani('128'), albani('139'), albani('177')],
    notes: ['The book mentions this takbir before ruku\' (p.128), going into sujud (p.139), rising from sujud (p.151) and standing up for the next rak\'ah (p.177).'],
  }),
  fromSource('rukuuc-dhikr', "Dhikr in ruku'", {
    somali: 'Waxaan nazaahinayaa Rabbigayga weyn.',
    timesSaid: 3,
    notes: ['Three times (p.132: "ثلاث مرات"). The book lists other forms on pp.132–133.'],
  }),
  fromSource('ictidaal-kac', "Words when rising from ruku'", {
    somali: 'Alle wuu maqlaa qofka mahadiya.',
  }),
  fromSource('ictidaal-taagan', "Words when standing after ruku'", {
    somali: 'Rabbigayow, mahad adigaa iska leh.',
    notes: ['Form no. 1 of four (p.136). Which form should children learn?'],
  }),
  fromSource('sujuud-dhikr', 'Dhikr in sujud', {
    somali: 'Waxaan nazaahinayaa Rabbigayga sarreeya.',
    timesSaid: 3,
    notes: ['Three times (p.145: "ثلاث مرات"). The book lists other forms on pp.145–146.'],
  }),
  fromSource('jalsa-duco', "Du'a when sitting between the two sujud", {
    somali: 'Rabbigayow, ii dambi dhaaf, ii dambi dhaaf.',
    notes: [
      'Form no. 2 (Ibn Majah, p.153). Form no. 1 on p.153 is longer. The book adds that he said them in the night prayer — which form should children learn?',
    ],
  }),
  fromSource('tashahhud-hore', 'First tashahhud', {
    somali:
      'Salaanta, salaadaha iyo wanaagga oo dhan waxaa leh Alle. Nabadgelyo korkaaga ha ahaato Nabiyow, iyo naxariista Alle iyo barakadiisa. Nabadgelyo korkeenna ha ahaato iyo addoomaha Alle ee wanaagsan. Waxaan qirayaa inaan ilaah xaq ah jirin Alle mooyee, waxaanan qirayaa in Muxammad yahay addoonkiisa iyo Rasuulkiisa.',
    notes: [
      'Tashahhud of Ibn Mas\'ud (al-Bukhari & Muslim): form no. 1 of six in the book (pp.161–163). The tashahhud of Ibn Abbas is no. 2 (p.162).',
      `Which form does the curriculum teach? ${ALBANI_VS_SHAFII}`,
      'The book adds (p.161) that after the Prophet ﷺ died the Companions said "as-salaamu calan-nabiyy" — please advise.',
    ],
  }),
  fromSource('tashahhud-dambe', 'Final tashahhud', {
    somali:
      'Salaanta, salaadaha iyo wanaagga oo dhan waxaa leh Alle. Nabadgelyo korkaaga ha ahaato Nabiyow, iyo naxariista Alle iyo barakadiisa. Nabadgelyo korkeenna ha ahaato iyo addoomaha Alle ee wanaagsan. Waxaan qirayaa inaan ilaah xaq ah jirin Alle mooyee, waxaanan qirayaa in Muxammad yahay addoonkiisa iyo Rasuulkiisa.',
    moreCitations: [albani('161', 'صيغ التشهد')],
    notes: ['The sitting is different: the book describes tawarruk in the final tashahhud (p.183).'],
  }),
  fromSource('salawaat', 'Salawat on the Prophet ﷺ', {
    somali:
      'Alloow, ku salli Muxammad iyo ehelka Muxammad, sidaad ugu sallisay Ibraahim iyo ehelka Ibraahim; adigu waa kan la mahadiyo ee sharafta leh. Alloow, barakee Muxammad iyo ehelka Muxammad, sidaad u barakaysay Ibraahim iyo ehelka Ibraahim; adigu waa kan la mahadiyo ee sharafta leh.',
    notes: [
      'Form no. 2 of five (al-Bukhari & Muslim, pp.165–166). Words in [ ] come from other narrations — keep or remove?',
      `The book says (p.164) that he ﷺ sent salawat on himself in the first tashahhud too. ${ALBANI_VS_SHAFII}`,
    ],
  }),
  fromSource('duco-salaanta-kahor', "Du'a before the salam", {
    somali:
      'Alloow, waxaan kaa magan galayaa cadaabta Jahannamo, cadaabta qabriga, imtixaanka nolosha iyo dhimashada, iyo sharka imtixaanka Masiixa Dajjaalka.',
    notes: [
      `The book's heading (p.182) calls this seeking refuge from four things obligatory. ${ALBANI_VS_SHAFII}`,
      'It mentions Jahannam, the grave and the Dajjal — how should this be explained gently to young children?',
      "The book lists ten more du'as before the salam (pp.183–186).",
    ],
  }),
  fromSource('salaan', 'The salam (ending the prayer)', {
    somali: 'Nabadgelyo iyo naxariista Alle korkiinna ha ahaato.',
    timesSaid: 2,
    notes: [
      'Said to the right, then to the left (p.187). The book adds that "wa barakaatuh" was sometimes added to the first, and that sometimes one salam was said (pp.187–188).',
    ],
  }),
];

export function findRecitation(id: string): Recitation | undefined {
  return RECITATIONS.find((r) => r.id === id);
}

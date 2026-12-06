import { emptyRecitation, type Citation, type Recitation, type Review } from './model';
import { SOURCE_TEXTS } from './sourceTexts';

// Everything that is SAID in wudu and salah.
// The slot list is only a PROPOSAL: the scholar confirms each slot (slotConfirmed).
//
// Arabic: copied EXACTLY by scripts/deen-sources.mjs (data/deen/sourceTexts.ts):
// Hisn al-Muslim (vocalized) first; Al-Albani only where no vocalized text was found,
// and as a second reference when his words are the same.
// Somali: draft translations for children — the sheikh must check them.
// Transliteration: only where the source has full harakat (the Qur'an).
// Status "in_review": nothing here is shown to children.

const FILLED_ON = '2026-12-06';
const DRAFT_TRANSLATION = 'Somali: draft translation for children — sheikh to check.';

const inReview = (notes: string[]): Review => ({
  status: 'in_review',
  reviewerId: null,
  reviewedAt: null,
  notes,
  history: [{ status: 'in_review', by: 'developer', at: FILLED_ON, note: 'Filled from the sources; not yet checked by the scholar.' }],
});

const albani = (page: string, chapter: string | null = null): Citation => ({ referenceId: 'kitaab-1', chapter, page, note: null });
const describe = (c: Citation) => `${c.referenceId}${c.page ? ` p.${c.page}` : ''}${c.note ? ` ${c.note}` : ''}`;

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
    citations: [src.citation, ...src.alsoIn, ...(fill.moreCitations ?? [])],
    review: inReview([
      ...src.edits.map((e) => `Copying: ${e}`),
      ...(src.harakat === 'full' ? [] : ['Harakat: no vocalized source found for this text — please add the harakat.']),
      ...src.alsoIn.map((c) => `Same words in ${describe(c)} (harakat and punctuation ignored).`),
      ...src.otherWording.map((o) => `Different wording in ${describe(o.citation)}: «${o.arabic}» — the children's text follows Hisn al-Muslim.`),
      ...(fill.transliteration ? ['Transliteration made from the vocalized Arabic above (Somali-style spelling) — please check.'] : []),
      DRAFT_TRANSLATION,
      ...(fill.notes ?? []),
    ]),
  };
}

export const RECITATIONS: Recitation[] = [
  fromSource('wudu-bilow', 'Wudu — what is said at the start', {
    transliteration: 'Bismillaah.',
    somali: 'Magaca Alle ayaan ku bilaabayaa.',
    notes: ["Saying it is a sunnah of wudu in Matn Abi Shuja' (p.4)."],
  }),
  fromSource('wudu-dhammaad', "Wudu — du'a after wudu", {
    transliteration: 'Ash-hadu an laa ilaaha illallaahu waxdahu laa shariika lahu, wa ash-hadu anna Muxammadan cabduhu wa rasuuluhu.',
    somali:
      'Waxaan qirayaa inaan ilaah xaq ah jirin Alle mooyee, isaga oo keligiis ah oo aan shariig lahayn. Waxaanan qirayaa in Muxammad yahay addoonkiisa iyo Rasuulkiisa.',
  }),
  fromSource('takbiiratul-ixraam', 'Opening takbir (takbiratul ihram)', {
    somali: 'Alle ayaa ka weyn wax walba.',
    notes: [
      "Safinat (file p.4) and Abi Shuja' (p.9) list takbiratul ihram among the pillars of the prayer.",
      'Left without harakat for the sheikh to vocalize by hand.',
    ],
  }),
  fromSource('istiftaax', "Opening du'a (istiftah)", {
    transliteration: 'Subxaanaka Allaahumma wa bixamdika, wa tabaarakasmuka, wa tacaalaa jadduka, wa laa ilaaha ghayruka.',
    somali:
      'Alloow, waad nazaahantahay, mahadna adigaa leh. Magacaagu waa barakaysan yahay, weynaantaaduna way sarraysaa. Ilaah aan adiga ahayn ma jiro.',
    notes: [
      'Hisn al-Muslim gives several opening du\'as (nos. 27–32, pp.27–31); this is no. 28. Which one(s) should children learn?',
      'Matn Abi Shuja\' (p.9) lists at-tawajjuh among the recommended acts — which opening du\'a does the curriculum teach? (Compare Hisn no. 29, p.28.)',
    ],
  }),
  fromSource('tacawwudh', "Seeking refuge (ta'awwudh) before Al-Fatiha", {
    somali: 'Waxaan Alle ka magan galayaa shaydaanka la eryay iyo xumaantiisa.',
    notes: [
      'The Somali is simplified (the three words after "ar-rajim" are not translated one by one).',
      'Matn Abi Shuja\' (p.9) lists the isti\'adha among the recommended acts, without its wording.',
      'Hisn al-Muslim has a different ta\'awwudh inside opening du\'a no. 31 (p.30) — not used here.',
      'Fath al-Qarib (p.81, Shafi\'i) gives a SHORTER preferred ta\'awwudh, vocalized — see section H. Should children learn that one instead?',
    ],
  }),
  fromSource('faatixa', 'Surah Al-Fatiha', {
    transliteration:
      'Bismillaahir-raxmaanir-raxiim. Alxamdu lillaahi rabbil-caalamiin. Ar-raxmaanir-raxiim. Maaliki yawmid-diin. Iyyaaka nacbudu wa iyyaaka nastaciin. Ihdinas-siraadal-mustaqiim. Siraadal-ladhiina ancamta calayhim ghayril-maghduubi calayhim wa lad-daalliin.',
    somali:
      'Magaca Alle ee Naxariista badan iyo Naxariista joogtada ah. Mahad waxaa leh Alle, Rabbiga caalamka. Naxariista badan iyo Naxariista joogtada ah. Boqorka Maalinta Abaal-marinta. Adiga kaliya ayaan caabudnaa, adiga kaliya ayaan kaalmo weydiisannaa. Na hanuuni jidka toosan. Jidka kuwaad nicmaysay, ee aan ahayn kuwa laga cadhooday iyo kuwa lumay.',
    notes: [
      'Matn Abi Shuja\' (p.9): reciting Al-Fatiha is a pillar, and the basmala is a verse of it.',
    ],
  }),
  fromSource('suurad-gaaban', 'A short surah after Al-Fatiha', {
    transliteration: 'Qul huwallaahu axad. Allaahus-samad. Lam yalid wa lam yuulad. Wa lam yakun lahu kufuwan axad.',
    somali: 'Dheh: Isagu waa Alle, Kali ah. Alle waa kan wax walba u baahan yihiin. Ma dhalin, lamana dhalin. Wax la mid ahna ma jiro.',
    notes: [
      'Example only (Al-Ikhlas). Which short surahs should children learn?',
      'Matn Abi Shuja\' (p.9): reciting a surah after Al-Fatiha is a recommended act.',
    ],
  }),
  fromSource('takbiir-intiqaal', 'Takbir when moving between positions', {
    somali: 'Alle ayaa ka weyn wax walba.',
    moreCitations: [albani('128'), albani('139'), albani('177')],
    notes: [
      'Matn Abi Shuja\' (p.9) lists the takbirs when going down and rising among the recommended acts.',
      'Al-Albani mentions it before ruku\' (p.128), going into sujud (p.139), rising from sujud (p.151) and standing for the next rak\'ah (p.177).',
      'Left without harakat for the sheikh to vocalize by hand.',
    ],
  }),
  fromSource('rukuuc-dhikr', "Dhikr in ruku'", {
    transliteration: 'Subxaana rabbiyal-cadiim.',
    somali: 'Waxaan nazaahinayaa Rabbigayga weyn.',
    timesSaid: 3,
    notes: ['Three times: Hisn al-Muslim no. 33 and Al-Albani p.132.'],
  }),
  fromSource('ictidaal-kac', "Words when rising from ruku'", {
    transliteration: 'Samica Allaahu liman xamidah.',
    somali: 'Alle wuu maqlaa qofka mahadiya.',
    notes: ['Matn Abi Shuja\' (p.9) lists these words, followed by the words of standing, among the recommended acts.'],
  }),
  fromSource('ictidaal-taagan', "Words when standing after ruku'", {
    transliteration: 'Rabbanaa wa lakal-xamd, xamdan kathiiran dayyiban mubaarakan fiih.',
    somali: 'Rabbigayow, mahad adigaa iska leh: mahad badan, wanaagsan oo barakaysan.',
    notes: [
      'Hisn al-Muslim no. 39 is the longer form. A shorter form is in Al-Albani p.136 no. 1 and in Abi Shuja\' p.9. Which form should children learn?',
    ],
  }),
  fromSource('sujuud-dhikr', 'Dhikr in sujud', {
    transliteration: 'Subxaana rabbiyal-aclaa.',
    somali: 'Waxaan nazaahinayaa Rabbigayga sarreeya.',
    timesSaid: 3,
    notes: ['Three times: Hisn al-Muslim no. 41 and Al-Albani p.145.'],
  }),
  fromSource('jalsa-duco', "Du'a when sitting between the two sujud", {
    transliteration: 'Rabbighfir lii, rabbighfir lii.',
    somali: 'Rabbigayow, ii dambi dhaaf. Rabbigayow, ii dambi dhaaf.',
    notes: ['Hisn al-Muslim no. 49 (p.37) is a longer form. Which form should children learn?'],
  }),
  fromSource('tashahhud-hore', 'First tashahhud', {
    transliteration: 'Attaxiyyaatu lillaah, was-salawaatu, wad-dayyibaat. Assalaamu calayka ayyuhan-nabiyyu wa raxmatullaahi wa barakaatuh. Assalaamu calaynaa wa calaa cibaadillaahis-saalixiin. Ash-hadu an laa ilaaha illallaah, wa ash-hadu anna Muxammadan cabduhu wa rasuuluh.',
    somali:
      'Salaanta, salaadaha iyo wanaagga oo dhan waxaa leh Alle. Nabadgelyo korkaaga ha ahaato Nabiyow, iyo naxariista Alle iyo barakadiisa. Nabadgelyo korkeenna ha ahaato iyo addoomaha Alle ee wanaagsan. Waxaan qirayaa inaan ilaah xaq ah jirin Alle mooyee, waxaanan qirayaa in Muxammad yahay addoonkiisa iyo Rasuulkiisa.',
    notes: [
      'The fullest tashahhud as given in Fath al-Qarib p.78 (Shafi\'i). Fath al-Qarib also gives the least that is enough (same page).',
      'Some word endings in this edition have no harakat — please check every mark.',
      'Safinat (file p.6): the first tashahhud and its sitting are among the "ab\'ad" (sunnahs) of the prayer.',
    ],
  }),
  fromSource('tashahhud-dambe', 'Final tashahhud', {
    transliteration: 'Attaxiyyaatu lillaah, was-salawaatu, wad-dayyibaat. Assalaamu calayka ayyuhan-nabiyyu wa raxmatullaahi wa barakaatuh. Assalaamu calaynaa wa calaa cibaadillaahis-saalixiin. Ash-hadu an laa ilaaha illallaah, wa ash-hadu anna Muxammadan cabduhu wa rasuuluh.',
    somali:
      'Salaanta, salaadaha iyo wanaagga oo dhan waxaa leh Alle. Nabadgelyo korkaaga ha ahaato Nabiyow, iyo naxariista Alle iyo barakadiisa. Nabadgelyo korkeenna ha ahaato iyo addoomaha Alle ee wanaagsan. Waxaan qirayaa inaan ilaah xaq ah jirin Alle mooyee, waxaanan qirayaa in Muxammad yahay addoonkiisa iyo Rasuulkiisa.',
    notes: [
      'Safinat (file p.4) and Abi Shuja\' (p.9): the final tashahhud and sitting for it are pillars of the prayer.',
      'Some word endings in this edition have no harakat — please check every mark.',
    ],
  }),
  fromSource('salawaat', 'Salawat on the Prophet ﷺ', {
    transliteration: 'Allaahumma salli calaa Muxammadin wa calaa aali Muxammad, kamaa sallayta calaa Ibraahiima wa calaa aali Ibraahiim, innaka xamiidun majiid. Allaahumma baarik calaa Muxammadin wa calaa aali Muxammad, kamaa baarakta calaa Ibraahiima wa calaa aali Ibraahiim, innaka xamiidun majiid.',
    somali:
      'Alloow, ku salli Muxammad iyo ehelka Muxammad, sidaad ugu sallisay Ibraahim iyo ehelka Ibraahim; adigu waa kan la mahadiyo ee sharafta leh. Alloow, barakee Muxammad iyo ehelka Muxammad, sidaad u barakaysay Ibraahim iyo ehelka Ibraahim; adigu waa kan la mahadiyo ee sharafta leh.',
    notes: [
      'Fath al-Qarib (p.78) gives the least that is enough, and says the salawat on the family is a sunnah.',
      'Safinat (file p.4) and Abi Shuja\' (p.9): the salawat in the final tashahhud is a pillar. Safinat (file p.6): in the first tashahhud it is one of the "ab\'ad" (sunnahs) — see "Differences" no. 6.',
    ],
  }),
  fromSource('duco-salaanta-kahor', "Du'a before the salam", {
    transliteration: 'Allaahumma innii acuudhu bika min cadhaabil-qabr, wa min cadhaabi jahannam, wa min fitnatil-maxyaa wal-mamaat, wa min sharri fitnatil-masiixid-dajjaal.',
    somali:
      'Alloow, waxaan kaa magan galayaa cadaabta qabriga, cadaabta Jahannamo, imtixaanka nolosha iyo dhimashada, iyo sharka imtixaanka Masiixa Dajjaalka.',
    notes: [
      'It mentions the grave, Jahannam and the Dajjal — how should this be explained gently to young children?',
      'Whether it is obligatory is a difference — see "Differences" no. 7.',
    ],
  }),
  fromSource('qunuut', 'Qunut (in Subh)', {
    transliteration:
      'Allaahumma-hdinii fiiman hadayt, wa caafinii fiiman caafayt, wa tawallanii fiiman tawallayt, wa baarik lii fiimaa acdayt, wa qinii sharra maa qadayt, innaka taqdii wa laa yuqdaa calayk, wa innahu laa yadhillu man waalayt, wa laa yacizzu man caadayt, tabaarakta rabbanaa wa tacaalayt.',
    somali:
      'Alloow, igu hanuuni kuwaad hanuunisay; i caafi kuwaad caafisay; i daryeel kuwaad daryeeshay; ii barakee waxaad i siisay; iga ilaali sharka waxaad qaddartay. Adigu waad xukuntaa, laguma xukumo. Lama dulleeyo qofkaad daryeesho, lamana sharfo qofkaad cadow la noqoto. Rabbigayow, waad barakaysan tahay oo waad sarraysaa.',
    notes: [
      'Shafi\'i: qunut is a sunnah in Subh, standing after ruku\' of the second rak\'ah (Fath al-Qarib p.80; Abi Shuja\' p.9).',
      'The author gives the first words and "etc."; this full wording is from the EDITOR\'s footnote, which cites Abu Dawud and al-Tirmidhi (narrated for qunut al-witr). Is this the wording children should learn for Subh?',
    ],
  }),
  fromSource('salaan', 'The salam (ending the prayer)', {
    somali: 'Nabadgelyo iyo naxariista Alle korkiinna ha ahaato.',
    timesSaid: 2,
    notes: [
      'Abi Shuja\' (p.9): the first salam is a pillar and the second salam is recommended. Al-Albani: to the right, then to the left (p.187).',
      'Fath al-Qarib (p.79, Shafi\'i) gives the least and the fullest salam, vocalized — see section H.',
    ],
  }),
];

export function findRecitation(id: string): Recitation | undefined {
  return RECITATIONS.find((r) => r.id === id);
}

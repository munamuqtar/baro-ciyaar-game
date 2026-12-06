// Run with: npm run deen:sources   (needs internet)
//
// Copies the Arabic texts for Diinteyda EXACTLY from their sources — nothing is
// typed by hand — and writes data/deen/sourceTexts.ts:
//   • Al-Albani, "Sifat Salat an-Nabi" (Arabic original of "The Prophet's Prayer
//     Described"), Maktabat al-Ma'arif, Riyadh — digital text from usul.ai
//     (source: turath), with the printed page numbers.
//   • The Qur'an, Uthmani text (Hafs) from the Quran.com API.
//
// Each text is cut out of its page by matching the words around it, so the result
// is the source's own text. Any change (e.g. removing a narrator's remark in
// brackets) is listed in `edits`. Harakat are measured, never added.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { root } from './lib/load-ts.mjs';

const BOOK = 'the-description-of-the-prophets-prayer-by-al-albani';
const VERSION = 'v-UT59iuzu';
const today = new Date().toISOString().slice(0, 10);

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'deen-sources-script' } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res.json();
}

const pageCache = new Map();
async function bookPage(index, expectedPage) {
  if (!pageCache.has(index)) {
    const d = await getJson(`https://api.usul.ai/book/page/${BOOK}?versionId=${VERSION}&index=${index}`);
    pageCache.set(index, d.content.pages[0]);
  }
  const p = pageCache.get(index);
  if (p.page !== expectedPage) throw new Error(`Page index ${index}: expected printed page ${expectedPage}, got ${p.page}. The source changed — check by hand.`);
  return p.text.replace(/<[^>]+>/g, '');
}

function match(text, regex, what) {
  const all = [...text.matchAll(new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : `${regex.flags}g`))];
  if (all.length !== 1) throw new Error(`${what}: expected exactly 1 match, found ${all.length}.`);
  return all[0];
}

// How much of the Arabic carries harakat (measured, not guessed).
function harakatOf(s) {
  const letters = (s.match(/[ء-ي]/g) ?? []).length;
  const marks = (s.match(/[ً-ْٰ]/g) ?? []).length;
  if (marks === 0) return 'none';
  return marks / letters > 0.6 ? 'full' : 'partial';
}

const albani = (page, chapter, note = null) => ({ referenceId: 'kitaab-1', chapter, page: String(page), note });

// [id, page index, printed page, regex, chapter, (optional) how to build the text from the match, edits]
const fromBook = [
  ['takbiiratul-ixraam', 49, 86, /يستفتح الصلاة بقول: \((الله أكبر)\)/u, null],
  ['istiftaax', 56, 93, /٥ - \([^)]*\) \((سبحانك اللهم[^)]*)\)/u, null],
  ['tacawwudh', 58, 95, /\(أبو داود وابن ماجه والدارقطني\) \((أعوذ بالله[^)]*)\)/u, 'القراءة'],
  ['rukuuc-dhikr', 113, 132, /\((سبحان ربي العظيم) \(ثلاث مرات\)/u, 'أذكار الركوع'],
  ['ictidaal-kac', 118, 135, /قائلا: \((سمع الله لمن حمده)\)/u, 'الاعتدال من الركوع وما يقول فيه'],
  ['ictidaal-taagan', 119, 136, /١ - \(البخاري ومسلم\) \((ربنا ولك الحمد)\)/u, 'الاعتدال من الركوع وما يقول فيه'],
  ['sujuud-dhikr', 132, 145, /\((سبحان ربي الأعلى) \(ثلاث مرات\)/u, 'أذكار السجود'],
  ['takbiir-intiqaal', 142, 151, /ثم يقول: \((الله أكبر)\) ويرفع رأسه/u, 'الرفع من السجود'],
  ['jalsa-duco', 146, 153, /٢ - ابن ماجه بسند جيد \((رب اغفر لي اغفر لي)\)/u, 'الأذكار بين السجدتين'],
  [
    'tashahhud-hore',
    159,
    161,
    /\((التحيات لله[^[]*?الصالحين) (\[[^\]]*\]) (أشهد[^)]*?ورسوله)\)/u,
    'صيغ التشهد',
    (m) => `${m[1]} ${m[3]}`,
    (m) => [`Removed the narrator's remark in brackets ${m[2]} — it explains the hadith and is not recited.`],
  ],
  [
    'duco-salaanta-kahor',
    186,
    182,
    /فليستعذ بالله من أربع \[يقول: (اللهم إني أعوذ بك)\] (من عذاب جهنم.*?المسيح الدجال)/u,
    'وجوب الاستعاذة من أربع قبل الدعاء',
    (m) => `${m[1]} ${m[2]}`,
    () => ['Removed the narrator\'s words "[يقول: … ]" around "اللهم إني أعوذ بك" (the words of the du\'a are kept).'],
  ],
  ['salaan', 193, 187, /يسلم عن يمينه: \((السلام عليكم ورحمة الله)\)/u, 'التسليم'],
];

const out = {};

for (const [id, index, page, regex, chapter, build, edits] of fromBook) {
  const text = await bookPage(index, page);
  const m = match(text, regex, id);
  const arabic = build ? build(m) : m[1];
  out[id] = { arabic, harakat: harakatOf(arabic), citation: albani(page, chapter), edits: edits ? edits(m) : [] };
}

// Salawat: no. 2 (al-Bukhari & Muslim), runs over pages 165–166.
{
  const a = match(await bookPage(164, 165), /٢ - \(البخاري ومسلم\) \((اللهم صل على محمد[\s\S]*)$/u, 'salawaat (p.165)');
  const b = match(await bookPage(165, 166), /^([\s\S]*?إنك حميد مجيد)\)/u, 'salawaat (p.166)');
  const arabic = `${a[1].trim()} ${b[1].trim()}`;
  out.salawaat = {
    arabic,
    harakat: harakatOf(arabic),
    citation: albani('165–166', 'الصلاة على النبي ﷺ وموضعها وصيغها'),
    edits: ['Joined the end of p.165 and the start of p.166 with a space (the text runs over the page break).'],
  };
}

// The final tashahhud uses the same words as the first (p.183: "he did in it what he did in the first").
out['tashahhud-dambe'] = {
  ...out['tashahhud-hore'],
  citation: albani(183, 'التشهد الأخير'),
  edits: [...out['tashahhud-hore'].edits, 'Same words as the first tashahhud (p.161), as the book says on p.183.'],
};

// Qur'an: Uthmani text, verse by verse.
for (const [id, surah, name] of [
  ['faatixa', 1, 'Al-Faatixa'],
  ['suurad-gaaban', 112, 'Al-Ikhlaas'],
]) {
  const d = await getJson(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${surah}`);
  const verses = d.verses.map((v) => ({ key: v.verse_key, text: v.text_uthmani }));
  const arabic = verses.map((v) => v.text).join(' ');
  out[id] = {
    arabic,
    harakat: harakatOf(arabic),
    citation: { referenceId: 'quran', chapter: `${name} ${surah}:1–${verses.length}`, page: null, note: null },
    verses,
    edits: ['Verses joined with a space (each verse is also kept separately).'],
  };
}

const header = `// ⚠️ GENERATED by scripts/deen-sources.mjs on ${today} — do not edit by hand.
// Arabic copied exactly from the sources (see the script). Harakat are as found
// in the source: "none" means the scholar must add them before approval.
import type { Citation } from './model';

export type SourceText = {
  arabic: string;
  harakat: 'full' | 'partial' | 'none';
  citation: Citation;
  edits: string[]; // every change made while copying
  verses?: { key: string; text: string }[];
};

export const SOURCE_TEXTS_RETRIEVED = '${today}';

export const SOURCE_TEXTS: Record<string, SourceText> = `;
writeFileSync(join(root, 'data', 'deen', 'sourceTexts.ts'), `${header}${JSON.stringify(out, null, 2)};\n`);
console.log(`📚 data/deen/sourceTexts.ts — ${Object.keys(out).length} texts copied:`);
for (const [id, t] of Object.entries(out)) console.log(`   ${id.padEnd(22)} harakat: ${t.harakat.padEnd(7)} ${t.citation.referenceId} ${t.citation.page ?? t.citation.chapter}`);

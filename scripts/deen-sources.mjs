// Run with: npm run deen:sources   (needs internet)
//
// Copies the Arabic for Diinteyda EXACTLY from its sources — nothing is typed by
// hand — and writes data/deen/sourceTexts.ts. Sources (all via usul.ai, except the Qur'an):
//   • hisn      Hisn al-Muslim, Sa'id ibn Wahf al-Qahtani — VOCALIZED; printed page
//               numbers ("ترقيم الكتاب موافق للمطبوع"); main source for the adhkar.
//   • kitaab-1  Al-Albani, Sifat Salat an-Nabi — second reference (no harakat).
//   • safina    Safinat an-Naja, Salim ibn Sumayr — Shafi'i (OpenITI text; no print
//               pages; only file pages 1–10 are Safinat: the file continues with
//               another treatise, which is NOT used).
//   • abishuja  Matn Abi Shuja' — Shafi'i (publisher عالم الكتب, page numbers).
//   • quran     Uthmani text (Hafs), Quran.com API.
//
// Each text is cut out of its page by matching the words around it. Every change
// (e.g. removing a narrator's remark) is listed in `edits`. Harakat are measured,
// never added. Al-Albani is compared automatically with Hisn al-Muslim: if the
// words are the same (ignoring harakat and punctuation) his page is added as a
// second reference; otherwise his wording is kept as a note for the sheikh.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { root } from './lib/load-ts.mjs';

const today = new Date().toISOString().slice(0, 10);

const BOOKS = {
  'kitaab-1': { slug: 'the-description-of-the-prophets-prayer-by-al-albani', version: 'v-UT59iuzu' },
  hisn: { slug: 'fortress-of-the-muslim-1', version: 'UL6fC6YePu' },
  safina: { slug: 'matn-safinat-al-naja', version: 'taiBJemAqn' },
  abishuja: { slug: 'matn-abi-shuja', version: 'kXe8YCV2ss' },
};

async function getJson(url) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': 'deen-sources-script' } });
    if (res.ok) return res.json();
    if (res.status < 500 || attempt >= 4) throw new Error(`${res.status} for ${url}`);
    await new Promise((r) => setTimeout(r, 1500 * attempt)); // server busy: wait and try again
  }
}

const cache = new Map();
/** The text of one page; checks that it is the expected (printed) page. */
async function page(book, index, expectedPage) {
  const key = `${book}:${index}`;
  if (!cache.has(key)) {
    const { slug, version } = BOOKS[book];
    const d = await getJson(`https://api.usul.ai/book/page/${slug}?versionId=${version}&index=${index}`);
    cache.set(key, d.content.pages[0]);
  }
  const p = cache.get(key);
  if (p.page !== expectedPage) throw new Error(`${book} index ${index}: expected page ${expectedPage}, got ${p.page}. The source changed — check by hand.`);
  const raw = p.text ?? (p.blocks ?? []).map((b) => b.content ?? '').join('\n');
  // Remove HTML tags and (Hisn al-Muslim) the footnotes under the line.
  return raw.replace(/<[^>]+>/g, '').split(/\n_{5,}\n/)[0];
}

function match(text, regex, what) {
  const all = [...text.matchAll(new RegExp(regex.source, `${regex.flags.replace('g', '')}g`))];
  if (all.length !== 1) throw new Error(`${what}: expected exactly 1 match, found ${all.length}.`);
  return all[0];
}

function harakatOf(s) {
  const letters = (s.match(/[ء-ي]/g) ?? []).length;
  const marks = (s.match(/[ً-ْٰ]/g) ?? []).length;
  if (marks === 0) return 'none';
  return marks / letters > 0.6 ? 'full' : 'partial';
}

// For comparing two sources: letters only.
const bare = (s) =>
  s
    .replace(/[ً-ْٰـ]/g, '')
    .replace(/[«»()[\]،,.:؛;!؟?"'\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const cite = (referenceId, page, chapter, note = null) => ({ referenceId, chapter, page: page === null ? null : String(page), note });

// ---- 1. Al-Albani (second reference, no harakat) --------------------------------
// [id, page index, printed page, regex, chapter, build?, edits?]
const ALBANI = [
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
    (m) => [`Removed the narrator's remark in brackets ${m[2]} (not recited).`],
  ],
  [
    'duco-salaanta-kahor',
    186,
    182,
    /فليستعذ بالله من أربع \[يقول: (اللهم إني أعوذ بك)\] (من عذاب جهنم.*?المسيح الدجال)/u,
    'وجوب الاستعاذة من أربع قبل الدعاء',
    (m) => `${m[1]} ${m[2]}`,
    () => ['Removed the narrator\'s words "[يقول: … ]" around "اللهم إني أعوذ بك".'],
  ],
  ['salaan', 193, 187, /يسلم عن يمينه: \((السلام عليكم ورحمة الله)\)/u, 'التسليم'],
];

const albani = {};
for (const [id, index, pg, regex, chapter, build, edits] of ALBANI) {
  const m = match(await page('kitaab-1', index, pg), regex, `kitaab-1 ${id}`);
  albani[id] = { arabic: build ? build(m) : m[1], citation: cite('kitaab-1', pg, chapter), edits: edits ? edits(m) : [] };
}
{
  const a = match(await page('kitaab-1', 164, 165), /٢ - \(البخاري ومسلم\) \((اللهم صل على محمد[\s\S]*)$/u, 'kitaab-1 salawaat a');
  const b = match(await page('kitaab-1', 165, 166), /^([\s\S]*?إنك حميد مجيد)\)/u, 'kitaab-1 salawaat b');
  albani.salawaat = {
    arabic: `${a[1].trim()} ${b[1].trim()}`,
    citation: cite('kitaab-1', '165–166', 'الصلاة على النبي ﷺ وموضعها وصيغها'),
    edits: ['Joined p.165 and p.166 (the text runs over the page break).'],
  };
}
albani['tashahhud-dambe'] = { ...albani['tashahhud-hore'], citation: cite('kitaab-1', 183, 'التشهد الأخير'), edits: [] };

// ---- 2. Hisn al-Muslim (main source for the adhkar, vocalized) ------------------
// [id, page index, printed page, chapter, entry number, regex]
const HISN = [
  ['wudu-bilow', 17, 19, '٨ - الذكر قبل الوضوء', 12, /١٢ - «([^»]*)»/u],
  ['wudu-dhammaad', 17, 19, '٩ - الذكر بعد الفراغ من الوضوء', 13, /١٣ - \(١\) «([^»]*?)\s*\.\.»/u, ['Removed the ".." at the end (in the book it marks that the narration continues).']],
  ['istiftaax', 25, 27, '١٦ - دعاء الاستفتاح', 28, /٢٨ - \(٢\) «([^»]*)»/u],
  ['rukuuc-dhikr', 30, 32, '١٧ - دعاء الركوع', 33, /٣٣ - \(١\) «([^»]*)»/u],
  ['ictidaal-kac', 32, 34, '١٨ - دعاء الرفع من الركوع', 38, /٣٨ - \(١\) «([^»]*)»/u],
  ['ictidaal-taagan', 32, 34, '١٨ - دعاء الرفع من الركوع', 39, /٣٩ - \(٢\) «([^»]*)»/u],
  ['sujuud-dhikr', 33, 35, '١٩ - دعاء السجود', 41, /٤١ - \(١\) «([^»]*)»/u],
  ['jalsa-duco', 35, 37, '٢٠ - دعاء الجلسة بين السجدتين', 48, /٤٨ - \(١\) «([^»]*)»/u],
  ['tashahhud-hore', 37, 39, '٢٢ - التشهد', 52, /٥٢ - «([^»]*)»/u],
  ['duco-salaanta-kahor', 39, 41, '٢٤ - الدعاء بعد التشهد الأخير قبل السلام', 55, /٥٥ - \(١\) «([^»]*)»/u],
];

const out = {};

for (const [id, index, pg, chapter, entry, regex, edits = []] of HISN) {
  const m = match(await page('hisn', index, pg), regex, `hisn ${id}`);
  out[id] = { arabic: m[1].trim(), citation: cite('hisn', pg, chapter, `no. ${entry}`), edits };
}
{
  const a = match(await page('hisn', 37, 39), /٥٣ - \(١\) «([^»]*)$/u, 'hisn salawaat a');
  const b = match(await page('hisn', 38, 40), /^([^»]*)»/u, 'hisn salawaat b');
  out.salawaat = {
    arabic: `${a[1].trim()} ${b[1].trim()}`,
    citation: cite('hisn', '39–40', '٢٣ - الصلاة على النبي ﷺ بعد التشهد', 'no. 53'),
    edits: ['Joined p.39 and p.40 (the text runs over the page break).'],
  };
}
out['tashahhud-dambe'] = { ...out['tashahhud-hore'], edits: ['Same words as the tashahhud (Hisn al-Muslim no. 52).'] };

// Compare with Al-Albani: same words → second reference; different → note.
for (const [id, a] of Object.entries(albani)) {
  if (!out[id]) {
    // No vocalized source found: keep Al-Albani's text (without harakat).
    out[id] = { arabic: a.arabic, citation: a.citation, edits: a.edits, alsoIn: [], otherWording: [] };
    continue;
  }
  const same = bare(out[id].arabic) === bare(a.arabic);
  out[id].alsoIn = same ? [a.citation] : [];
  out[id].otherWording = same ? [] : [{ citation: a.citation, arabic: a.arabic }];
}
for (const t of Object.values(out)) {
  t.alsoIn ??= [];
  t.otherWording ??= [];
}

// ---- 3. Qur'an --------------------------------------------------------------------
for (const [id, surah, name] of [
  ['faatixa', 1, 'Al-Faatixa'],
  ['suurad-gaaban', 112, 'Al-Ikhlaas'],
]) {
  const d = await getJson(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${surah}`);
  const verses = d.verses.map((v) => ({ key: v.verse_key, text: v.text_uthmani }));
  out[id] = {
    arabic: verses.map((v) => v.text).join(' '),
    citation: { referenceId: 'quran', chapter: `${name} ${surah}:1–${verses.length}`, page: null, note: null },
    verses,
    edits: ['Verses joined with a space (each verse is also kept separately).'],
    alsoIn: [],
    otherWording: [],
  };
}
for (const t of Object.values(out)) t.harakat = harakatOf(t.arabic);

// ---- 4. Quotes for rulings (Shafi'i texts + Al-Albani), exact, for the sheikh -----
// [id, book, page index, page, chapter, regex, build?]
const QUOTE_SPECS = [
  ['safina.wudu-fard', 'safina', 0, 1, 'فصل: فروض الوضوء', /\(فصل \) (فروض الوضوء ستة:[^\n]*?الترتيب \.)/u],
  ['safina.niyya', 'safina', 0, 1, 'فصل: النية', /\(فصل \) (النية : قصد الشيء[^\n]*?على عضو \.)/u],
  ['safina.arkan', 'safina', 3, 4, 'فصل: أركان الصلاة', /\(فصل \) (أركان الصلاة سبعة عشر[^\n]*?الترتيب \.)/u],
  ['safina.sujud-parts', 'safina', 4, 5, 'خاتمة: أعضاء السجود', /\(خاتمة\) (أعضاء السجود سبعة :[^\n]*?والرجلين\.)/u],
  ['safina.abaad', 'safina', 5, 6, 'فصل: أبعاض الصلاة', /\(فصل\) (أبعاض الصلاة سبعة[^\n]*?وآله فيه\.)/u],
  ['abishuja.sunan-wudu', 'abishuja', 2, 4, 'فصل: فروض الوضوء وسننه', /(وسننه عشرة أشياء:[^.]*\.)/u],
  ['abishuja.prayers', 'abishuja', 6, 8, 'كتاب الصلاة', /(الصلاة المفروضة خمس الظهر[\s\S]*?طلوع الشمس\.)/u],
  ['abishuja.arkan', 'abishuja', 7, 9, 'فصل: أركان الصلاة', /(وأركان الصلاة ثمانية عشر ركنا[\s\S]*?على ما ذكرناه)/u],
  ['abishuja.sunan', 'abishuja', 7, 9, 'فصل: أركان الصلاة وسننها', /(وسننها قبل الدخول فيها[\s\S]*?شهر رمضان)/u],
  ['abishuja.hayat', 'abishuja', 7, 9, 'فصل: أركان الصلاة وسننها', /(وهيأتها خمسة عشر خصلة[\s\S]*?والتسليمة الثانية\.)/u],
  // the five prayers, named in Matn Abi Shuja' p.8 (copied one by one)
  ['abishuja.name.duhur', 'abishuja', 6, 8, 'كتاب الصلاة', /الصلاة المفروضة خمس (الظهر) وأول وقتها/u],
  ['abishuja.name.casar', 'abishuja', 6, 8, 'كتاب الصلاة', /و(العصر) وأول وقتها/u],
  ['abishuja.name.maqrib', 'abishuja', 6, 8, 'كتاب الصلاة', /و(المغرب) ووقتها واحد/u],
  ['abishuja.name.cishaa', 'abishuja', 6, 8, 'كتاب الصلاة', /و(العشاء) وأول وقتها/u],
  ['abishuja.name.subax', 'abishuja', 6, 8, 'كتاب الصلاة', /و(الصبح) وأول وقتها/u],
  ['albani.hands-chest', 'kitaab-1', 51, 88, null, /\((كان يضعهما على الصدر)\)/u],
  ['albani.basmala', 'kitaab-1', 58, 95, 'القراءة', /(ثم يقرأ: \(بسم الله الرحمن الرحيم\) ولا يجهر بها)/u],
  ['albani.hands-first', 'kitaab-1', 126, 140, null, /\((كان يضع يديه على الأرض قبل ركبتيه)\)/u],
  ['albani.finger', 'kitaab-1', 154, 158, 'تحريك الإصبع في التشهد', /\((كان رفع إصبعه يحركها يدعو بها)\)/u],
  ['albani.tashahhud-forms', 'kitaab-1', 159, 161, 'صيغ التشهد', /(وعلمهم ﷺ أنواعا من صيغ التشهد:)/u],
  ['albani.salawat-first', 'kitaab-1', 163, 164, 'الصلاة على النبي ﷺ وموضعها وصيغها', /(وكان ﷺ يصلي على نفسه في التشهد الأول وغيره)/u],
  ['albani.four-refuges', 'kitaab-1', 186, 182, 'وجوب الاستعاذة من أربع قبل الدعاء', /(إذا فرغ أحدكم من التشهد \[الآخر\] فليستعذ بالله من أربع)/u],
  ['albani.qunut', 'kitaab-1', 180, null, 'القنوت في الصلوات الخمس للنازلة', /\((كان لا يقنت فيها إلا إذا دعا لقوم أو على قوم)\)/u],
  ['albani.istiraha', 'kitaab-1', 147, 154, 'جلسة الاستراحة', /\((يستوي قاعدا \[على رجله اليسرى معتدلا حتى يرجع كل عظم إلى موضعه\])\)/u],
];

const quotes = {};
for (const [id, book, index, pg, chapter, regex] of QUOTE_SPECS) {
  const m = match(await page(book, index, pg), regex, `quote ${id}`);
  const note = book === 'safina' ? 'OpenITI digital text: page = file page, not a printed page' : pg === null ? 'unnumbered part of p.178' : null;
  quotes[id] = { arabic: m[1].trim(), citation: cite(book, pg === null ? '178' : pg, chapter, note) };
}

// ---- 5. Write ---------------------------------------------------------------------
const header = `// ⚠️ GENERATED by scripts/deen-sources.mjs on ${today} — do not edit by hand.
// Arabic copied exactly from the sources (see the script). "harakat" is measured:
// "none" means the scholar must add the harakat before approval.
import type { Citation } from './model';

export type SourceText = {
  arabic: string;
  harakat: 'full' | 'partial' | 'none';
  citation: Citation; // where the text was copied from
  alsoIn: Citation[]; // other sources with the same words (harakat and punctuation ignored)
  otherWording: { citation: Citation; arabic: string }[]; // sources with different words
  edits: string[]; // every change made while copying
  verses?: { key: string; text: string }[];
};

export type SourceQuote = { arabic: string; citation: Citation };

export const SOURCE_TEXTS_RETRIEVED = '${today}';
`;
writeFileSync(
  join(root, 'data', 'deen', 'sourceTexts.ts'),
  `${header}\nexport const SOURCE_TEXTS: Record<string, SourceText> = ${JSON.stringify(out, null, 2)};\n\n` +
    `// Exact quotes (rulings) for the sheikh, e.g. the Shafi'i texts on wudu and salah.\nexport const SOURCE_QUOTES: Record<string, SourceQuote> = ${JSON.stringify(quotes, null, 2)};\n`,
);

console.log(`📚 data/deen/sourceTexts.ts — ${Object.keys(out).length} texts, ${Object.keys(quotes).length} quotes:`);
for (const [id, t] of Object.entries(out)) {
  const from = `${t.citation.referenceId} ${t.citation.page ?? t.citation.chapter}${t.citation.note ? ` (${t.citation.note})` : ''}`;
  const al = t.alsoIn.length ? ' = Al-Albani' : t.otherWording.length ? ' ≠ Al-Albani (note)' : '';
  console.log(`   ${id.padEnd(22)} harakat: ${t.harakat.padEnd(7)} ${from}${al}`);
}

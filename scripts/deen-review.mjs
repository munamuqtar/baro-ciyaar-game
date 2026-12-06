// Run with: npm run deen:review
//
// Writes the review sheet for the scholar from data/deen/:
//   docs/DEEN_REVIEW.md          (in git, readable on a computer)
//   docs/print/DEEN_REVIEW.html  (printable, with space to write; not in git)
// It lists EVERY field the scholar must fill from the book (⬜) or check (☐).
// Reviewer names are never written here — only the role stored in the app.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { runCheck } from './deen-check.mjs';
import { loadTs, root } from './lib/load-ts.mjs';

const deen = loadTs(join(root, 'data', 'deen', 'index.ts'));
const { LESSONS, RECITATIONS, REFERENCES, CURRICULA, DEFAULT_CURRICULUM, DIFFERENCES, SOURCE_QUOTES, DUAS, DUA_EXTRA_TEXTS, reviewerLabel } = deen;

// ---- 1. Build the sheet: sections → items → fields ---------------------------
// field: { label, value (null = empty), kind: 'fill' | 'check', arabic?, lines? }
const fill = (label, value, opts = {}) => ({ label, value: value ?? null, kind: 'fill', ...opts });
const check = (label, value = null, opts = {}) => ({ label, value, kind: 'check', ...opts });

const REF_NAMES = {
  safina: 'Safinat an-Naja',
  abishuja: "Matn Abi Shuja'",
  hisn: 'Hisn al-Muslim',
  fathqarib: 'Fath al-Qarib',
  'kitaab-1': 'Al-Albani, Sifat Salat an-Nabi (secondary)',
  quran: "Qur'an (Uthmani, Quran.com)",
};
const citeText = (c) =>
  [REF_NAMES[c.referenceId] ?? c.referenceId, c.chapter && (c.referenceId === 'quran' ? c.chapter : `«${c.chapter}»`), c.page && `p. ${c.page}`, c.note]
    .filter(Boolean)
    .join(', ');
const citationFields = (list, what = 'Source') =>
  list.length ? [fill(what, list.map(citeText).join(' · '))] : [fill(`${what}: book, chapter and page`, null)];

// A note for the reviewer (questions, differences, how a text was copied).
const note = (text) => ({ label: text, value: null, kind: 'note' });

const textFields = (t, somaliLabel = 'Somali explanation for children') => [
  ...(t.needsArabic
    ? [
        fill('Arabic text (copied from the source)', t.arabic, { arabic: true, lines: 3 }),
        ...(t.arabic && t.harakat !== 'full' ? [fill('Add the full harakat to the Arabic above', null, { arabic: true, lines: 3 })] : []),
        fill('Transliteration (Latin letters)', t.transliteration, { lines: 2 }),
      ]
    : []),
  fill(somaliLabel, t.somali, { lines: 2 }),
  ...citationFields(t.citations),
  ...(t.review?.notes ?? []).map(note),
];

const audioFields = (a) => {
  const who = a.kind === 'arabic' ? 'Arabic recording (by a person, never text-to-speech)' : 'Somali recording';
  return [
    fill(`${who}: reciter / speaker`, a.speaker),
    fill(`${who}: source`, a.source),
    fill(`${who}: licence / permission terms`, a.licenceNote),
    check(`${who}: written permission is on file`, a.permissionOnFile ? 'yes' : null),
  ];
};

const statusOf = (r) => `${r.status}${r.reviewerId ? ` — ${reviewerLabel(r.reviewerId)}${r.reviewedAt ? `, ${r.reviewedAt}` : ''}` : ''}`;

const sections = [];

// Section: curriculum, reviewer, references
sections.push({
  title: 'A. Curriculum, reviewer and books',
  intro:
    'The app stores only the reviewer\'s role. The full name is kept privately (docs/private/reviewers.md) and is shown only with written consent.',
  items: [
    {
      heading: 'Curriculum',
      fields: [check('Curriculum is correct', CURRICULA.find((c) => c.id === DEFAULT_CURRICULUM)?.name)],
    },
    { heading: 'Reviewer', fields: [check('Role shown in the app', reviewerLabel('sheikh-1')), check('May the full name be shown in the app later? (yes / no)')] },
    ...REFERENCES.map((r) => ({
      heading: `Book "${r.id}"`,
      status: statusOf(r.review),
      fields: [
        fill('Title', r.title),
        ...(r.kind === 'quran' ? [] : [fill('Author', r.author)]),
        fill('Edition / publisher / year', r.edition),
        ...(r.kind === 'quran' ? [] : [r.volume ? fill('Volume', r.volume) : check('Volume (if the book has more than one)')]),
        ...r.review.notes.map(note),
      ],
    })),
  ],
});

// Section: recitations
sections.push({
  title: 'B. What is said in wudu and salah (recitations)',
  intro:
    'This list of slots is only a proposal. For each slot: tick whether it belongs in the curriculum (or cross it out), then write the text from the book.',
  items: RECITATIONS.map((r) => ({
    heading: `${r.slot}  (${r.id})`,
    status: statusOf(r.review),
    fields: [
      check('This slot belongs in the curriculum (keep / remove)', r.slotConfirmed ? 'confirmed' : null),
      ...textFields(r, 'Somali meaning for children'),
      r.timesSaid !== null ? fill('How many times it is said', r.timesSaid) : check('Said more than once? If so, write how many times'),
    ],
  })),
});

// Section: lessons
const kindIntro = {
  wudu: 'Write every step of wudu in order, as in the book (title, what the child does, what is said, source page).',
  'daily-prayers': 'For each prayer: the name (Arabic and Somali) and the number of rak\'ahs.',
  'rakah-structure': 'Write the order of positions for this prayer, from the book.',
  position: 'Check the step and the linked recitations; write the explanation.',
  recitations: 'This lesson shows the recitations of section B together.',
};

sections.push({
  title: 'C. Lessons',
  intro: 'Lesson titles and age levels are app decisions — please check that the titles are correct.',
  items: LESSONS.map((l) => {
    const fields = [check(`Lesson title "${l.title}" is correct`), ...textFields(l.summary, 'Short summary for children (Somali)')];
    if (l.kind === 'wudu') {
      if (l.steps.length === 0) {
        for (let i = 1; i <= 12; i++) fields.push(fill(`Step ${i}: title / what the child does / what is said / source page`, null, { lines: 2 }));
      }
    }
    if (l.prayers) {
      for (const p of l.prayers) {
        fields.push(
          fill(`${p.id}: name in Arabic`, p.name.arabic, { arabic: true }),
          fill(`${p.id}: name in Somali`, p.name.somali),
          fill(`${p.id}: number of rak'ahs`, p.rakahs),
          ...citationFields(p.citations, `${p.id}: source`),
          ...p.review.notes.map(note),
        );
      }
    }
    if (l.kind === 'rakah-structure') {
      const titleOf = (id) => LESSONS.find((x) => x.id === id)?.title ?? id;
      fields.push(
        fill(`Order of positions in a ${l.rakahCount}-rak'ah prayer`, l.sequence?.length ? l.sequence.map(titleOf).join(' → ') : null, { lines: 4 }),
        ...citationFields(l.citations),
      );
    }
    for (const s of l.steps) {
      fields.push(
        check(`Step ${s.order}: position "${s.posture}" is right for this lesson`),
        fill(`Step ${s.order}: title (Somali)`, s.title),
        ...textFields(s.explanation, `Step ${s.order}: what the child does (Somali)`),
        check(`Step ${s.order}: what is said here: ${s.recitationIds.join(', ') || '—'} (correct and complete?)`),
        check(`Step ${s.order}: picture — ${s.illustration.description} (posture correct?)`),
        ...s.review.notes.map(note),
      );
    }
    if (l.kind !== 'position') fields.push(...l.review.notes.map(note));
    if (l.kind === 'recitations') fields.push(check('The list and order of recitations in section B is complete'));
    return { heading: `${l.title}  (${l.id}, age ${l.ageLevel})`, status: statusOf(l.review), intro: kindIntro[l.kind], fields };
  }),
});

// Section: where Al-Albani and the Shafi'i texts differ.
const quoteField = (label, quote) => fill(`${label} — ${citeText(quote.citation)}`, quote.arabic, { arabic: true });
sections.push({
  title: "G. Differences: Al-Albani (secondary) and the Shafi'i curriculum",
  intro:
    "The children's lessons follow the Shafi'i position. Al-Albani's view is shown only here, for you. Where the Shafi'i texts we used do not settle the point, please write the Shafi'i position with its source.",
  items: DIFFERENCES.map((d, i) => ({
    heading: `${i + 1}. ${d.topic}`,
    status: statusOf(d.review),
    fields: [
      quoteField("Al-Albani's position (for the sheikh only)", d.albani),
      ...d.shafii.map((qt) => quoteField('Shafi\'i text', qt)),
      ...(d.shafiiComplete ? [] : [fill(`Shafi'i position with its source — missing: ${d.missing}`, null, { lines: 3 })]),
      check(`What the children's lesson does now: ${d.childText} (correct?)`),
    ],
  })),
});

// Section: daily du'as.
sections.push({
  title: "I. Daily du'as (Ducooyinka)",
  intro: "Copied from Hisn al-Muslim. The Arabic audio will be recorded by a person. Please check the Arabic, the transliteration, the Somali meaning and the quiz question.",
  items: DUAS.map((d) => ({
    heading: `${d.title} — ${d.slot}  (${d.id})`,
    status: statusOf(d.review),
    fields: [
      ...textFields(d, 'Somali meaning for children'),
      check(`Quiz question for children: "${d.question}" (correct Somali?)`),
      ...d.extra.flatMap((x) => {
        const t = DUA_EXTRA_TEXTS[x.textId];
        return t
          ? [fill(`${x.label} — Arabic (${citeText(t.citation)})`, t.arabic, { arabic: true }), fill(`${x.label} — transliteration`, t.transliteration), fill(`${x.label} — Somali`, t.somali)]
          : [];
      }),
    ],
  })),
});

// Section: the exact Shafi'i texts used (for reference; nothing to fill).
const shafiiQuotes = Object.entries(SOURCE_QUOTES).filter(
  ([id]) => id.startsWith('safina.') || id.startsWith('fathqarib.') || (id.startsWith('abishuja.') && !id.startsWith('abishuja.name.')),
);
sections.push({
  title: "H. The Shafi'i texts used (exact quotes)",
  intro: 'Copied by script from the digital texts (no harakat). Please compare with your printed copies.',
  items: shafiiQuotes.map(([id, qt]) => ({ heading: `${citeText(qt.citation)}  (${id})`, fields: [fill('Text', qt.arabic, { arabic: true })] })),
});

// Section for the app owner (not the scholar): audio permissions.
const audioAssets = [
  ...RECITATIONS.flatMap((r) => r.audio.map((a) => ({ owner: r.slot, a }))),
  ...LESSONS.flatMap((l) => l.steps.flatMap((st) => st.audio.map((a) => ({ owner: `${l.title}, step ${st.order}`, a })))),
  ...DUAS.flatMap((d) => d.audio.map((a) => ({ owner: d.title, a }))),
];
const ownerSection = {
  title: 'E. For the app owner (not the scholar): audio permissions',
  intro: 'Every recording needs a known speaker, source, licence and written permission. Arabic is recorded by a person.',
  items: audioAssets.map(({ owner, a }) => ({ heading: `${owner} — ${a.kind} audio  (${a.id})`, status: statusOf(a.review), fields: audioFields(a) })),
};

// ---- 2. Count -----------------------------------------------------------------
const allFields = sections.flatMap((s) => s.items.flatMap((i) => i.fields));
const ownerFields = ownerSection.items.flatMap((i) => i.fields).filter((f) => f.value === null).length;
const toFill = allFields.filter((f) => f.kind === 'fill' && f.value === null).length;
const toCheck = allFields.filter((f) => f.kind === 'check' && f.value === null).length;
const date = new Date().toISOString().slice(0, 10);
const filled = allFields.filter((f) => f.kind !== 'note' && f.value !== null).length;
const stillEmpty = sections.flatMap((s) =>
  s.items.flatMap((i) => i.fields.filter((f) => f.kind === 'fill' && f.value === null).map((f) => ({ item: i.heading, label: f.label }))),
);

// ---- 3. Markdown ----------------------------------------------------------------
const mdValue = (f) =>
  f.value === null ? '' : f.arabic ? `\n\n    <p dir="rtl" lang="ar">${f.value}</p>\n` : ` ${f.value}`;
const mdField = (f) => {
  if (f.kind === 'note') return `  > ❓ ${f.label}`;
  const mark = f.value !== null ? '✔' : f.kind === 'fill' ? '⬜' : '☐';
  return `- ${mark} **${f.label}:**${mdValue(f)}`;
};

let md = `# Diinteyda — review sheet for the scholar

⚠️ Generated by \`npm run deen:review\` from \`data/deen/\` — do not edit by hand.
Printable version: \`npm run deen:pdf\`.

**For the scholar — already filled, please check: ${filled} · still to fill: ${toFill} · to tick: ${toCheck}** (generated ${date})  
For the app owner — audio permission fields: ${ownerFields} (section E)

- ⬜ = write this from the approved book (with the page)
- ☐ = check and tick (or correct)
- ✔ = already filled — please check it

The app never shows anything to children until it is **published** after your approval.
No religious text in this sheet was written by the developer or by AI.
`;
for (const s of sections) {
  md += `\n## ${s.title}\n\n${s.intro ? `_${s.intro}_\n\n` : ''}`;
  for (const i of s.items) {
    md += `### ${i.heading}\n${i.status ? `Status: ${i.status}\n` : ''}${i.intro ? `\n_${i.intro}_\n` : ''}\n`;
    md += i.fields.map(mdField).join('\n') + '\n\n';
  }
}
md += `## F. Still empty (${stillEmpty.length} fields)\n\n`;
let lastItem = '';
for (const e of stillEmpty) {
  if (e.item !== lastItem) md += `\n**${e.item}**\n`;
  md += `- ${e.label}\n`;
  lastItem = e.item;
}
md += '\n';
md += `## D. Sign-off\n\n- ☐ Reviewed by: ${reviewerLabel('sheikh-1')}\n- ⬜ Date:\n- ⬜ Signature:\n`;
md += `\n## ${ownerSection.title}\n\n_${ownerSection.intro}_\n\n`;
for (const i of ownerSection.items) md += `### ${i.heading}\n` + i.fields.map(mdField).join('\n') + '\n\n';
writeFileSync(join(root, 'docs', 'DEEN_REVIEW.md'), md);

// ---- 4. Printable HTML ----------------------------------------------------------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const htmlField = (f) => {
  if (f.kind === 'note') return `<div class="note">❓ ${esc(f.label)}</div>`;
  const box = f.kind === 'check' ? '☐' : '✎';
  const value =
    f.value !== null
      ? `<div class="value${f.arabic ? ' ar' : ''}"${f.arabic ? ' dir="rtl" lang="ar"' : ''}>${esc(f.value)}</div>`
      : f.kind === 'fill'
        ? `<div class="blank${f.arabic ? ' ar' : ''}" style="height:${(f.lines ?? 1) * (f.arabic ? 2.4 : 1.6)}em"></div>`
        : '';
  return `<div class="field"><span class="box">${f.value !== null ? '✔' : box}</span><div class="body"><div class="label">${esc(f.label)}</div>${value}</div></div>`;
};

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Diinteyda — review sheet</title>
<style>
  @page { size: A4; margin: 16mm 14mm; }
  body { font-family: "Segoe UI", Arial, sans-serif; font-size: 11pt; color: #222; }
  h1 { font-size: 18pt; margin: 0 0 4pt; }
  h2 { font-size: 14pt; margin: 18pt 0 6pt; border-bottom: 2px solid #444; padding-bottom: 2pt; page-break-after: avoid; }
  h3 { font-size: 11.5pt; margin: 12pt 0 2pt; page-break-after: avoid; }
  .item { page-break-inside: avoid; border: 1px solid #ccc; border-radius: 6px; padding: 6pt 8pt; margin: 8pt 0; }
  .status { color: #666; font-size: 9.5pt; }
  .intro { font-style: italic; color: #444; margin: 2pt 0 6pt; }
  .field { display: flex; gap: 6pt; margin: 4pt 0; }
  .box { font-size: 12pt; width: 14pt; }
  .body { flex: 1; }
  .label { font-weight: 600; }
  .blank { border-bottom: 1px solid #999; background: repeating-linear-gradient(transparent, transparent 1.55em, #ddd 1.55em, #ddd 1.6em); }
  .ar { font-family: "Traditional Arabic", "Amiri", "Noto Naskh Arabic", "Arial", sans-serif; font-size: 18pt; line-height: 1.9; text-align: right; }
  .value { padding: 2pt 4pt; background: #f4f4f4; border-radius: 4px; }
  .summary { border: 2px solid #444; padding: 6pt 8pt; border-radius: 6px; margin: 8pt 0; }
  .legend span { margin-right: 14pt; }
  .note { margin: 3pt 0 3pt 20pt; padding: 3pt 6pt; background: #fff7e0; border-left: 3px solid #e0a800; font-size: 10pt; }
</style></head><body>
<h1>Diinteyda — review sheet for the scholar</h1>
<div class="summary">
  <div><b>For the scholar: ${filled} fields already filled — please check (✔); ${toFill} still to fill (✎); ${toCheck} to tick (☐)</b> — generated ${date}</div>
  <div class="legend"><span>✎ write from the approved book (with page)</span><span>☐ check and tick</span><span>✔ filled — please check</span></div>
  <div>Nothing is shown to children until it is <b>published</b> after your approval. No religious text here was written by the developer or by AI.</div>
</div>
${sections
  .map(
    (s) => `<h2>${esc(s.title)}</h2>${s.intro ? `<div class="intro">${esc(s.intro)}</div>` : ''}
${s.items
  .map(
    (i) => `<div class="item"><h3>${esc(i.heading)}</h3>${i.status ? `<div class="status">Status: ${esc(i.status)}</div>` : ''}${
      i.intro ? `<div class="intro">${esc(i.intro)}</div>` : ''
    }${i.fields.map(htmlField).join('')}</div>`,
  )
  .join('\n')}`,
  )
  .join('\n')}
<h2>F. Still empty (${stillEmpty.length} fields)</h2>
<div class="item">${(() => {
  let html = '';
  let last = '';
  for (const e of stillEmpty) {
    if (e.item !== last) html += `${last ? '</ul>' : ''}<b>${esc(e.item)}</b><ul>`;
    html += `<li>${esc(e.label)}</li>`;
    last = e.item;
  }
  return html + (last ? '</ul>' : '');
})()}</div>
<h2>D. Sign-off</h2>
<div class="item">${[check(`Reviewed by: ${reviewerLabel('sheikh-1')}`), fill('Date', null), fill('Signature', null, { lines: 2 })].map(htmlField).join('')}</div>
<h2 style="page-break-before: always">${esc(ownerSection.title)}</h2><div class="intro">${esc(ownerSection.intro)}</div>
${ownerSection.items.map((i) => `<div class="item"><h3>${esc(i.heading)}</h3>${i.fields.map(htmlField).join('')}</div>`).join('\n')}
</body></html>
`;
mkdirSync(join(root, 'docs', 'print'), { recursive: true });
writeFileSync(join(root, 'docs', 'print', 'DEEN_REVIEW.html'), html);

console.log(`📖 docs/DEEN_REVIEW.md and docs/print/DEEN_REVIEW.html — scholar: ${filled} filled (to check), ${toFill} still empty, ${toCheck} to tick; owner: ${ownerFields} audio fields.`);
const problems = runCheck({ quiet: true });
if (problems.length) console.warn(`⚠️  ${problems.length} content problem(s) — run npm run deen:check for details.`);

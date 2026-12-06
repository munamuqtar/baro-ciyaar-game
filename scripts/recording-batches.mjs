// Run with: npm run audio:batches -- "Qayb:"            (groups whose name starts with this)
//           npm run audio:batches -- "Qayb: Xayawaanka" "Erayada"
//
// Makes NEW recording batches in docs/recording-batches/ for the MISSING (⬜)
// recordings of the given groups in docs/AUDIO_LIST.md — one batch per group,
// split if longer than 1,500 characters. Numbering continues after the last batch.
// Files already listed in an earlier batch (batch-N-files.txt) are skipped, so the
// same recording is never in two batches.
//   batch-N.txt        the text on one line (quote marks left out; every item ends
//                      with ".", "!" or "?" — a full stop is added if needed)
//   batch-N-files.txt  the target file of each item, in the same order
// Then: record the batch as one mp3 and run `npm run audio:split -- N <file.mp3>`.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { root } from './lib/load-ts.mjs';

const prefixes = process.argv.slice(2);
if (!prefixes.length) {
  console.error('Give the group(s), e.g.: npm run audio:batches -- "Qayb:"');
  process.exit(1);
}

const dir = join(root, 'docs', 'recording-batches');
const MAX = 1500;

// Files already in a batch (recorded or still waiting to be recorded).
const batched = new Set(
  readdirSync(dir)
    .filter((f) => /^batch-\d+-files\.txt$/.test(f))
    .flatMap((f) => readFileSync(join(dir, f), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean)),
);

// Missing rows of docs/AUDIO_LIST.md, by group.
const groups = new Map();
let group = null;
for (const line of readFileSync(join(root, 'docs', 'AUDIO_LIST.md'), 'utf8').split('\n')) {
  if (line.startsWith('## ')) group = line.slice(3).trim();
  const m = line.match(/^\| ⬜ \| `(assets\/audio\/.+?)` \| (.+) \|$/);
  if (m && group && prefixes.some((p) => group.startsWith(p)) && !batched.has(m[1])) {
    if (!groups.has(group)) groups.set(group, []);
    groups.get(group).push({ file: m[1], say: m[2].trim() });
  }
}
if (!groups.size) {
  console.log('Nothing missing in those groups (or it is already in a batch).');
  process.exit(0);
}

const tts = (text) => {
  const t = text.replace(/"/g, '').replace(/[:;,\s]+$/, '').trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
};

let n = Math.max(0, ...readdirSync(dir).map((f) => Number(f.match(/^batch-(\d+)\.txt$/)?.[1] ?? 0)));
const made = [];
for (const [name, rows] of groups) {
  let part = [];
  const flush = () => {
    if (!part.length) return;
    n++;
    const text = part.map((r) => tts(r.say)).join(' ');
    writeFileSync(join(dir, `batch-${n}.txt`), `${text}\n`);
    writeFileSync(join(dir, `batch-${n}-files.txt`), `${part.map((r) => r.file).join('\n')}\n`);
    made.push({ n, name, count: part.length, chars: text.length });
    part = [];
  };
  for (const r of rows) {
    const next = [...part, r].map((x) => tts(x.say)).join(' ');
    if (next.length > MAX) flush();
    part.push(r);
  }
  flush();
}

// Add the new batches to the table in the README.
const readme = join(dir, 'README.md');
if (existsSync(readme)) {
  let text = readFileSync(readme, 'utf8').trimEnd();
  for (const b of made) text += `\n| ${b.n} | ${b.name} | ${b.count} | ${b.chars} |`;
  writeFileSync(readme, `${text}\n`);
}
for (const b of made) console.log(`🎙️  batch-${b.n}: ${b.name} — ${b.count} items, ${b.chars} characters`);

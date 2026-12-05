// Run with: npm run audio:split -- <batch number> <recording.mp3> [options]
//   e.g.    npm run audio:split -- 6 ~/Downloads/batch6.mp3
//           npm run audio:split -- 6 /mnt/c/Users/<me>/Downloads/batch6.mp3
//
// Cuts ONE long recording of a batch (docs/recording-batches/batch-N.txt, read with
// a pause after each item) into the separate files listed in batch-N-files.txt.
//
// How it finds the cuts: ffmpeg finds every pause, and the script cuts at the
// (number of items − 1) LONGEST pauses. Short pauses inside a sentence (after ","
// or ":" or in "Baa! Baa!") are shorter than the pauses between items, so they stay.
//
// Options:
//   --force         replace files that already exist (default: never overwrite)
//   --dry-run       only show the plan, save nothing
//   --anyway        save even if the pauses look unclear (not recommended)
//   --noise <dB>    what counts as silence (default -35; try -30 for a noisy recording)
//   --out <folder>  save under another folder instead of the project (for testing)
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const batchDir = join(root, 'docs', 'recording-batches');

const MIN_PAUSE = 0.15; // seconds: shorter silences are ignored completely
const KEEP_BEFORE = 0.06; // seconds of silence kept before each part
const KEEP_AFTER = 0.08; // … and after
const FADE = 0.015; // tiny fade in/out, so the cuts do not click
const CLOSE = 0.1; // pauses closer than this are hard to tell apart → warn
const OTHER_EXTS = ['.m4a', '.wav', '.aac'];

function fail(message) {
  console.error(`\n❌ ${message}\n`);
  process.exit(1);
}

// ---- Options ---------------------------------------------------------------
const positional = [];
const opts = { force: false, dryRun: false, anyway: false, noise: -35, out: root };
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--force') opts.force = true;
  else if (a === '--dry-run') opts.dryRun = true;
  else if (a === '--anyway') opts.anyway = true;
  else if (a === '--noise') opts.noise = Number(args[++i]);
  else if (a === '--out') opts.out = resolve(args[++i] ?? '');
  else if (a.startsWith('--')) fail(`Unknown option "${a}".`);
  else positional.push(a);
}
const [batchArg, inputArg] = positional;
if (!batchArg || !inputArg) {
  fail('Use it like this:  npm run audio:split -- 6 ~/Downloads/batch6.mp3');
}
if (!Number.isFinite(opts.noise) || opts.noise >= 0) fail('--noise must be a negative number, e.g. --noise -30');

// "~/x", "C:\Users\me\Downloads\x.mp3" (Windows, from WSL) or a normal path.
function toPath(p) {
  if (p.startsWith('~/')) return join(homedir(), p.slice(2));
  const win = p.match(/^([a-zA-Z]):[\\/](.*)$/);
  if (win) return `/mnt/${win[1].toLowerCase()}/${win[2].replace(/\\/g, '/')}`;
  return resolve(p);
}
const input = toPath(inputArg);
if (!existsSync(input)) fail(`Recording not found: ${input}`);

const listFile = join(batchDir, `batch-${batchArg}-files.txt`);
if (!existsSync(listFile)) fail(`No batch ${batchArg}: ${listFile} does not exist.`);
const files = readFileSync(listFile, 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter(Boolean);
if (!files.length) fail(`${listFile} is empty.`);

// ---- ffmpeg helpers ---------------------------------------------------------
function run(cmd, cmdArgs) {
  const r = spawnSync(cmd, cmdArgs, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  if (r.error?.code === 'ENOENT') {
    fail(`"${cmd}" is not installed. In WSL/Ubuntu run:  sudo apt install ffmpeg`);
  }
  return r;
}

const probe = run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', input]);
const total = Number(probe.stdout.trim());
if (!(total > 0)) fail(`Could not read the recording (is it an audio file?): ${input}`);

// ---- 1. Find the pauses -----------------------------------------------------
const detect = run('ffmpeg', [
  '-hide_banner',
  '-nostats',
  '-i',
  input,
  '-af',
  `silencedetect=noise=${opts.noise}dB:d=${MIN_PAUSE}`,
  '-f',
  'null',
  '-',
]);
const silences = [];
let open = null;
for (const line of detect.stderr.split('\n')) {
  const s = line.match(/silence_start: (-?[\d.]+)/);
  const e = line.match(/silence_end: (-?[\d.]+)/);
  if (s) open = Math.max(0, Number(s[1]));
  if (e && open !== null) {
    silences.push({ start: open, end: Number(e[1]) });
    open = null;
  }
}
if (open !== null) silences.push({ start: open, end: total }); // silence until the end

// Silence at the very start or end is not a pause between items.
const EDGE = 0.02;
const lead = silences.find((s) => s.start <= EDGE);
const trail = silences.find((s) => s.end >= total - EDGE && s !== lead);
const voiceStart = lead ? lead.end : 0;
const voiceEnd = trail ? trail.start : total;
const pauses = silences
  .filter((s) => s !== lead && s !== trail)
  .map((s) => ({ ...s, length: s.end - s.start }));

const need = files.length - 1;
console.log(`\n🎧 ${inputArg}  (${total.toFixed(1)} s)`);
console.log(`📄 batch ${batchArg}: ${files.length} items → needs ${need} pauses, found ${pauses.length}.`);

if (pauses.length < need) {
  fail(
    `Not enough pauses: found ${pauses.length}, expected at least ${need}.\n` +
      `   Make the pause after each item longer (about 1 second), or try --noise -30\n` +
      `   if there is background noise. Nothing was saved.`,
  );
}

// ---- 2. Cut at the longest pauses -------------------------------------------
const byLength = [...pauses].sort((a, b) => b.length - a.length);
const used = byLength.slice(0, need).sort((a, b) => a.start - b.start);
const unused = byLength.slice(need);
const shortestUsed = need ? Math.min(...used.map((p) => p.length)) : null;
const longestUnused = unused.length ? unused[0].length : null;

if (shortestUsed !== null) console.log(`✂️  Shortest pause used:     ${shortestUsed.toFixed(2)} s`);
console.log(
  longestUnused !== null
    ? `   Longest pause NOT used:  ${longestUnused.toFixed(2)} s (inside an item)`
    : '   (no other pauses: every pause is a cut)',
);

let unclear = false;
if (shortestUsed !== null && longestUnused !== null && shortestUsed - longestUnused < CLOSE) {
  unclear = true;
  console.warn(
    `\n⚠️  These two are less than ${CLOSE} s apart, so the split may be wrong.\n` +
      '   Please record again with a longer pause after each item (about 1 second).',
  );
}

// Each part runs from the end of one cut-pause to the start of the next,
// keeping a little silence on both sides (but never more than the pause has).
const parts = files.map((file, i) => {
  const before = i === 0 ? { start: 0, end: voiceStart } : used[i - 1];
  const after = i === need ? { start: voiceEnd, end: total } : used[i];
  const start = Math.max(before.start, before.end - KEEP_BEFORE);
  const end = Math.min(after.end, after.start + KEEP_AFTER);
  return { file, start, end, length: end - start };
});

const lengths = parts.map((p) => p.length).sort((a, b) => a - b);
const median = lengths[Math.floor(lengths.length / 2)];
console.log('');
for (const [i, p] of parts.entries()) {
  let note = '';
  if (p.length < 0.3) note = '  ← very short?';
  else if (p.length > Math.max(4 * median, median + 6)) note = '  ← very long? (maybe two items)';
  console.log(`${String(i + 1).padStart(3)}. ${p.length.toFixed(2).padStart(5)} s  ${p.file}${note}`);
}

// ---- 3. Safety checks before saving -----------------------------------------
const target = (file) => join(opts.out, file);
const existing = parts.filter((p) => existsSync(target(p.file)));
const otherFormat = parts.filter((p) =>
  OTHER_EXTS.some((ext) => existsSync(target(p.file).replace(/\.mp3$/, ext))),
);

if (opts.dryRun) {
  console.log('\n(dry run: nothing saved)');
  process.exit(0);
}
if (unclear && !opts.anyway) {
  fail('Nothing was saved because the pauses are unclear. (Add --anyway to save regardless.)');
}
if (otherFormat.length) {
  fail(
    `You already have your own recording (.m4a/.wav/.aac) for:\n` +
      otherFormat.map((p) => `   ${p.file}`).join('\n') +
      '\n   Remove those first. Nothing was saved.',
  );
}
if (existing.length && !opts.force) {
  fail(
    `${existing.length} file(s) already exist, for example ${existing[0].file}.\n` +
      '   Nothing was saved. Add --force to replace them.',
  );
}

// ---- 4. Save the parts ------------------------------------------------------
for (const p of parts) {
  const out = target(p.file);
  mkdirSync(dirname(out), { recursive: true });
  const fadeOut = Math.max(0, p.length - FADE);
  const r = run('ffmpeg', [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-ss',
    p.start.toFixed(3),
    '-t',
    p.length.toFixed(3),
    '-i',
    input,
    '-af',
    `afade=t=in:st=0:d=${FADE},afade=t=out:st=${fadeOut.toFixed(3)}:d=${FADE}`,
    '-ac',
    '1',
    '-codec:a',
    'libmp3lame',
    '-b:a',
    '64k',
    out,
  ]);
  if (r.status !== 0) fail(`ffmpeg could not save ${p.file}:\n${r.stderr}`);
}
console.log(`\n✅ Saved ${parts.length} files.`);

// ---- 5. Same check as `npm run audio` ----------------------------------------
if (opts.out === root) {
  spawnSync(process.execPath, [join(root, 'scripts', 'audio.mjs')], { stdio: 'inherit' });
  console.log('Reload the app to hear them.');
} else {
  console.log(`(saved under ${opts.out}; the app's audio list was not updated)`);
}

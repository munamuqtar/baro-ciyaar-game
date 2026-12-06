// Run with: npm run audio:generate [-- options]
//
// Creates the missing recordings in docs/AUDIO_LIST.md with Azure's Somali voice
// (so-SO-UbaxNeural, a little slower than normal so children can follow).
//
// It NEVER overwrites a file that already exists (your own recordings are safe).
//
// Options:
//   --only <group>   only one folder, e.g. --only letters, --only stories, --only phrases
//   --force <file>   make this one again even if it exists, e.g. --force letters/b
//                    (can be used several times)
//   --dry-run        only show what would be created
//
// Needs a .env file in the project folder (see .env.example and the README):
//   AZURE_SPEECH_KEY=...
//   AZURE_SPEECH_REGION=...
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const audioDir = join(root, 'assets', 'audio');
const listFile = join(root, 'docs', 'AUDIO_LIST.md');
const EXTS = ['.mp3', '.m4a', '.wav', '.aac'];

const VOICE = 'so-SO-UbaxNeural';
const RATE = '-15%'; // slightly slower speech
const FORMAT = 'audio-24khz-48kbitrate-mono-mp3';

// ---- Options ---------------------------------------------------------------
const args = process.argv.slice(2);
let only = null;
const force = new Set();
let dryRun = false;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--only') only = args[++i];
  else if (args[i] === '--force') force.add(toKey(args[++i] ?? ''));
  else if (args[i] === '--dry-run') dryRun = true;
  else {
    console.error(`Unknown option "${args[i]}". Use --only <group>, --force <file> or --dry-run.`);
    process.exit(1);
  }
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

// "assets/audio/letters/b.mp3", "letters/b.mp3" or "letters/b" → "letters/b"
function toKey(value) {
  return value
    .trim()
    .replace(/^\.?\/?assets\/audio\//, '')
    .replace(/\.(mp3|m4a|wav|aac)$/i, '')
    .toLowerCase();
}

// Religious audio (Diinteyda) is NEVER made with text-to-speech: Arabic is recorded
// by a person, and everything needs written permission (see data/deen/model.ts).
for (const k of force) {
  if (k.startsWith('deen/')) fail(`"${k}" is Diinteyda audio: it must be recorded by a person, not generated.`);
}

// ---- 1. Read the list (refresh it first) ------------------------------------
execFileSync(process.execPath, [join(root, 'scripts', 'audio.mjs')], { stdio: 'inherit' });

const rows = [];
for (const line of readFileSync(listFile, 'utf8').split('\n')) {
  const m = line.match(/^\| (?:✅|⬜) \| `assets\/audio\/(.+?)\.mp3` \| (.+) \|$/);
  if (m) rows.push({ key: m[1], say: m[2].trim(), group: m[1].split('/')[0] });
}

const groups = [...new Set(rows.map((r) => r.group))];
if (only && !groups.includes(only)) {
  console.error(`No group "${only}". Groups: ${groups.join(', ')}`);
  process.exit(1);
}
for (const k of force) {
  if (!rows.some((r) => r.key === k)) {
    console.error(`"${k}" is not in docs/AUDIO_LIST.md (check the spelling, e.g. --force letters/b).`);
    process.exit(1);
  }
}

const existing = (key) => EXTS.map((ext) => join(audioDir, `${key}${ext}`)).find((f) => existsSync(f));

const todo = [];
for (const row of rows) {
  if (row.key.startsWith('deen/')) continue; // never generate religious audio
  if (only && row.group !== only && !force.has(row.key)) continue;
  const file = existing(row.key);
  if (force.has(row.key)) {
    if (file && !file.endsWith('.mp3')) {
      console.warn(`⚠️  ${row.key}: you have your own recording (${file.split('/').pop()}). Delete it first to replace it.`);
      continue;
    }
    todo.push(row);
  } else if (!file) {
    todo.push(row);
  }
}

if (!todo.length) {
  console.log('✅ Nothing to create: every recording already exists.');
  process.exit(0);
}

if (dryRun) {
  console.log(`Would create ${todo.length} recording(s):`);
  for (const r of todo) console.log(`  ${r.key}.mp3  ←  "${r.say}"`);
  process.exit(0);
}

// ---- 2. The Azure key -------------------------------------------------------
try {
  process.loadEnvFile(join(root, '.env'));
} catch {
  // no .env file: explained below
}
const key = process.env.AZURE_SPEECH_KEY?.trim();
const region = process.env.AZURE_SPEECH_REGION?.trim().toLowerCase();

if (!key || !region || key.startsWith('paste-')) {
  console.log(`
🔑 No Azure key found, so no audio was created.

To create the ${todo.length} missing recordings automatically:
  1. Copy the file .env.example to .env (in the project folder).
  2. Put your Azure Speech key and region in it:
       AZURE_SPEECH_KEY=your-key
       AZURE_SPEECH_REGION=westeurope
  3. Run: npm run audio:generate

(.env is private and never committed to git.)
Or record the files yourself — see docs/AUDIO_LIST.md.
`);
  process.exit(1);
}
if (!/^[a-z0-9]+$/.test(region)) {
  console.error(`AZURE_SPEECH_REGION "${region}" looks wrong. It should look like "westeurope" or "eastus".`);
  process.exit(1);
}

// ---- 3. Create the files ----------------------------------------------------
const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ssml = (text) =>
  `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="so-SO">` +
  `<voice name="${VOICE}"><prosody rate="${RATE}">${escapeXml(text)}</prosody></voice></speak>`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function synthesize(text) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': key,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': FORMAT,
        'User-Agent': 'audio-generator',
      },
      body: ssml(text),
    });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (res.status === 401 || res.status === 403) {
      throw new Error('Azure refused the key (401/403). Check AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in .env.');
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 6) {
      const wait = Number(res.headers.get('retry-after')) * 1000 || 2000 * 2 ** attempt;
      console.log(`   …Azure is busy (${res.status}), waiting ${Math.round(wait / 1000)}s`);
      await sleep(wait);
      continue;
    }
    throw new Error(`Azure error ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
}

console.log(`🎙️  Creating ${todo.length} recording(s) with ${VOICE}…`);
let made = 0;
let failed = 0;
for (const [i, row] of todo.entries()) {
  const out = join(audioDir, `${row.key}.mp3`);
  try {
    const data = await synthesize(row.say);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, data);
    made++;
    console.log(`[${i + 1}/${todo.length}] ✅ ${row.key}  "${row.say}"`);
  } catch (error) {
    failed++;
    console.error(`[${i + 1}/${todo.length}] ❌ ${row.key}: ${error.message}`);
    if (/refused the key/.test(error.message)) break; // no point trying the rest
  }
  await sleep(150); // be gentle with the free tier
}

// ---- 4. Let the app know about the new files --------------------------------
execFileSync(process.execPath, [join(root, 'scripts', 'audio.mjs')], { stdio: 'inherit' });
console.log(`\nDone: ${made} created${failed ? `, ${failed} failed (run again to retry)` : ''}. Reload the app to hear them.`);
process.exit(failed ? 1 : 0);

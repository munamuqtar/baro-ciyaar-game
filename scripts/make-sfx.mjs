// Generates the tiny sound effects in assets/audio/sfx/ (no downloads, no licenses).
// Run once with: node scripts/make-sfx.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RATE = 22050;
const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'audio', 'sfx');

// Turn an array of samples (-1..1) into a 16-bit mono WAV file.
function wav(samples) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((s, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s)) * 32767), i * 2));
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // fmt chunk size
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(RATE, 24);
  header.writeUInt32LE(RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

// A soft "bloop": a sine that slides down in pitch and fades out.
function tap() {
  const n = Math.round(RATE * 0.09);
  let phase = 0;
  return Array.from({ length: n }, (_, i) => {
    const t = i / n;
    phase += (2 * Math.PI * (900 - 400 * t)) / RATE;
    return Math.sin(phase) * Math.pow(1 - t, 2) * 0.6;
  });
}

// A happy rising three-note chime (C5, E5, G5).
function success() {
  const notes = [523.25, 659.25, 783.99];
  const noteLen = Math.round(RATE * 0.14);
  const tail = Math.round(RATE * 0.25);
  const out = new Array(noteLen * notes.length + tail).fill(0);
  notes.forEach((f, k) => {
    const start = k * noteLen;
    const len = k === notes.length - 1 ? noteLen + tail : noteLen * 2;
    for (let i = 0; i < len && start + i < out.length; i++) {
      const env = Math.min(1, i / 200) * Math.exp((-3 * i) / len);
      out[start + i] += Math.sin((2 * Math.PI * f * i) / RATE) * env * 0.35;
    }
  });
  return out;
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'tap.wav'), wav(tap()));
writeFileSync(join(outDir, 'success.wav'), wav(success()));
console.log('Wrote tap.wav and success.wav to', outDir);

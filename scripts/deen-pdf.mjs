// Run with: npm run deen:pdf
//
// Makes docs/print/DEEN_REVIEW.pdf (A4, printable) for the scholar, using
// Google Chrome or Microsoft Edge (also the Windows one, from WSL).
// If no browser is found: open docs/print/DEEN_REVIEW.html and print it to PDF.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

import { root } from './lib/load-ts.mjs';

execFileSync(process.execPath, [join(root, 'scripts', 'deen-review.mjs')], { stdio: 'inherit' });

const html = join(root, 'docs', 'print', 'DEEN_REVIEW.html');
const pdf = join(root, 'docs', 'print', 'DEEN_REVIEW.pdf');

const candidates = [
  'google-chrome',
  'chromium',
  'chromium-browser',
  '/mnt/c/Program Files/Google/Chrome/Application/chrome.exe',
  '/mnt/c/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/mnt/c/Program Files/Microsoft/Edge/Application/msedge.exe',
];
const found = candidates.find((c) => (c.startsWith('/') ? existsSync(c) : spawnSync('which', [c]).status === 0));

if (!found) {
  console.log(`\nNo Chrome/Edge found. Open this file in a browser and choose Print → Save as PDF:\n  ${html}`);
  process.exit(0);
}

// A Windows browser needs Windows paths (C:\… or \\wsl.localhost\…).
const isWindows = found.endsWith('.exe');
const winPath = (p) => execFileSync('wslpath', ['-w', p], { encoding: 'utf8' }).trim();
const htmlArg = isWindows ? `file:///${winPath(html).replace(/\\/g, '/')}` : `file://${html}`;
const pdfArg = isWindows ? winPath(pdf) : pdf;

const before = existsSync(pdf) ? statSync(pdf).mtimeMs : 0;
spawnSync(found, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdfArg}`, htmlArg], {
  stdio: 'ignore',
  timeout: 60000,
});

if (existsSync(pdf) && statSync(pdf).mtimeMs > before) {
  console.log(`\n📄 PDF ready: docs/print/DEEN_REVIEW.pdf (${Math.round(statSync(pdf).size / 1024)} KB)`);
  if (isWindows) console.log(`   In Windows: ${winPath(pdf)}`);
} else {
  console.log(`\nCould not make the PDF automatically. Open this file in Chrome/Edge and choose Print → Save as PDF:\n  ${html}`);
}

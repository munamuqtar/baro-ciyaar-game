// Run with: node scripts/make-icons.mjs
//
// Makes the app icon, Android adaptive icon and splash image from
// Geelo's face (components/geelo/geeloArt.ts), so they always match the app.
// Writes PNG files to assets/images/.
import { Resvg } from '@resvg/resvg-js';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets', 'images');

// Load TypeScript files (with the "@/" alias) by transpiling them on the fly.
const cache = new Map();
function loadTs(file) {
  if (cache.has(file)) return cache.get(file).exports;
  const { outputText } = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const mod = { exports: {} };
  cache.set(file, mod);
  const req = (spec) => {
    const base = spec.startsWith('@/') ? join(root, spec.slice(2)) : resolve(dirname(file), spec);
    if (base.endsWith('.ts')) return loadTs(base);
    return loadTs(existsSync(`${base}.ts`) ? `${base}.ts` : join(base, 'index.ts')); // a folder → its index.ts
  };
  new Function('require', 'module', 'exports', outputText)(req, mod, mod.exports);
  return mod.exports;
}

const { geeloFace } = loadTs(join(root, 'components', 'geelo', 'geeloArt.ts'));
const { palette } = loadTs(join(root, 'theme', 'colors.ts'));

const paths = (shapes, override) =>
  shapes
    .map((s) => {
      const fill = override ? override(s, 'fill') : (s.fill ?? 'none');
      const stroke = override ? override(s, 'stroke') : s.stroke;
      return `<path d="${s.d}" fill="${fill}"${stroke && stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${s.width}"` : ''} stroke-linecap="round" stroke-linejoin="round"${s.opacity != null && !override ? ` opacity="${s.opacity}"` : ''}/>`;
    })
    .join('');

const face = geeloFace('encourage'); // open eyes + a big smile
// Geelo's face sits around (150, 58) on the 200 × 200 drawing grid.
const faceBox = (size) => `viewBox="${150 - size / 2} ${58 - size / 2} ${size} ${size}"`;

const sky = `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${palette.sky}"/><stop offset="1" stop-color="${palette.skyLight}"/></linearGradient>`;
const background = `<rect width="1024" height="1024" fill="url(#sky)"/>
<path d="M0,800 Q512,640 1024,800 L1024,1024 L0,1024 Z" fill="${palette.sand}"/>`;

// The face, drawn into a box of `px` pixels centered in a 1024 × 1024 image.
const faceAt = (px, shapes = face, override) => {
  const at = (1024 - px) / 2;
  return `<svg x="${at}" y="${at}" width="${px}" height="${px}" ${faceBox(112)}>${paths(shapes, override)}</svg>`;
};

const svg = (body, size = 1024) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024"><defs>${sky}</defs>${body}</svg>`;

function png(name, svgText, width = 1024) {
  const data = new Resvg(svgText, { fitTo: { mode: 'width', value: width } }).render().asPng();
  writeFileSync(join(out, name), data);
  console.log(`✅ assets/images/${name} (${width}px, ${Math.round(data.length / 1024)} KB)`);
}

// 1. Main icon (iOS + older Android): sky, sand and a big Geelo face.
const icon = svg(`${background}${faceAt(860)}`);
png('icon.png', icon);

// 2. Android adaptive icon: face (foreground) + sky/sand (background).
//    Android may crop the outer third, so the face stays in the middle.
png('android-icon-foreground.png', svg(faceAt(640)));
png('android-icon-background.png', svg(background));

// 3. Android "themed" (monochrome) icon: one color; outlines and dark details
//    (eyes, nostrils, mouth) are cut out so the face is still readable.
const isDark = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 < 0.4;
};
const mono = (s, kind) => {
  const value = s[kind];
  if (!value || value === 'none') return 'none';
  if (kind === 'stroke') return 'black';
  if (s.opacity != null) return 'none'; // shine and cheeks: leave out
  return isDark(value) ? 'black' : 'white';
};
png(
  'android-icon-monochrome.png',
  svg(`<mask id="m">${faceAt(640, face, mono)}</mask><rect width="1024" height="1024" fill="black" mask="url(#m)"/>`),
);

// 4. Splash: Geelo's face on the app's sand color (set in app.json).
png('splash-icon.png', svg(faceAt(1000)), 512);

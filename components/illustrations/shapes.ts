// Tiny drawing kit for the app's flat illustration style:
// bright flat colors, one dark rounded outline, drawn on a 100 × 100 grid.
// Every drawing is just a list of Shapes, so the same data can be shown in the
// app (react-native-svg) and turned into PNGs (app icon, previews).
import { art } from '@/theme/colors';

export type Shape = {
  d: string; // SVG path
  fill?: string; // default: no fill
  stroke?: string; // default: no outline
  width?: number; // outline width
  opacity?: number;
};

export const LINE = 4; // the standard outline width (on the 100 × 100 grid)
export const TINT = '@tint'; // a fill/stroke that the caller can recolor (icons)

const r2 = (n: number) => Math.round(n * 100) / 100;

// ---- Paths ----------------------------------------------------------------

export function ellipse(cx: number, cy: number, rx: number, ry: number, rotate = 0): string {
  const a = (rotate * Math.PI) / 180;
  const dx = rx * Math.cos(a);
  const dy = rx * Math.sin(a);
  const [x1, y1, x2, y2] = [cx - dx, cy - dy, cx + dx, cy + dy].map(r2);
  return `M${x1},${y1} A${rx},${ry} ${rotate} 1,0 ${x2},${y2} A${rx},${ry} ${rotate} 1,0 ${x1},${y1} Z`;
}

export const circle = (cx: number, cy: number, r: number) => ellipse(cx, cy, r, r);

export function rrect(x: number, y: number, w: number, h: number, r = 0): string {
  const k = Math.min(r, w / 2, h / 2);
  if (k <= 0) return `M${x},${y} h${w} v${h} h${-w} Z`;
  return (
    `M${x + k},${y} h${w - 2 * k} a${k},${k} 0 0 1 ${k},${k} v${h - 2 * k} ` +
    `a${k},${k} 0 0 1 ${-k},${k} h${-(w - 2 * k)} a${k},${k} 0 0 1 ${-k},${-k} v${-(h - 2 * k)} a${k},${k} 0 0 1 ${k},${-k} Z`
  );
}

export type Point = [number, number];

export const poly = (pts: Point[]) => `M${pts.map(([x, y]) => `${r2(x)},${r2(y)}`).join(' L')} Z`;

// Rotate points around (cx, cy) — for things drawn straight, then tilted.
export function rotate(pts: Point[], cx: number, cy: number, deg: number): Point[] {
  const a = (deg * Math.PI) / 180;
  const [c, s] = [Math.cos(a), Math.sin(a)];
  return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
}

export function star(cx: number, cy: number, outer: number, inner: number, points = 5): string {
  const pts: Point[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((-90 + (i * 180) / points) * Math.PI) / 180;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return poly(pts);
}

// ---- Shapes ----------------------------------------------------------------

// A colored shape with the dark outline.
export const fill = (d: string, color: string, width = LINE): Shape => ({ d, fill: color, stroke: art.outline, width });

// A colored shape without outline (shine, cheeks, patterns).
export const flat = (d: string, color: string, opacity?: number): Shape => ({ d, fill: color, opacity });

// A line.
export const line = (d: string, width = LINE, color: string = art.outline): Shape => ({ d, stroke: color, width });

// A thick colored line with an outline around it (legs, tails, stems, handles).
export const tube = (d: string, width: number, color: string): Shape[] => [
  line(d, width + LINE * 2),
  line(d, width, color),
];

// Several overlapping shapes that should look like ONE shape with one outline
// (clouds, tree tops, a lion's mane): outline all, then cover the inner lines.
export const blob = (paths: string[], color: string): Shape[] => [
  ...paths.map((d) => line(d, LINE * 2)),
  ...paths.map((d) => flat(d, color)),
];

// Shine: a small white highlight.
export const shine = (cx: number, cy: number, rx: number, ry: number, rot = 0): Shape =>
  flat(ellipse(cx, cy, rx, ry, rot), art.white, 0.7);

// Eye: dark dot with a little white sparkle.
export const eye = (cx: number, cy: number, r = 3.5): Shape[] => [
  flat(circle(cx, cy, r), art.outline),
  flat(circle(cx + r * 0.35, cy - r * 0.4, r * 0.38), art.white),
];

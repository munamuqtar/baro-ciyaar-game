// Geelo, the friendly baby camel — an original character, drawn on a 200 × 200 grid.
// Split into layers so each part can move on its own:
//   body (breathes), head (tilts), waving leg (waves hello).
import { art as c } from '@/theme/colors';
import { blob, circle, ellipse, eye, fill, flat, line, rrect, shine, star, tube, type Shape } from '../illustrations/shapes';

export type GeeloMood = 'idle' | 'happy' | 'cheer' | 'thinking' | 'encourage' | 'wave' | 'sleep';

export const GEELO_VIEWBOX = '0 0 200 200';

// Where each moving part turns (as a share of the drawing, for transformOrigin).
export const HEAD_PIVOT = '75% 66%'; // the bottom of the neck
export const LEG_PIVOT = '67% 74%'; // the shoulder

const LEG_X = [58, 78, 112, 132];

export function geeloBody(mood: GeeloMood): Shape[] {
  const waving = mood === 'wave';
  const legX = waving ? LEG_X.slice(0, 3) : LEG_X; // the waving leg is drawn in its own layer
  return [
    ...(mood === 'cheer'
      ? [fill(star(30, 52, 12, 5), c.yellow, 3), fill(star(64, 24, 8, 3.5), c.yellow, 3), fill(star(186, 158, 9, 4), c.yellow, 3)]
      : []),
    ...tube('M38,128 Q22,132 24,150', 6, c.camel), // tail
    fill(ellipse(24, 155, 5, 8), c.camelDark, 3),
    ...legX.flatMap((x) => tube(`M${x},150 L${x},184`, 16, c.camel)),
    ...legX.map((x) => flat(rrect(x - 8, 180, 16, 8, 3), c.hoof)),
    fill(
      'M36,146 C34,108 60,70 86,70 C106,70 114,86 118,102 C138,104 152,116 152,136 C154,160 134,170 100,170 L64,170 C46,170 38,162 36,146 Z',
      c.camel,
    ),
    flat(ellipse(74, 86, 13, 6.5, -35), c.camelLight, 0.9), // shine on the hump
  ];
}

export function geeloWaveLeg(): Shape[] {
  return [...tube('M134,148 Q156,136 176,116', 16, c.camel), fill(ellipse(178, 113, 9, 7, -40), c.hoof, 3)];
}

// The face only (also used for the app icon).
export function geeloFace(mood: GeeloMood = 'idle', blink = false): Shape[] {
  const thinking = mood === 'thinking';
  const smiling = mood === 'happy' || mood === 'cheer';
  const openMouth = smiling || mood === 'encourage';
  const look = thinking ? { x: 2, y: -3 } : { x: 0, y: 0 };

  const eyes: Shape[] = smiling
    ? [line('M126,62 Q134,51 142,62', 4.5), line('M158,62 Q166,51 174,62', 4.5)] // happy ^ ^
    : blink || mood === 'sleep'
      ? [line('M126,59 Q134,65 142,59', 4.5), line('M158,59 Q166,65 174,59', 4.5)] // closed
      : [...eye(134 + look.x, 58 + look.y, 8.5), ...eye(166 + look.x, 58 + look.y, 8.5)];

  const mouth: Shape[] = openMouth
    ? [fill('M138,87 Q150,104 162,87 Z', c.outline, 3), flat(ellipse(150, 95, 5, 3), c.pinkDark)]
    : thinking
      ? [line('M144,90 Q151,93 157,88', 3.5)] // a calm little "hmm" smile
      : [line('M139,88 Q150,96 161,88', 3.5)];

  return [
    fill(ellipse(116, 44, 9, 15, -50), c.camel), // ears
    fill(ellipse(184, 44, 9, 15, 50), c.camel),
    flat(ellipse(116, 45, 4, 8, -50), c.pink),
    flat(ellipse(184, 45, 4, 8, 50), c.pink),
    fill(ellipse(150, 62, 40, 35), c.camel), // head
    shine(130, 38, 8, 4, -20),
    ...blob([circle(139, 29, 8), circle(150, 25, 9), circle(161, 29, 8)], c.camelDark), // hair tuft
    flat(ellipse(120, 74, 7, 4.5), c.pinkDark, 0.4), // cheeks
    flat(ellipse(180, 74, 7, 4.5), c.pinkDark, 0.4),
    ...eyes,
    fill(ellipse(150, 82, 24, 15), c.camelLight, 3), // snout
    flat(ellipse(141, 78, 2.5, 3.5), c.hoof),
    flat(ellipse(159, 78, 2.5, 3.5), c.hoof),
    ...mouth,
  ];
}

export function geeloHead(mood: GeeloMood, blink: boolean): Shape[] {
  return [
    fill('M128,134 L132,92 L166,92 L170,134 Z', c.camel), // neck
    ...geeloFace(mood, blink),
    // a small colorful scarf
    fill('M140,136 L130,166 Q140,172 150,164 L154,138 Z', c.red, 3.5),
    fill('M124,116 Q149,129 174,116 L176,133 Q149,148 122,133 Z', c.red, 3.5),
    flat(circle(136, 129, 2.6), c.yellow),
    flat(circle(149, 132, 2.6), c.yellow),
    flat(circle(162, 129, 2.6), c.yellow),
    flat(circle(140, 156, 2.4), c.yellow),
    // "sleep": Z z z
    ...(mood === 'sleep'
      ? [line('M171,13 h11 l-11,12 h11', 4.5), line('M188,2 h7 l-7,8 h7', 3.5)]
      : []),
    // "thinking" bubbles
    ...(mood === 'thinking' ? [fill(circle(186, 30, 5), c.white, 3), fill(circle(191, 14, 6), c.white, 3)] : []),
  ];
}

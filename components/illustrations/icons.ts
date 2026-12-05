// Small drawings for buttons and badges, in the same flat style as the pictures.
// They replace emojis, which look different (or show as boxes) on old phones.
// TINT parts take the color the button asks for (e.g. white arrows).
import { art as c } from '@/theme/colors';
import { pictureArt } from './pictures';
import { blob, circle, ellipse, fill, flat, line, poly, rotate, rrect, shine, star, TINT, tube, type Point, type Shape } from './shapes';

const arrowRight: Point[] = [[12, 38], [50, 38], [50, 18], [88, 50], [50, 82], [50, 62], [12, 62]];
const mirror = (pts: Point[]): Point[] => pts.map(([x, y]) => [100 - x, y]);
const tilt = (pts: Point[], deg: number) => poly(rotate(pts, 50, 50, deg));

export const iconArt = {
  star: [fill(star(50, 53, 44, 20), c.yellow), shine(40, 38, 4, 7, 30)],

  check: tube('M22,52 L42,72 L80,28', 12, c.green),

  speaker: [
    fill(rrect(12, 36, 22, 28, 5), TINT),
    fill(poly([[30, 38], [56, 16], [56, 84], [30, 62]]), TINT),
    line('M68,36 Q76,50 68,64', 6),
    line('M78,26 Q92,50 78,74', 6),
  ],

  arrowLeft: [fill(poly(mirror(arrowRight)), TINT, 5)],
  arrowRight: [fill(poly(arrowRight), TINT, 5)],

  home: [
    fill(rrect(22, 46, 56, 42, 4), c.cream),
    fill(poly([[10, 52], [50, 14], [90, 52]]), c.red),
    fill(rrect(42, 62, 16, 26, 3), c.brown),
    fill(rrect(28, 56, 10, 10, 2), c.blueLight, 3),
    fill(rrect(62, 56, 10, 10, 2), c.blueLight, 3),
  ],

  again: [
    ...tube('M50,26 A24,24 0 1,1 26,50', 10, c.green),
    fill(poly([[12, 54], [40, 54], [26, 32]]), c.green),
  ],

  // "Ciyaar" (play): a game controller
  play: [
    fill(
      'M24,32 L76,32 C90,32 97,48 95,62 C93,76 82,80 74,72 L66,64 L34,64 L26,72 C18,80 7,76 5,62 C3,48 10,32 24,32 Z',
      c.purple,
    ),
    flat(rrect(19, 45, 18, 6, 2), c.white),
    flat(rrect(25, 39, 6, 18, 2), c.white),
    fill(circle(70, 42, 5), c.red, 3),
    fill(circle(80, 52, 5), c.yellow, 3),
    fill(circle(60, 52, 5), c.blue, 3),
  ],

  // "Isku dar" (put together): a puzzle piece
  puzzle: [...blob([rrect(20, 32, 50, 50, 8), circle(45, 26, 10), circle(76, 57, 10)], c.blue), shine(30, 44, 3.5, 6, 20)],

  // "Rinji" (paint): a paintbrush
  brush: [
    ...tube('M84,16 L52,48', 10, c.yellow),
    fill(tilt([[36, 44], [52, 44], [52, 56], [36, 56]], 135), c.grayLight),
    fill('M40,52 C30,50 18,58 16,72 C15,80 12,84 8,86 C24,90 44,84 46,66 C47,60 46,56 40,52 Z', c.red),
  ],

  // "Tirtir" (erase): an eraser
  eraser: [
    fill(tilt([[14, 36], [44, 36], [44, 64], [14, 64]], -30), c.blue),
    fill(tilt([[44, 36], [86, 36], [86, 64], [44, 64]], -30), c.pink),
    flat(circle(20, 84, 3), c.grayLight),
    flat(circle(32, 88, 2.5), c.grayLight),
    flat(circle(10, 76, 2), c.grayLight),
  ],

  // "Sawir kale" (another picture): a framed picture with a sun and hills
  picture: [
    fill(rrect(10, 18, 80, 64, 8), c.blueLight),
    fill('M14,72 Q34,48 54,66 Q68,52 86,68 L86,78 L14,78 Z', c.green, 3),
    fill(circle(68, 36, 8), c.yellow, 3),
    line(rrect(10, 18, 80, 64, 8), 5),
  ],

  // the counting hint: a finger pointing up ("tap here")
  hand: [
    fill(ellipse(30, 62, 7, 12, -35), c.camelLight),
    ...blob([rrect(38, 10, 16, 50, 8), rrect(32, 44, 40, 42, 13)], c.camelLight),
    line('M56,50 L56,58', 3),
    line('M64,52 L64,58', 3),
  ],

  // "Hambalyo!": a party popper with confetti
  party: [
    fill(poly([[12, 90], [32, 44], [58, 70]]), c.purple),
    line('M20,72 L40,80', 4, c.yellow),
    line('M26,58 L48,68', 4, c.yellow),
    line('M42,40 Q48,26 40,14', 4, c.pinkDark),
    line('M62,58 Q76,52 88,60', 4, c.blue),
    flat(rrect(56, 20, 7, 7, 1.5), c.yellow),
    flat(rrect(76, 34, 7, 7, 1.5), c.red),
    flat(circle(66, 42, 4), c.green),
    flat(circle(84, 16, 4), c.blue),
    flat(star(54, 8, 5, 2), c.orange),
    flat(circle(86, 78, 3.5), c.yellow),
  ],

  // Home card: Geelo's village (the traditional house)
  village: pictureArt.aqal,

  // Sheekooyin (stories): an open book
  book: [
    fill('M50,28 C40,20 22,18 8,22 L8,80 C22,76 40,78 50,86 Z', c.white),
    fill('M50,28 C60,20 78,18 92,22 L92,80 C78,76 60,78 50,86 Z', c.white),
    line('M16,36 C26,34 36,35 42,38', 3, c.blue),
    line('M16,48 C26,46 36,47 42,50', 3, c.blue),
    line('M16,60 C26,58 36,59 42,62', 3, c.blue),
    line('M58,38 C64,35 74,34 84,36', 3, c.red),
    line('M58,50 C64,47 74,46 84,48', 3, c.red),
    line('M58,62 C64,59 74,58 84,60', 3, c.red),
    fill('M8,80 C22,76 40,78 50,86 C60,78 78,76 92,80 L92,88 C78,84 60,86 50,94 C40,86 22,84 8,88 Z', c.orange, 3),
  ],

  // The parent area button
  lock: [
    ...tube('M34,48 L34,32 C34,12 66,12 66,32 L66,48', 8, c.grayLight),
    fill(rrect(20, 44, 60, 46, 10), c.yellow),
    flat(circle(50, 62, 6), c.outline),
    flat(rrect(47, 62, 6, 14, 3), c.outline),
  ],

  // Home card: Xarfaha — two letter blocks, "A" and "B"
  letters: [
    fill(rrect(6, 40, 44, 44, 9), c.orange),
    line('M16,74 L28,50 L40,74 M21,65 L35,65', 6, c.white),
    fill(rrect(50, 16, 44, 44, 9), c.blue),
    line('M63,26 L63,50 M63,26 L72,26 Q81,26 81,32 Q81,38 72,38 L63,38 M72,38 Q83,38 83,44 Q83,50 72,50 L63,50', 6, c.white),
  ],

  // Home card: Tirinta — an abacus
  abacus: [
    fill(rrect(8, 14, 84, 72, 10), c.brown),
    flat(rrect(16, 22, 68, 56, 6), c.cream),
    line('M16,36 L84,36', 3, c.grayDark),
    line('M16,50 L84,50', 3, c.grayDark),
    line('M16,64 L84,64', 3, c.grayDark),
    ...[26, 38, 50].map((x) => fill(ellipse(x, 36, 6, 6.5), c.red, 3)),
    ...[26, 38].map((x) => fill(ellipse(x, 50, 6, 6.5), c.yellow, 3)),
    ...[26, 38, 50, 62].map((x) => fill(ellipse(x, 64, 6, 6.5), c.blue, 3)),
  ],

  // Home card: Midabada — a paint palette
  palette: [
    fill(
      'M50,12 C78,12 94,32 92,52 C90,70 74,72 66,70 C58,68 56,76 60,82 C64,90 56,92 46,90 C22,86 6,70 8,48 C10,26 28,12 50,12 Z',
      c.camelLight,
    ),
    fill(circle(30, 38, 8), c.red, 3),
    fill(circle(50, 26, 8), c.yellow, 3),
    fill(circle(72, 34, 8), c.blue, 3),
    fill(circle(24, 60, 8), c.green, 3),
    fill(circle(42, 72, 7), c.purple, 3),
  ],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof iconArt;

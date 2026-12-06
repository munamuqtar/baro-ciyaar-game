// Every picture in the app (letter words, counting animals, color objects),
// all in the same flat style. Each one is drawn on a 100 × 100 grid.
// Shapes listed later are drawn on top.
import type { IllustrationName } from '@/data/types';
import { art as c } from '@/theme/colors';
import {
  blob,
  circle,
  ellipse,
  eye,
  fill,
  flat,
  line,
  poly,
  rotate,
  rrect,
  shine,
  star,
  tube,
  type Point,
  type Shape,
} from './shapes';
import { animalPictures } from './pictures-animals';

// ---- Reusable parts ---------------------------------------------------------

// A side-view four-legged animal body: legs first (behind), then the body.
const legs = (xs: number[], top: number, bottom: number, color: string, width = 7): Shape[] =>
  xs.flatMap((x) => tube(`M${x},${top} L${x},${bottom}`, width, color));

// Head-and-shoulders of a person (hooyo, aabbe, oday).
const shoulders = (color: string): Shape => fill('M14,100 C14,78 30,70 50,70 C70,70 86,78 86,100 Z', color);

const smile = (cx: number, cy: number, w = 6): Shape => line(`M${cx - w},${cy} Q${cx},${cy + w * 0.8} ${cx + w},${cy}`, 3);

const cheeks = (y: number, dx: number, cx = 50): Shape[] => [
  flat(ellipse(cx - dx, y, 4, 2.6), c.pinkDark, 0.35),
  flat(ellipse(cx + dx, y, 4, 2.6), c.pinkDark, 0.35),
];

// ---- The camel (also drawn small for counting) ------------------------------

const camel: Shape[] = [
  ...tube('M16,52 Q10,58 11,68', 3, c.camelDark), // tail
  ...legs([26, 36, 60, 70], 62, 90, c.camel),
  ...[26, 36, 60, 70].map((x) => flat(rrect(x - 4.5, 87, 9, 5, 2), c.hoof)),
  fill('M14,58 C13,46 20,42 27,42 C28,22 52,20 56,40 C64,40 74,44 76,54 C77,64 70,68 62,68 L28,68 C20,68 15,66 14,58 Z', c.camel),
  flat(ellipse(41, 31, 8, 4, -20), c.camelLight, 0.9), // shine on the hump
  fill('M66,56 C74,50 76,38 74,26 L86,24 C90,40 86,56 76,64 Z', c.camel), // neck
  fill(ellipse(84, 22, 12, 9, 8), c.camel), // head
  fill(ellipse(77, 13, 3, 5.5, -25), c.camelDark, 3), // ear
  flat(ellipse(92, 25, 5, 4), c.camelLight),
  ...eye(84, 19, 2.6),
  line('M90,28 Q93,29 95,27', 2.5),
];

// ---- The pictures -----------------------------------------------------------

const pencil = (): Shape[] => {
  // drawn lying flat, then tilted
  const tilt = (pts: Point[]) => poly(rotate(pts, 50, 50, -40));
  return [
    fill(tilt([[10, 42], [22, 42], [22, 58], [10, 58]]), c.pink),
    fill(tilt([[22, 42], [30, 42], [30, 58], [22, 58]]), c.grayLight),
    fill(tilt([[30, 42], [72, 42], [72, 58], [30, 58]]), c.yellow),
    flat(tilt([[30, 47.5], [72, 47.5], [72, 52.5], [30, 52.5]]), c.yellowDark),
    fill(tilt([[72, 42], [90, 50], [72, 58]]), c.camelLight),
    fill(tilt([[84, 47.3], [90, 50], [84, 52.7]]), c.outline, 3),
  ];
};

// One flower: 5 round petals and a yellow middle, on a stem.
const flower = (cx: number, cy: number, color: string): Shape[] => [
  ...tube(`M${cx},${cy} L${cx},94`, 4, c.green),
  ...blob(
    [0, 1, 2, 3, 4].map((i) => {
      const a = ((-90 + i * 72) * Math.PI) / 180;
      return circle(cx + 8 * Math.cos(a), cy + 8 * Math.sin(a), 7);
    }),
    color,
  ),
  fill(circle(cx, cy, 5), c.yellow, 3),
];

// A soft yellow glow behind the body part a picture is about.
const glow = (cx: number, cy: number, rx: number, ry: number): Shape[] => [
  flat(ellipse(cx, cy, rx + 6, ry + 6), c.yellow, 0.35),
  flat(ellipse(cx, cy, rx, ry), c.yellow, 0.55),
];

// A child's face (front), used by the body pictures.
const childFace = (cx: number, cy: number, r: number): Shape[] => [
  fill(circle(cx - r * 0.98, cy + r * 0.05, r * 0.2), c.skin, 3),
  fill(circle(cx + r * 0.98, cy + r * 0.05, r * 0.2), c.skin, 3),
  fill(circle(cx, cy, r), c.skin),
  ...eye(cx - r * 0.35, cy, r * 0.12),
  ...eye(cx + r * 0.35, cy, r * 0.12),
  smile(cx, cy + r * 0.42, r * 0.25),
];

export const pictureArt: Record<IllustrationName, Shape[]> = {
  bisad: [
    ...tube('M70,84 Q92,82 86,60', 7, c.orange), // tail
    fill(ellipse(50, 72, 23, 19), c.orange),
    fill(ellipse(42, 90, 6.5, 4), c.orange, 3),
    fill(ellipse(58, 90, 6.5, 4), c.orange, 3),
    fill(poly([[28, 38], [30, 12], [47, 25]]), c.orange),
    fill(poly([[72, 38], [70, 12], [53, 25]]), c.orange),
    flat(poly([[32, 32], [33, 19], [42, 26]]), c.pink),
    flat(poly([[68, 32], [67, 19], [58, 26]]), c.pink),
    fill(ellipse(50, 42, 25, 21), c.orange),
    line('M50,22 L50,28', 3, c.orangeDark),
    line('M43,23 L44,28', 3, c.orangeDark),
    line('M57,23 L56,28', 3, c.orangeDark),
    ...eye(41, 40, 3.8),
    ...eye(59, 40, 3.8),
    flat(poly([[46, 47], [54, 47], [50, 51.5]]), c.pinkDark),
    line('M50,51 Q47,56 43,54', 2.5),
    line('M50,51 Q53,56 57,54', 2.5),
    line('M34,47 L20,45', 2),
    line('M34,51 L21,54', 2),
    line('M66,47 L80,45', 2),
    line('M66,51 L79,54', 2),
  ],

  tufaax: [
    ...tube('M50,30 Q50,20 55,12', 4, c.brown),
    fill('M55,21 Q66,8 80,13 Q70,27 55,21 Z', c.green),
    fill('M50,30 C35,20 14,28 15,52 C16,76 34,92 50,86 C66,92 84,76 85,52 C86,28 65,20 50,30 Z', c.red),
    shine(31, 46, 5, 10, 20),
  ],

  jiir: [
    ...tube('M82,72 Q98,76 92,88 Q86,96 74,92', 3, c.pink),
    fill(ellipse(58, 68, 27, 19), c.gray),
    fill(ellipse(52, 86, 6, 3.5), c.pink, 3),
    fill(ellipse(68, 86, 6, 3.5), c.pink, 3),
    fill(circle(39, 40, 13), c.gray),
    flat(circle(39, 40, 8), c.pink),
    fill('M14,60 C16,46 26,40 36,44 C46,48 48,62 42,70 C34,74 18,72 14,60 Z', c.gray),
    ...eye(30, 54, 3.2),
    fill(circle(14, 61, 3.5), c.pinkDark, 2.5),
    line('M20,64 L8,68', 2),
    line('M21,67 L11,74', 2),
  ],

  xidig: [fill(star(50, 54, 42, 19), c.yellow), shine(40, 40, 4, 7, 30)],

  khudaar: [
    // a basket full of vegetables: cabbage, carrot, onion, tomato
    ...blob([circle(30, 46, 15), circle(22, 52, 9), circle(38, 40, 9)], c.greenLight),
    line('M30,34 Q24,46 30,58', 2.5, c.greenDark),
    line('M36,36 Q34,48 40,56', 2.5, c.greenDark),
    ...tube('M64,34 Q58,22 56,12', 3, c.green),
    ...tube('M64,34 Q66,20 70,10', 3, c.green),
    ...tube('M64,34 Q72,24 78,20', 3, c.green),
    fill('M57,58 Q58,38 64,33 Q71,38 72,58 Z', c.orange),
    line('M60,44 L65,44', 2.5),
    fill('M82,58 C70,58 70,44 80,38 L82,30 L84,38 C94,44 94,58 82,58 Z', c.purple),
    line('M82,40 Q78,48 80,56', 2, c.white),
    fill(circle(48, 50, 11), c.red),
    fill(star(48, 40, 6, 2.5), c.green, 2.5),
    fill('M16,60 L84,60 L76,92 L24,92 Z', c.tan),
    line('M20,72 L80,72', 3, c.brown),
    line('M22,82 L78,82', 3, c.brown),
    line('M38,62 L40,90', 3, c.brown),
    line('M62,62 L60,90', 3, c.brown),
    fill(rrect(10, 54, 80, 10, 5), c.brown),
  ],

  digaag: [
    fill(ellipse(22, 44, 8, 14, -30), c.cream),
    fill(ellipse(28, 40, 7, 13, -5), c.cream),
    ...legs([44, 56], 82, 93, c.orange, 3),
    line('M40,95 L48,95', 3),
    line('M52,95 L60,95', 3),
    fill(ellipse(50, 62, 30, 23), c.cream),
    fill(circle(66, 20, 5), c.red, 3),
    fill(circle(73, 18, 5.5), c.red, 3),
    fill(circle(80, 22, 5), c.red, 3),
    fill(circle(73, 36, 14), c.cream),
    fill(poly([[85, 33], [96, 38], [85, 43]]), c.orange, 3),
    fill(ellipse(84, 49, 3.5, 5), c.red, 3),
    ...eye(76, 32, 2.8),
    fill(ellipse(46, 64, 15, 10, -15), c.grayLight, 3),
  ],

  rah: [
    fill(ellipse(28, 88, 11, 5), c.greenDark, 3),
    fill(ellipse(72, 88, 11, 5), c.greenDark, 3),
    fill(ellipse(50, 70, 30, 20), c.green),
    flat(ellipse(50, 75, 16, 11), c.greenLight),
    fill(circle(33, 32, 11), c.green),
    fill(circle(67, 32, 11), c.green),
    fill(ellipse(50, 50, 32, 19), c.green),
    flat(circle(33, 32, 7.5), c.white),
    flat(circle(67, 32, 7.5), c.white),
    ...eye(34, 32, 3.8),
    ...eye(66, 32, 3.8),
    line('M33,55 Q50,66 67,55', 3.5),
    ...cheeks(52, 24),
  ],

  saacad: [
    // an alarm clock
    ...tube('M30,84 L24,93', 4, c.redDark),
    ...tube('M70,84 L76,93', 4, c.redDark),
    fill(ellipse(26, 24, 12, 8, -38), c.yellow),
    fill(ellipse(74, 24, 12, 8, 38), c.yellow),
    line('M50,20 L50,12', 4),
    fill(circle(50, 10, 4), c.yellow, 3),
    fill(circle(50, 56, 35), c.red),
    fill(circle(50, 56, 26), c.white),
    line('M50,34 L50,38', 3),
    line('M50,74 L50,78', 3),
    line('M28,56 L32,56', 3),
    line('M68,56 L72,56', 3),
    line('M50,56 L50,41', 4),
    line('M50,56 L62,62', 4),
    flat(circle(50, 56, 3.5), c.outline),
    shine(30, 40, 3, 6, 40),
  ],

  shimbir: [
    fill(poly([[28, 52], [8, 42], [12, 64]]), c.blueDark),
    ...legs([44, 56], 78, 92, c.orange, 3),
    fill(circle(50, 56, 25), c.blue),
    flat(ellipse(56, 64, 15, 12), c.blueLight),
    fill(ellipse(42, 58, 13, 8, -20), c.blueDark),
    fill(poly([[72, 46], [86, 51], [72, 56]]), c.orange, 3),
    ...eye(62, 44, 3.8),
  ],

  dheg: [
    // an ear, listening (little sound waves next to it)
    fill(
      'M30,34 C30,14 50,6 64,10 C80,15 86,32 80,48 C76,58 66,62 63,72 C60,84 52,92 42,90 C34,88 32,80 36,74 L28,66 C24,56 30,46 30,34 Z',
      c.tan,
    ),
    line('M44,36 C46,22 66,22 68,36 C69,48 58,50 56,60', 4, c.brownDark),
    line('M48,48 C54,46 57,54 52,58', 3.5, c.brownDark),
    shine(46, 20, 6, 3, -25),
    line('M84,64 Q90,70 86,78', 3.5, c.blue),
    line('M90,56 Q100,70 92,86', 3.5, c.blue),
  ],

  caano: [
    fill('M27,20 L73,20 L66,90 L34,90 Z', c.blueLight),
    flat('M30.4,36 L69.6,36 L66,88 L34,88 Z', c.white),
    line('M27,20 L73,20 L66,90 L34,90 Z'),
    line('M30.4,36 Q50,40 69.6,36', 3),
    flat(rrect(36, 44, 5, 34, 2.5), c.blueLight, 0.9),
  ],

  geel: camel,

  faras: [
    ...tube('M22,46 Q10,58 14,76', 7, c.brownDark), // tail
    ...legs([28, 38, 60, 70], 58, 90, c.brown),
    ...[28, 38, 60, 70].map((x) => flat(rrect(x - 4.5, 87, 9, 5, 2), c.brownDark)),
    fill(ellipse(48, 52, 28, 14), c.brown),
    fill('M62,48 L68,22 L82,24 L78,56 Z', c.brown), // neck
    fill(ellipse(84, 30, 15, 8.5, 40), c.brown), // head
    fill(poly([[70, 20], [72, 8], [78, 18]]), c.brown, 3), // ear
    ...tube('M70,18 Q62,30 61,44', 5, c.brownDark), // mane
    ...eye(78, 24, 2.6),
    flat(circle(92, 38, 1.8), c.outline),
  ],

  qalin: pencil(),

  kubad: [
    fill('M50,16 A34,34 0 0,0 50,84 Q30,50 50,16 Z', c.red),
    fill('M50,16 Q30,50 50,84 Q70,50 50,16 Z', c.yellow),
    fill('M50,16 A34,34 0 0,1 50,84 Q70,50 50,16 Z', c.blue),
    line(circle(50, 50, 34)),
    shine(34, 34, 4, 7, 40),
  ],

  libaax: [
    ...blob(
      [
        circle(50, 50, 33),
        ...Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return circle(50 + 33 * Math.cos(a), 50 + 33 * Math.sin(a), 10);
        }),
      ],
      c.orangeDark,
    ),
    fill(circle(33, 32, 7), c.yellowDark),
    fill(circle(67, 32, 7), c.yellowDark),
    fill(circle(50, 52, 24), c.yellow),
    ...eye(41, 47, 3.5),
    ...eye(59, 47, 3.5),
    flat(ellipse(50, 63, 11, 8), c.cream),
    fill(ellipse(50, 57, 5, 3.5), c.brownDark, 2.5),
    line('M50,60 L50,64 Q46,68 42,66', 2.5),
    line('M50,64 Q54,68 58,66', 2.5),
  ],

  moos: [
    fill('M18,28 C20,62 46,84 82,76 C88,75 89,69 84,68 C56,68 36,52 30,26 C29,22 18,22 18,28 Z', c.yellow),
    line('M24,30 C28,56 50,72 78,72', 2.5, c.yellowDark),
    fill(rrect(18, 18, 10, 9, 2), c.brown, 3),
    flat(circle(86, 72, 2.5), c.brownDark),
  ],

  nal: [
    line('M50,4 L50,9', 3.5, c.yellowDark),
    line('M18,16 L22,20', 3.5, c.yellowDark),
    line('M82,16 L78,20', 3.5, c.yellowDark),
    line('M8,42 L13,42', 3.5, c.yellowDark),
    line('M92,42 L87,42', 3.5, c.yellowDark),
    fill('M50,14 C32,14 22,28 24,42 C26,54 35,58 37,68 L63,68 C65,58 74,54 76,42 C78,28 68,14 50,14 Z', c.yellow),
    line('M42,58 L46,44 L50,52 L54,44 L58,58', 2.5, c.orangeDark),
    shine(36, 32, 4, 8, 25),
    fill(rrect(36, 68, 28, 8, 3), c.grayLight, 3),
    fill(rrect(38, 76, 24, 8, 3), c.gray, 3),
    fill(rrect(44, 84, 12, 6, 3), c.grayDark, 3),
  ],

  wan: [
    ...legs([32, 42, 56, 66], 66, 90, c.grayDark, 6),
    ...blob(
      [
        circle(48, 56, 20),
        circle(30, 52, 12),
        circle(40, 40, 12),
        circle(56, 38, 12),
        circle(68, 50, 12),
        circle(62, 66, 12),
        circle(44, 70, 12),
        circle(28, 64, 11),
      ],
      c.white,
    ),
    fill(ellipse(78, 48, 11, 14, -10), c.grayDark),
    ...eye(82, 44, 2.8),
    ...tube('M72,40 C60,32 58,56 70,54 C76,52 74,46 70,47', 5, c.tan), // curly horn
    flat(ellipse(84, 58, 4, 2.5), c.pink, 0.8),
  ],

  hooyo: [
    fill('M24,50 C22,72 34,82 50,82 C66,82 78,72 76,50 Z', c.pinkDark), // scarf (garbasaar)
    shoulders(c.purple),
    fill(ellipse(50, 42, 27, 29), c.pinkDark),
    fill(ellipse(50, 47, 15, 17), c.skin),
    flat(circle(44, 45, 2.4), c.outline),
    flat(circle(56, 45, 2.4), c.outline),
    smile(50, 53, 5),
    ...cheeks(51, 9),
    flat(circle(31, 30, 2.5), c.yellow), // pattern on the scarf
    flat(circle(69, 30, 2.5), c.yellow),
    flat(circle(50, 17, 2.5), c.yellow),
  ],

  yaxaas: [
    ...tube('M34,66 L30,80', 7, c.greenDark),
    ...tube('M62,66 L60,80', 7, c.greenDark),
    fill('M4,56 C18,62 28,48 46,48 L70,48 C80,46 88,48 95,53 C97,57 95,61 88,61 L70,63 C60,71 40,71 30,67 C18,65 10,63 4,56 Z', c.green),
    flat('M32,64 C44,68 58,68 68,62 L66,60 C56,64 44,64 32,62 Z', c.greenLight),
    line('M26,50 L30,44 L34,49 L38,43 L42,48 L46,43 L50,48', 3, c.greenDark),
    fill(circle(72, 44, 6.5), c.green),
    flat(circle(72, 44, 4), c.white),
    flat(circle(73, 44, 2.2), c.outline),
    line('M74,56 L92,56', 2.5),
    flat(poly([[79, 56], [81, 59.5], [83, 56]]), c.white),
    flat(poly([[85, 56], [87, 59.5], [89, 56]]), c.white),
    flat(circle(92, 51, 1.6), c.outline),
  ],

  aabbe: [
    shoulders(c.blue),
    fill(poly([[42, 70], [50, 80], [58, 70]]), c.white, 3), // collar
    fill(circle(32, 46, 5), c.skin, 3),
    fill(circle(68, 46, 5), c.skin, 3),
    fill(ellipse(50, 45, 18, 21), c.skin),
    fill('M31,44 C30,20 70,20 69,44 C64,32 36,32 31,44 Z', c.hair), // hair
    fill('M33,50 C35,70 65,70 67,50 C62,60 38,60 33,50 Z', c.hair), // beard
    flat(circle(43, 44, 2.4), c.outline),
    flat(circle(57, 44, 2.4), c.outline),
    smile(50, 54, 5),
  ],

  eey: [
    fill(ellipse(50, 86, 22, 12), c.tan),
    fill(circle(50, 46, 25), c.tan),
    flat(ellipse(59, 40, 8, 7), c.brown, 0.5), // spot around one eye
    fill(ellipse(26, 46, 9, 18, 18), c.brown),
    fill(ellipse(74, 46, 9, 18, -18), c.brown),
    ...eye(41, 41, 3.6),
    ...eye(59, 41, 3.6),
    flat(ellipse(50, 59, 13, 10), c.cream),
    fill(ellipse(50, 53, 6, 4.5), c.outline, 2),
    line('M50,57 L50,61 Q46,65 42,62', 2.5),
    line('M50,61 Q54,65 58,62', 2.5),
  ],

  ilig: [
    fill(
      'M30,20 C40,14 46,20 50,22 C54,20 60,14 70,20 C82,28 78,48 74,58 C70,68 70,86 62,86 C56,86 56,68 50,68 C44,68 44,86 38,86 C30,86 30,68 26,58 C22,48 18,28 30,20 Z',
      c.white,
    ),
    flat(ellipse(35, 34, 4, 8, 20), c.blueLight),
    fill(star(84, 18, 9, 3.5, 4), c.yellow, 2.5),
  ],

  oday: [
    shoulders(c.green),
    fill(circle(32, 46, 5), c.skin, 3),
    fill(circle(68, 46, 5), c.skin, 3),
    fill(ellipse(50, 45, 18, 21), c.skin),
    fill('M32,48 C32,74 50,84 50,84 C50,84 68,74 68,48 C60,58 40,58 32,48 Z', c.white), // white beard
    fill('M33,34 C33,18 67,18 67,34 Z', c.white), // koofiyad (cap)
    flat(circle(42, 28, 2), c.green),
    flat(circle(50, 26, 2), c.red),
    flat(circle(58, 28, 2), c.green),
    line(circle(43, 43, 5.5), 2.5), // glasses
    line(circle(57, 43, 5.5), 2.5),
    line('M48.5,43 L51.5,43', 2.5),
    flat(circle(43, 43, 2), c.outline),
    flat(circle(57, 43, 2), c.outline),
    fill('M42,55 Q50,51 58,55 Q50,58 42,55 Z', c.white, 2.5), // moustache
  ],

  ukun: [
    fill('M50,12 C30,12 20,46 20,62 C20,80 34,90 50,90 C66,90 80,80 80,62 C80,46 70,12 50,12 Z', c.cream),
    shine(37, 40, 5, 10, 20),
  ],

  ri: [
    // a white goat with a brown head
    ...tube('M20,48 L13,38', 3, c.white), // tail
    ...legs([28, 38, 58, 68], 60, 90, c.white, 6),
    ...[28, 38, 58, 68].map((x) => flat(rrect(x - 4, 87, 8, 5, 2), c.grayDark)),
    fill(ellipse(46, 54, 28, 15), c.white),
    fill('M60,50 L68,32 L80,34 L74,60 Z', c.white), // neck
    ...tube('M72,28 Q68,14 56,12', 4, c.grayDark), // horn
    fill(ellipse(66, 34, 8, 4, 25), c.brownDark, 3), // ear
    fill(ellipse(79, 35, 13, 9.5, 30), c.brown), // head
    fill('M84,44 L82,56 L89,45 Z', c.white, 2.5), // beard
    ...eye(78, 31, 2.8),
    flat(circle(88, 42, 1.6), c.outline),
  ],

  biyo: [
    fill('M50,10 C50,10 22,46 22,62 C22,78 34,90 50,90 C66,90 78,78 78,62 C78,46 50,10 50,10 Z', c.blue),
    shine(37, 62, 5, 10, 15),
  ],

  geed: [
    fill(rrect(43, 54, 14, 38, 4), c.brown),
    line('M50,74 L58,66', 3),
    ...blob(
      [circle(50, 40, 22), circle(30, 46, 14), circle(70, 46, 14), circle(38, 26, 14), circle(62, 26, 14), circle(50, 18, 13)],
      c.green,
    ),
    flat(circle(38, 26, 6), c.greenLight, 0.8),
    flat(circle(64, 44, 3.5), c.red),
    flat(circle(44, 48, 3.5), c.red),
    flat(circle(56, 28, 3.5), c.red),
  ],

  habeen: [
    fill(circle(50, 50, 42), c.navy),
    fill('M56,20 A28,28 0 1,0 80,62 A22,22 0 1,1 56,20 Z', c.yellow, 3),
    flat(star(28, 30, 6, 2.5), c.yellow),
    flat(star(72, 26, 4, 1.8), c.yellow),
    flat(star(30, 70, 4.5, 2), c.yellow),
    flat(circle(48, 82, 1.8), c.yellow),
    flat(circle(18, 52, 1.8), c.yellow),
  ],

  aqal: [
    // the traditional Somali house: a dome of woven mats
    flat(ellipse(50, 88, 44, 5), c.outline, 0.15),
    fill('M8,86 C8,40 28,22 50,22 C72,22 92,40 92,86 Z', c.camelLight),
    line('M14,62 Q50,46 86,62', 3, c.brown),
    line('M10,76 Q50,62 90,76', 3, c.brown),
    line('M22,42 Q50,30 78,42', 3, c.red),
    line('M12,70 Q50,55 88,70', 3, c.blue),
    fill('M40,86 L40,64 Q50,54 60,64 L60,86 Z', c.brownDark),
  ],

  ceel: [
    // a water well
    ...tube('M28,56 L28,20', 5, c.brown),
    ...tube('M72,56 L72,20', 5, c.brown),
    fill(poly([[16, 24], [50, 6], [84, 24]]), c.red),
    line('M28,30 L72,30', 4),
    line('M50,30 L50,44', 2.5),
    fill(rrect(44, 42, 12, 10, 2), c.blue, 3),
    fill(rrect(22, 56, 56, 32, 5), c.gray),
    line('M22,68 L78,68', 3),
    line('M22,78 L78,78', 3),
    line('M40,56 L40,68 M60,56 L60,68 M32,68 L32,78 M50,68 L50,78 M68,68 L68,78 M40,78 L40,88 M60,78 L60,88', 3),
    fill(ellipse(50, 56, 28, 6), c.grayDark),
    flat(ellipse(50, 57, 20, 3.5), c.blueDark),
  ],

  ubax: [...flower(26, 50, c.red), ...flower(50, 34, c.pinkDark), ...flower(74, 52, c.purple), fill(ellipse(40, 76, 8, 4, -30), c.green, 3), fill(ellipse(62, 70, 8, 4, 30), c.green, 3)],

  dugsi: [
    // a small school with a flag
    line('M50,24 L50,4', 3.5),
    fill(rrect(50, 4, 20, 13, 2), c.blue, 3),
    flat(star(60, 10.5, 4.5, 2), c.white),
    fill(rrect(12, 46, 76, 44, 4), c.yellowLight),
    fill(poly([[6, 50], [50, 20], [94, 50]]), c.blue),
    fill(circle(50, 38, 6), c.white, 3),
    line('M50,38 L50,34 M50,38 L53,40', 2),
    fill(rrect(42, 64, 16, 26, 3), c.brown),
    fill(rrect(20, 58, 14, 14, 2), c.blueLight, 3),
    fill(rrect(66, 58, 14, 14, 2), c.blueLight, 3),
  ],

  lo: [
    ...tube('M20,46 Q12,56 14,72', 3, c.white),
    fill(ellipse(14, 74, 3, 5), c.hair, 2.5),
    ...legs([28, 38, 60, 70], 58, 88, c.white, 7),
    ...[28, 38, 60, 70].map((x) => flat(rrect(x - 4.5, 85, 9, 6, 2), c.grayDark)),
    fill(ellipse(48, 50, 30, 17), c.white),
    flat(ellipse(36, 46, 9, 7, -20), c.brownDark),
    flat(ellipse(58, 56, 8, 6, 15), c.brownDark),
    fill(ellipse(50, 67, 7, 4), c.pink, 3),
    fill(ellipse(80, 40, 13, 11), c.white),
    flat(ellipse(84, 36, 6, 6), c.brownDark),
    fill(ellipse(88, 50, 10, 7), c.pink),
    flat(circle(85, 50, 1.6), c.outline),
    flat(circle(91, 50, 1.6), c.outline),
    ...tube('M72,31 Q66,24 70,20', 3, c.cream),
    ...tube('M88,30 Q94,23 90,19', 3, c.cream),
    fill(ellipse(68, 36, 7, 3.5, -20), c.white, 3),
    ...eye(78, 38, 2.6),
  ],

  maroodi: [
    ...tube('M14,48 Q8,56 10,64', 3, c.gray),
    ...legs([28, 42, 58, 70], 60, 86, c.gray, 11),
    ...[28, 42, 58, 70].map((x) => flat(rrect(x - 6.5, 84, 13, 5, 2), c.grayLight)),
    fill(ellipse(46, 50, 33, 22), c.gray),
    ...tube('M84,52 Q90,72 80,80 Q74,82 74,76', 8, c.gray),
    fill(ellipse(80, 40, 16, 15), c.gray),
    fill('M70,30 C54,26 50,52 64,60 C72,62 74,50 72,40 Z', c.grayLight),
    fill('M86,56 Q92,58 94,54 L90,52 Z', c.white, 2.5),
    ...eye(84, 36, 2.8),
  ],

  madax: [...glow(50, 46, 34, 34), fill('M24,40 C22,14 78,14 76,40 C70,28 30,28 24,40 Z', c.hair), ...childFace(50, 48, 26), fill(rrect(36, 76, 28, 20, 8), c.blue)],

  indho: [
    fill(rrect(8, 26, 84, 48, 22), c.skin),
    line('M18,36 Q30,28 42,36', 4, c.hair),
    line('M58,36 Q70,28 82,36', 4, c.hair),
    fill('M16,52 Q30,38 44,52 Q30,64 16,52 Z', c.white, 3),
    fill('M56,52 Q70,38 84,52 Q70,64 56,52 Z', c.white, 3),
    flat(circle(30, 52, 6.5), c.brown),
    flat(circle(70, 52, 6.5), c.brown),
    flat(circle(30, 52, 3.5), c.outline),
    flat(circle(70, 52, 3.5), c.outline),
    flat(circle(32, 50, 1.6), c.white),
    flat(circle(72, 50, 1.6), c.white),
  ],

  san: [
    fill(ellipse(50, 50, 38, 42), c.skin),
    flat(circle(50, 52, 18), c.yellow, 0.45),
    fill('M44,26 C44,42 34,52 36,60 C38,68 62,68 64,60 C66,52 56,42 56,26 Z', c.tan),
    flat(ellipse(43, 60, 3.5, 2.5), c.brownDark),
    flat(ellipse(57, 60, 3.5, 2.5), c.brownDark),
    shine(52, 40, 2, 5),
  ],

  af: [
    fill(ellipse(50, 50, 40, 36), c.skin),
    fill('M24,44 Q50,34 76,44 Q72,76 50,78 Q28,76 24,44 Z', c.redDark),
    fill('M30,46 Q50,40 70,46 L68,54 Q50,50 32,54 Z', c.white, 2.5),
    flat(ellipse(50, 68, 12, 6), c.pinkDark),
    line('M24,44 Q50,34 76,44', 4),
    ...cheeks(40, 34),
  ],

  gacan: [
    ...glow(50, 56, 34, 36),
    fill(
      'M30,92 L30,58 Q20,46 14,40 Q10,34 16,32 Q22,30 28,40 L32,44 L32,18 Q32,12 37,12 Q42,12 42,18 L42,40 L44,12 Q44,6 49,6 Q54,6 54,12 L54,40 L56,16 Q56,10 61,10 Q66,10 66,16 L66,42 L68,24 Q68,18 73,18 Q78,18 78,24 L76,62 Q74,84 64,92 Z',
      c.skin,
    ),
    line('M42,40 L42,52', 2.5),
    line('M54,40 L54,52', 2.5),
    line('M66,42 L66,52', 2.5),
  ],

  cag: [
    ...glow(50, 56, 36, 30),
    fill('M20,72 C16,56 28,46 40,48 L74,52 C86,52 92,60 90,70 C88,80 78,82 66,80 L32,80 C24,80 21,78 20,72 Z', c.skin),
    fill(circle(80, 48, 6.5), c.skin, 3),
    fill(circle(70, 44, 5.5), c.skin, 3),
    fill(circle(61, 43, 5), c.skin, 3),
    fill(circle(53, 43, 4.5), c.skin, 3),
    fill(circle(46, 44, 4), c.skin, 3),
  ],

  timo: [
    ...glow(50, 34, 40, 26),
    ...childFace(50, 54, 24),
    ...blob([circle(50, 30, 18), circle(32, 36, 12), circle(68, 36, 12), circle(38, 22, 11), circle(62, 22, 11), circle(26, 48, 8), circle(74, 48, 8)], c.hair),
    fill(rrect(38, 80, 24, 16, 7), c.green),
  ],

  calool: [
    fill(circle(50, 18, 14), c.skin),
    flat('M36,14 C36,2 64,2 64,14 C58,8 42,8 36,14 Z', c.hair),
    ...eye(45, 18, 2),
    ...eye(55, 18, 2),
    smile(50, 24, 4),
    ...tube('M32,40 L20,58', 6, c.skin),
    ...tube('M68,40 L80,58', 6, c.skin),
    ...glow(50, 60, 20, 18),
    fill('M32,36 C28,56 30,76 50,78 C70,76 72,56 68,36 Q50,30 32,36 Z', c.skin),
    fill('M32,36 Q50,30 68,36 L68,46 Q50,42 32,46 Z', c.orange),
    flat(circle(50, 62, 2.2), c.brownDark),
    fill(rrect(32, 76, 36, 14, 4), c.blue),
    ...tube('M40,90 L40,96', 6, c.skin),
    ...tube('M60,90 L60,96', 6, c.skin),
  ],

  wiil: [
    fill('M18,100 C18,80 30,74 50,74 C70,74 82,80 82,100 Z', c.orange),
    ...childFace(50, 46, 26),
    fill('M24,42 C22,16 78,16 76,42 C72,30 60,24 50,26 C40,24 28,30 24,42 Z', c.hair),
  ],

  gabar: [
    fill('M18,100 C18,80 30,74 50,74 C70,74 82,80 82,100 Z', c.purple),
    fill(ellipse(50, 46, 32, 34), c.orange),
    fill('M26,52 C24,72 36,80 50,80 C64,80 76,72 74,52 Z', c.orange),
    fill(ellipse(50, 50, 20, 22), c.skin),
    ...eye(43, 48, 3),
    ...eye(57, 48, 3),
    smile(50, 58, 5),
    ...cheeks(56, 11),
    flat(circle(32, 30, 2.5), c.yellow),
    flat(circle(68, 30, 2.5), c.yellow),
    flat(circle(50, 18, 2.5), c.yellow),
  ],

  ayeeyo: [
    fill('M24,50 C22,72 34,82 50,82 C66,82 78,72 76,50 Z', c.navy),
    shoulders(c.green),
    fill(ellipse(50, 42, 27, 29), c.navy),
    fill(ellipse(50, 47, 15, 17), c.skin),
    line(circle(43, 45, 5), 2.5),
    line(circle(57, 45, 5), 2.5),
    line('M48,45 L52,45', 2.5),
    flat(circle(43, 45, 1.8), c.outline),
    flat(circle(57, 45, 1.8), c.outline),
    smile(50, 55, 5),
    line('M37,51 Q39,53 38,56', 2),
    line('M63,51 Q61,53 62,56', 2),
    flat(circle(31, 30, 2.5), c.white),
    flat(circle(69, 30, 2.5), c.white),
    flat(circle(50, 17, 2.5), c.white),
  ],

  ilmo: [
    fill(ellipse(50, 62, 34, 30), c.blueLight),
    fill(circle(50, 40, 22), c.skin),
    line('M50,18 Q56,12 52,8', 3, c.hair),
    line('M42,40 Q45,43 48,40', 3),
    line('M52,40 Q55,43 58,40', 3),
    fill(ellipse(50, 50, 3.5, 2.5), c.pink, 2.5),
    ...cheeks(46, 12),
    fill('M18,58 Q50,46 82,58 L82,70 Q50,60 18,70 Z', c.white, 3),
    flat(circle(36, 76, 3), c.yellow),
    flat(circle(50, 80, 3), c.yellow),
    flat(circle(64, 76, 3), c.yellow),
  ],

  // Xayawaanka levels 2–3 (pictures-animals.ts)
  ...animalPictures,
};

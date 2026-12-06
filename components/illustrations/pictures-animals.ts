// Xayawaanka levels 2–3: the new animals, in the same flat style as pictures.ts
// (100 × 100 grid, bright colors, one dark outline). The quiz shows them as dark
// shapes, so each one has a clear outline of its own (long ears, long neck, wings…).
import type { IllustrationName } from '@/data/types';
import { art as c } from '@/theme/colors';
import { circle, ellipse, eye, fill, flat, line, poly, rrect, shine, tube, type Shape } from './shapes';

const legs = (xs: number[], top: number, bottom: number, color: string, width = 7): Shape[] =>
  xs.flatMap((x) => tube(`M${x},${top} L${x},${bottom}`, width, color));

const hooves = (xs: number[], y: number, color: string, w = 9): Shape[] =>
  xs.map((x) => flat(rrect(x - w / 2, y, w, 5, 2), color));

// An eye on a dark face: a white ring so it still shows.
const eyeOnDark = (cx: number, cy: number, r = 2.6): Shape[] => [flat(circle(cx, cy, r + 1.4), c.white), ...eye(cx, cy, r)];

type NewAnimal = Extract<
  IllustrationName,
  | 'dameer'
  | 'ido'
  | 'geri'
  | 'daanyeer'
  | 'shabeel'
  | 'dawaco'
  | 'dhurwaa'
  | 'mas'
  | 'kalluun'
  | 'bakayle'
  | 'gorayo'
  | 'balanbaalis'
  | 'shinni'
  | 'qudhaanjo'
  | 'gorgor'
>;

export const animalPictures: Record<NewAnimal, Shape[]> = {
  // Donkey: grey, very long ears, pale nose, a tuft at the end of the tail.
  dameer: [
    ...tube('M22,50 Q14,60 16,74', 3, c.gray),
    fill(ellipse(16, 76, 3.5, 5), c.grayDark, 2.5),
    ...legs([30, 40, 58, 68], 60, 90, c.gray),
    ...hooves([30, 40, 58, 68], 87, c.grayDark),
    fill(ellipse(48, 54, 26, 14), c.gray),
    flat(ellipse(48, 62, 16, 5), c.grayLight),
    fill('M60,50 L66,32 L80,34 L76,60 Z', c.gray), // neck
    fill(ellipse(68, 16, 4, 12, -12), c.gray, 3), // ears
    fill(ellipse(77, 15, 4, 12, 14), c.gray, 3),
    flat(ellipse(77, 16, 1.8, 8, 14), c.pink),
    fill(ellipse(82, 38, 14, 9, 35), c.gray), // head
    fill(ellipse(89, 47, 7, 5.5, 35), c.grayLight, 3), // nose
    flat(circle(90, 49, 1.4), c.outline),
    ...tube('M66,30 Q62,40 61,48', 4, c.grayDark), // short mane
    ...eye(80, 34, 2.6),
  ],

  // Somali sheep (black head): smooth white body, black head and neck, fat round tail.
  ido: [
    ...legs([32, 42, 56, 66], 62, 90, c.cream, 6),
    ...hooves([32, 42, 56, 66], 87, c.grayDark, 8),
    fill(ellipse(20, 60, 10, 12), c.white), // fat tail
    ...tube('M62,52 L72,36', 14, c.hair), // black neck (behind the body)
    fill(ellipse(46, 54, 28, 16), c.white),
    flat(ellipse(40, 50, 14, 6, -10), c.cream),
    fill(ellipse(70, 40, 8, 3.5, 60), c.hair, 3), // droopy ear
    fill(ellipse(81, 34, 13, 10, 25), c.hair), // black head
    flat(ellipse(90, 40, 3.5, 2.5, 25), c.grayDark),
    ...eyeOnDark(80, 30),
  ],

  // Giraffe: very long neck and legs, brown patches, two little horns.
  geri: [
    ...tube('M16,58 Q10,66 12,74', 2.5, c.yellow),
    fill(ellipse(12, 76, 3, 4.5), c.brownDark, 2.5),
    ...legs([22, 30, 44, 52], 66, 94, c.yellow, 5),
    ...hooves([22, 30, 44, 52], 91, c.brownDark, 7),
    fill(ellipse(37, 60, 23, 12, -10), c.yellow),
    ...tube('M50,56 L72,18', 10, c.yellow), // neck
    ...tube('M48,52 L68,16', 3, c.brownDark), // mane
    ...tube('M76,10 L76,3', 2.5, c.yellowDark), // horns
    ...tube('M82,11 L84,4', 2.5, c.yellowDark),
    flat(circle(76, 3, 2.4), c.brownDark),
    flat(circle(84, 4, 2.4), c.brownDark),
    fill(ellipse(81, 16, 12, 7, 25), c.yellow), // head
    fill(ellipse(70, 13, 5, 2.5, -20), c.yellow, 3), // ear
    ...[
      [28, 56, 4.5],
      [40, 54, 4],
      [36, 64, 4.5],
      [50, 60, 3.5],
      [24, 64, 3],
      [58, 42, 3],
      [64, 32, 2.8],
      [55, 50, 2.6],
    ].map(([x, y, r]) => flat(ellipse(x, y, r, r * 0.8), c.orangeDark)),
    flat(circle(90, 20, 1.4), c.outline),
    ...eye(80, 13, 2.4),
  ],

  // Monkey: sitting, big round ears, pale face, long curly tail.
  daanyeer: [
    ...tube('M64,84 Q92,88 90,64 Q88,50 78,56', 4, c.brown), // tail
    fill(ellipse(50, 72, 19, 20), c.brown),
    flat(ellipse(50, 76, 11, 13), c.tan),
    ...tube('M36,62 Q26,74 36,84', 6, c.brown), // arms
    ...tube('M64,62 Q74,74 64,84', 6, c.brown),
    fill(ellipse(40, 90, 8, 4), c.tan, 3), // feet
    fill(ellipse(60, 90, 8, 4), c.tan, 3),
    fill(circle(28, 36, 9), c.brown),
    fill(circle(72, 36, 9), c.brown),
    flat(circle(28, 36, 5), c.tan),
    flat(circle(72, 36, 5), c.tan),
    fill(circle(50, 36, 19), c.brown),
    fill('M50,30 C44,22 32,26 34,38 C35,48 42,54 50,54 C58,54 65,48 66,38 C68,26 56,22 50,30 Z', c.camelLight, 3),
    ...eye(43, 36, 2.8),
    ...eye(57, 36, 2.8),
    flat(circle(48, 43, 1.2), c.outline),
    flat(circle(52, 43, 1.2), c.outline),
    line('M44,47 Q50,51 56,47', 2.5),
  ],

  // Leopard: a big yellow cat with dark spots and a long tail curling up.
  shabeel: [
    ...tube('M22,50 Q6,56 8,74 Q10,84 18,80', 5, c.yellow), // tail
    flat(circle(9, 68, 1.8), c.brownDark),
    ...legs([28, 38, 60, 70], 60, 88, c.yellow, 8),
    ...[28, 38, 60, 70].map((x) => fill(ellipse(x, 89, 6, 3.5), c.yellow, 3)),
    fill(ellipse(48, 54, 28, 12), c.yellow),
    flat(ellipse(48, 61, 18, 4), c.cream),
    fill(circle(72, 32, 4.5), c.yellow, 3), // ears
    fill(circle(86, 32, 4.5), c.yellow, 3),
    fill(circle(79, 42, 12), c.yellow),
    fill(ellipse(81, 49, 7, 5), c.cream, 3),
    fill(ellipse(81, 46, 2.6, 1.8), c.brownDark, 2),
    ...eye(75, 39, 2.5),
    ...eye(85, 39, 2.5),
    ...[
      [30, 50],
      [40, 46],
      [52, 46],
      [62, 50],
      [36, 56],
      [48, 54],
      [58, 57],
      [26, 57],
      [70, 47],
      [33, 72],
      [64, 72],
    ].map(([x, y]) => flat(circle(x, y, 2.4), c.brownDark)),
  ],

  // Fox (dawaco): orange, pointed ears and nose, a big bushy tail with a white tip.
  dawaco: [
    fill(ellipse(18, 56, 16, 7.5, -25), c.orange), // tail
    flat(ellipse(7, 61, 5, 4, -25), c.white),
    line(ellipse(18, 56, 16, 7.5, -25), 4),
    ...legs([32, 40, 58, 66], 62, 88, c.brownDark, 5),
    fill(ellipse(48, 58, 24, 11), c.orange),
    flat(ellipse(50, 64, 14, 4), c.cream),
    fill(poly([[68, 34], [70, 18], [78, 32]]), c.orange, 3), // ears
    fill(poly([[78, 32], [84, 17], [88, 34]]), c.orange, 3),
    fill('M66,44 C66,34 74,30 80,32 C86,34 88,40 96,46 C90,52 80,54 72,52 C68,50 66,48 66,44 Z', c.orange), // head
    fill('M80,48 C86,46 90,46 96,46 C90,52 84,54 78,52 Z', c.white, 2.5),
    flat(circle(95, 46, 2.2), c.outline),
    ...eye(78, 39, 2.5),
  ],

  // Hyena: high shoulders and a low back, round ears, dark spots and snout.
  dhurwaa: [
    ...tube('M24,60 Q16,66 16,76', 3, c.tan),
    fill(ellipse(16, 78, 3, 4.5), c.brownDark, 2.5),
    ...legs([28, 38], 64, 90, c.tan, 7),
    ...legs([60, 70], 54, 90, c.tan, 8),
    ...[28, 38, 60, 70].map((x) => flat(rrect(x - 4.5, 87, 9, 5, 2), c.brownDark)),
    fill('M22,62 C22,52 40,48 56,40 C66,36 76,38 76,50 C76,62 62,68 44,70 C30,72 22,70 22,62 Z', c.tan),
    ...tube('M30,54 Q48,44 66,38', 4, c.brownDark), // mane on the back
    fill(circle(76, 28, 5), c.tan, 3), // ears
    fill(circle(86, 28, 5), c.tan, 3),
    fill(ellipse(82, 40, 12, 10), c.tan),
    fill(ellipse(91, 46, 7, 5.5), c.grayDark, 3),
    flat(ellipse(94, 44, 2.2, 1.6), c.outline),
    ...eye(80, 36, 2.6),
    ...[
      [34, 62],
      [44, 58],
      [54, 54],
      [46, 64],
      [62, 50],
      [30, 66],
      [64, 60],
    ].map(([x, y]) => flat(circle(x, y, 2.4), c.brownDark)),
  ],

  // Snake: a long green "S" with yellow dots and a little red tongue.
  mas: [
    line('M88,40 L96,37 M92,38.5 L96,42', 2.5, c.red),
    ...tube('M12,84 Q26,64 46,80 Q66,96 76,72 Q82,58 74,46', 12, c.green),
    ...[
      [20, 74],
      [36, 72],
      [52, 84],
      [66, 84],
      [76, 66],
    ].map(([x, y]) => flat(circle(x, y, 2.4), c.yellow)),
    fill(ellipse(78, 40, 12, 9, -15), c.green),
    ...eye(76, 36, 2.6),
    ...eye(84, 34, 2.6),
    line('M80,45 Q84,46 88,43', 2.5),
  ],

  // Fish: a round blue fish, tail and fins, a few scales.
  kalluun: [
    fill(poly([[72, 50], [94, 30], [90, 50], [94, 70]]), c.blueDark),
    fill('M36,32 Q48,14 64,32 Z', c.blueDark, 3), // top fin
    fill(ellipse(46, 50, 30, 20), c.blue),
    flat(ellipse(46, 60, 20, 7), c.blueLight),
    line('M50,40 Q54,46 50,52 M60,40 Q64,46 60,52 M55,50 Q59,56 55,62', 2.5, c.blueDark),
    fill(ellipse(46, 56, 7, 3.5, 25), c.blueDark, 3),
    ...eye(28, 44, 3.4),
    line('M18,54 Q22,57 26,54', 2.5),
    shine(36, 38, 3, 6, 50),
  ],

  // Rabbit: sitting, two tall ears, fluffy white tail.
  bakayle: [
    fill(circle(22, 72, 8), c.white),
    fill(ellipse(46, 70, 26, 20), c.grayLight),
    fill(ellipse(40, 88, 14, 5), c.grayLight, 3), // back foot
    fill(ellipse(68, 88, 7, 4), c.grayLight, 3), // front foot
    fill(ellipse(62, 18, 5, 16, -12), c.grayLight), // ears
    fill(ellipse(75, 18, 5, 16, 14), c.grayLight),
    flat(ellipse(62, 19, 2.2, 11, -12), c.pink),
    flat(ellipse(75, 19, 2.2, 11, 14), c.pink),
    fill(circle(70, 46, 14), c.grayLight),
    ...eye(74, 42, 2.8),
    fill(ellipse(84, 49, 2.6, 2), c.pinkDark, 2),
    line('M86,52 L94,50 M86,54 L94,56', 2),
    flat(ellipse(72, 52, 3.5, 2.2), c.pinkDark, 0.35),
  ],

  // Ostrich: big black feathered body, white tail plume, long pink neck and legs.
  gorayo: [
    ...tube('M36,56 L34,74 L38,92', 4, c.pink),
    ...tube('M48,56 L52,74 L50,92', 4, c.pink),
    fill(ellipse(34, 93, 6, 2.6), c.pink, 2.5),
    fill(ellipse(54, 93, 6, 2.6), c.pink, 2.5),
    fill(circle(14, 40, 8), c.white), // tail plume
    fill(circle(14, 52, 7), c.white),
    fill(ellipse(40, 44, 26, 16), c.hair),
    flat(ellipse(30, 44, 10, 6, -10), c.white),
    ...tube('M58,40 Q66,28 70,12', 6, c.pink), // neck
    fill(ellipse(74, 11, 8, 6), c.pink),
    fill(poly([[80, 8], [90, 12], [80, 15]]), c.orange, 2.5),
    ...eye(74, 9, 2.4),
  ],

  // Butterfly: four bright wings with spots, a dark body and two feelers.
  balanbaalis: [
    line('M48,26 Q42,14 36,10 M52,26 Q58,14 64,10', 2.5),
    flat(circle(36, 10, 3), c.outline),
    flat(circle(64, 10, 3), c.outline),
    fill(ellipse(28, 38, 20, 15, -25), c.purple),
    fill(ellipse(72, 38, 20, 15, 25), c.purple),
    fill(ellipse(32, 66, 14, 12, 25), c.pink),
    fill(ellipse(68, 66, 14, 12, -25), c.pink),
    flat(circle(24, 36, 6), c.yellow),
    flat(circle(76, 36, 6), c.yellow),
    flat(circle(30, 68, 4.5), c.white),
    flat(circle(70, 68, 4.5), c.white),
    fill(rrect(45, 28, 10, 50, 5), c.hair),
    fill(circle(50, 26, 6), c.hair),
  ],

  // Bee: round yellow body with black stripes, white wings, a little sting.
  shinni: [
    fill(poly([[76, 54], [88, 57], [76, 60]]), c.hair, 3),
    fill(ellipse(40, 28, 11, 15, -25), c.white), // wings
    fill(ellipse(58, 26, 11, 15, 20), c.white),
    flat(ellipse(40, 28, 7, 11, -25), c.blueLight),
    flat(ellipse(58, 26, 7, 11, 20), c.blueLight),
    fill(ellipse(52, 57, 26, 18), c.yellow),
    flat('M42,40.4 L50,39.1 L50,74.9 L42,73.6 Z', c.hair),
    flat('M60,40.2 L67,42.4 L67,71.6 L60,73.8 Z', c.hair),
    line(ellipse(52, 57, 26, 18)),
    line('M22,42 Q18,32 12,30 M28,42 Q28,32 24,26', 2.5),
    flat(circle(12, 30, 2.6), c.outline),
    flat(circle(24, 26, 2.6), c.outline),
    fill(circle(26, 54, 12), c.hair),
    ...eyeOnDark(22, 52, 2.6),
    line('M18,60 Q22,63 26,61', 2.5, c.white),
  ],

  // Ant: three round parts, six thin legs, two feelers.
  qudhaanjo: [
    line('M50,54 L40,70 L34,84 M54,56 L54,72 L50,86 M58,54 L68,70 L74,84', 3),
    line('M82,38 Q84,24 92,18 M76,38 Q72,24 76,14', 2.5),
    flat(circle(92, 18, 2.4), c.outline),
    flat(circle(76, 14, 2.4), c.outline),
    fill(ellipse(28, 56, 20, 14, -8), c.red),
    fill(ellipse(54, 54, 9, 7), c.red),
    fill(circle(76, 46, 11), c.red),
    ...eye(80, 43, 3),
    line('M78,52 Q82,54 86,51', 2.5),
    shine(22, 50, 3, 6, 50),
  ],

  // Eagle: front view, wings spread wide, white head, yellow hooked beak.
  gorgor: [
    fill('M44,42 L22,26 L4,22 L10,32 L4,38 L12,44 L6,50 L16,54 L12,60 L44,62 Z', c.brownDark),
    fill('M56,42 L78,26 L96,22 L90,32 L96,38 L88,44 L94,50 L84,54 L88,60 L56,62 Z', c.brownDark),
    fill(poly([[42, 76], [58, 76], [64, 92], [36, 92]]), c.white),
    fill(ellipse(50, 58, 14, 20), c.brown),
    ...tube('M44,76 L44,84', 3, c.yellow),
    ...tube('M56,76 L56,84', 3, c.yellow),
    fill(circle(50, 32, 12), c.white),
    fill('M45,36 L55,36 L54,44 Q52,48 49,46 Z', c.yellow, 3),
    ...eye(44, 30, 2.6),
    ...eye(56, 30, 2.6),
  ],
};

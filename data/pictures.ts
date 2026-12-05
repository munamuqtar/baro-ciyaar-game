// Outline pictures for the Rinji (painting) game.
// Every picture is 300 × 300 units; each area is an SVG path the child can fill.
// Areas listed later are drawn on top (a door on a wall), so taps hit them first.

export type PaintArea = { id: string; d: string };

export type Picture = {
  id: string;
  word: string; // Somali name, e.g. "guri" (house)
  english: string; // developer note only
  areas: PaintArea[];
};

export const PICTURE_SIZE = 300;

// Small helpers so pictures can be described with simple shapes.
const rect = (x: number, y: number, w: number, h: number) => `M${x},${y} h${w} v${h} h${-w} Z`;
const circle = (cx: number, cy: number, r: number) =>
  `M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z`;

// 5 round petals around the flower's middle.
const petals = [0, 1, 2, 3, 4].map((i) => {
  const angle = ((-90 + i * 72) * Math.PI) / 180;
  return {
    id: `petal${i + 1}`,
    d: circle(Math.round(150 + 50 * Math.cos(angle)), Math.round(105 + 50 * Math.sin(angle)), 36),
  };
});

export const pictures: Picture[] = [
  {
    id: 'guri',
    word: 'guri',
    english: 'house',
    areas: [
      { id: 'ground', d: rect(0, 250, 300, 50) },
      { id: 'sun', d: circle(252, 48, 32) },
      { id: 'wall', d: rect(60, 140, 180, 110) },
      { id: 'roof', d: 'M40,148 L150,58 L260,148 Z' },
      { id: 'door', d: rect(128, 185, 44, 65) },
      { id: 'window1', d: rect(78, 165, 38, 36) },
      { id: 'window2', d: rect(184, 165, 38, 36) },
    ],
  },
  {
    id: 'ubax',
    word: 'ubax',
    english: 'flower',
    areas: [
      { id: 'pot', d: 'M100,228 H200 L184,292 H116 Z' },
      { id: 'stem', d: rect(144, 140, 12, 90) },
      { id: 'leaf', d: 'M150,200 Q95,155 70,192 Q105,232 150,200 Z' },
      ...petals,
      { id: 'middle', d: circle(150, 105, 28) },
    ],
  },
  {
    id: 'kubad',
    word: 'kubad',
    english: 'ball',
    areas: [
      { id: 'shadow', d: 'M70,272 a80,16 0 1,0 160,0 a80,16 0 1,0 -160,0 Z' },
      { id: 'left', d: 'M150,30 A115,115 0 0,0 150,260 Q70,145 150,30 Z' },
      { id: 'right', d: 'M150,30 A115,115 0 0,1 150,260 Q230,145 150,30 Z' },
      { id: 'middle', d: 'M150,30 Q70,145 150,260 Q230,145 150,30 Z' },
    ],
  },
];

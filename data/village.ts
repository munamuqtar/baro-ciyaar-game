import type { Phrase } from './phrases';
import type { AudioKey, IllustrationName } from './types';

// Where an item stands in the village scene, as shares of the scene:
// x = middle (0 left … 1 right), y = feet (0 top … 1 bottom), size = share of the width.
// `copies` draws the same picture several times (a few goats), moved by dx / dy.
export type VillagePlace = { x: number; y: number; size: number; copies?: { dx: number; dy: number }[] };

export type VillageItem = {
  id: string;
  word: string; // Somali name, spoken when tapped
  english: string; // developer note only
  stars: number; // TOTAL stars needed (stars are never spent)
  picture: IllustrationName;
  audio: AudioKey; // the name, e.g. "words/aqal"
  found: Phrase; // "Waxaad heshay aqal!" — when it unlocks
  place: VillagePlace;
};

const item = (
  id: string,
  english: string,
  stars: number,
  picture: IllustrationName,
  place: VillagePlace,
): VillageItem => ({
  id,
  word: id,
  english,
  stars,
  picture,
  audio: `words/${id}`,
  found: { text: `Waxaad heshay ${id}!`, audio: `prompts/heshay-${id}` },
  place,
});

// In unlock order. Later items stand further to the front of the scene.
export const villageItems: VillageItem[] = [
  item('aqal', 'traditional house', 5, 'aqal', { x: 0.24, y: 0.5, size: 0.36 }),
  item('geed', 'tree', 10, 'geed', { x: 0.84, y: 0.46, size: 0.3 }),
  item('ceel', 'well', 15, 'ceel', { x: 0.6, y: 0.58, size: 0.22 }),
  item('ari', 'goats', 20, 'ri', {
    x: 0.16,
    y: 0.76,
    size: 0.16,
    copies: [
      { dx: 0, dy: 0 },
      { dx: 0.14, dy: 0.02 },
      { dx: 0.07, dy: 0.07 },
    ],
  }),
  item('geel', 'camels', 30, 'geel', {
    x: 0.66,
    y: 0.82,
    size: 0.22,
    copies: [
      { dx: 0, dy: 0 },
      { dx: 0.2, dy: 0.03 },
    ],
  }),
  item('ubax', 'flowers', 40, 'ubax', {
    x: 0.1,
    y: 0.98,
    size: 0.15,
    copies: [
      { dx: 0, dy: 0 },
      { dx: 0.8, dy: 0 },
    ],
  }),
  item('dugsi', 'small school', 50, 'dugsi', { x: 0.52, y: 0.36, size: 0.24 }),
  item('shimbiro', 'birds', 60, 'shimbir', {
    x: 0.34,
    y: 0.2,
    size: 0.1,
    copies: [
      { dx: 0, dy: 0 },
      { dx: 0.12, dy: -0.04 },
    ],
  }),
  item('faras', 'horse', 80, 'faras', { x: 0.86, y: 0.68, size: 0.2 }),
];

export function unlockedItems(stars: number): VillageItem[] {
  return villageItems.filter((i) => stars >= i.stars);
}

/** The next item to aim for (undefined when everything is unlocked). */
export function nextItem(stars: number): VillageItem | undefined {
  return villageItems.find((i) => stars < i.stars);
}

import type { Phrase } from '../phrases';
import type { AudioKey, IllustrationName } from '../types';

// A category on the home screen. Two kinds:
//  • "screen": an existing game with its own screens (Xarfaha, Tirinta, …)
//  • "engine": ONE data file in data/categories/ — the app makes the learn screen,
//    the item pages and the quiz automatically. To add a category: copy
//    xayawaanka.ts, change the words and pictures, and add it to index.ts.
//    Words are grouped in levels of about 10 (see `levels` below).

export type AgeGroup = '3-5' | '6-9';

// Card colors (resolved in theme/colors.ts → categoryColors).
export type CategoryColor = 'sunset' | 'ocean' | 'tree' | 'berry' | 'pink' | 'teal' | 'gold' | 'indigo';

// The picture on the home card: a drawing, or one of the app's icons.
export type CategoryArt = { picture: IllustrationName } | { icon: 'letters' | 'abacus' | 'palette' | 'book' };

export type CategoryItem = {
  id: string; // unique inside the category
  word: string; // shown under the picture, e.g. "geel" or "walaal"
  sublabel?: string; // small extra text, e.g. "(wiil)"
  picture: IllustrationName;
  audio: AudioKey; // the word, e.g. "words/geel"
  prompt: Phrase; // quiz question, e.g. "Taabo geela"
};

type Base = { id: string; title: string; color: CategoryColor; ages: AgeGroup[]; art: CategoryArt };

export type ScreenCategory = Base & { kind: 'screen'; href: string };
export type EngineCategory = Base & {
  kind: 'engine';
  intro: Phrase; // said when the category opens
  // The words in levels of about 10 ("Heerka 1", "Heerka 2", …). Level 1 is open;
  // finishing a quiz round of the newest open level opens the next one.
  levels: CategoryItem[][];
  items: CategoryItem[]; // all levels together (filled in by engineCategory())
  // What the quiz shows at the top: the picture's dark shape (recognise it) or the
  // picture itself (match it — easier, and needed when shapes look alike).
  quizTarget: 'silhouette' | 'picture';
};
export type Category = ScreenCategory | EngineCategory;

/** Makes an engine category from its levels (a category with few words has one level). */
export function engineCategory(def: Omit<EngineCategory, 'kind' | 'items'>): EngineCategory {
  return { ...def, kind: 'engine', items: def.levels.flat() };
}

/**
 * One item. `promptWord` is the word as said in the quiz ("Taabo geela").
 * Audio: the word is shared in words/ (so "geel" is recorded once for the whole app);
 * the quiz prompt is in categories/<category>/.
 */
export function item(
  categoryId: string,
  id: string,
  word: string,
  picture: IllustrationName,
  promptWord: string,
  extra: { sublabel?: string; audioWord?: string } = {},
): CategoryItem {
  return {
    id,
    word,
    sublabel: extra.sublabel,
    picture,
    audio: `words/${extra.audioWord ?? id}`,
    prompt: { text: `Taabo ${promptWord}`, audio: `categories/${categoryId}/taabo-${id}` },
  };
}

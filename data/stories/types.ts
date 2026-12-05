import type { GeeloMoodName, IllustrationName } from '../types';

// A Sheeko Xariir story. One data file per story, listed in data/stories/index.ts.
// Adding a story needs NO screen code: write the text, build each page's picture
// from the parts below, and run `npm run audio` (the recordings are listed automatically).

// ---- Pictures ---------------------------------------------------------------
// Every page picture is a background plus "actors" placed on it.
// x = middle (0 left … 1 right), y = feet (0 top … 1 bottom), size = share of the width.
// The picture is always 4 wide × 3 high.

export type SceneBackground = 'day' | 'hot' | 'evening' | 'classroom';

type Place = { x: number; y: number; size: number; flip?: boolean };

export type SceneActor =
  | ({ kind: 'geelo'; mood: GeeloMoodName } & Place) // Geelo, alive and animated
  | ({ kind: 'picture'; name: IllustrationName } & Place) // any drawing (ri, ceel, geed…)
  | ({ kind: 'letter'; text: string } & Place) // a letter on a round card
  | ({ kind: 'board'; text: string } & Place); // a school board with a letter

export type Scene = { background: SceneBackground; actors: SceneActor[] };

// Small helpers so scenes are short to write.
export const geelo = (x: number, y: number, size: number, mood: GeeloMoodName = 'idle', flip = false): SceneActor => ({
  kind: 'geelo',
  mood,
  x,
  y,
  size,
  flip,
});
export const pic = (name: IllustrationName, x: number, y: number, size: number, flip = false): SceneActor => ({
  kind: 'picture',
  name,
  x,
  y,
  size,
  flip,
});
export const letter = (text: string, x: number, y: number, size: number): SceneActor => ({ kind: 'letter', text, x, y, size });
export const board = (text: string, x: number, y: number, size: number): SceneActor => ({ kind: 'board', text, x, y, size });

// ---- Text -------------------------------------------------------------------

export type StoryPage = {
  picture: Scene;
  sentences: string[]; // 1–2 short sentences; each one gets its own recording
  english: string; // developer note only — never shown to children
};

// An answer is a picture (a character, a place; 'geelo' = Geelo himself) or a letter.
export type StoryOption = { picture: IllustrationName | 'geelo'; label: string } | { letter: string };

export type StoryQuestion = {
  text: string; // e.g. "Yaa caawiyay Hooyo Ri?"
  english: string;
  options: StoryOption[]; // 3 options
  answer: number; // index of the right option
};

export type Story = {
  id: string; // also the audio folder: assets/audio/stories/<id>/
  title: string;
  english: string;
  lesson: string; // developer note: the gentle lesson
  cover?: Scene; // the story card's picture (default: the first page)
  pages: StoryPage[];
  questions: StoryQuestion[];
};

/** Recording for one sentence, e.g. "stories/ceelka/p1_s1" → assets/audio/stories/ceelka/p1_s1.mp3 */
export function sentenceAudio(storyId: string, page: number, sentence: number): string {
  return `stories/${storyId}/p${page + 1}_s${sentence + 1}`;
}

/** Recording for a question, e.g. "stories/ceelka/q1". */
export function questionAudio(storyId: string, question: number): string {
  return `stories/${storyId}/q${question + 1}`;
}

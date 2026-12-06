import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

// The child's progress, saved on the phone (works offline, survives app restarts).
export type Progress = {
  stars: number; // total stars earned in all games
  openedLetters: string[]; // letter ids the child has looked at, e.g. ["b", "sh"]
  quizRounds: Partial<Record<QuizGame, number>>; // finished Ciyaar rounds per game (early rounds are easier)
  openedNumbers: number[]; // numbers the child has counted on the Tiri screen
  openedColors: string[]; // color ids the child has looked at
  starsByGame: Partial<Record<StarGame, number>>; // where the stars came from (for parents)
  seenVillage: string[]; // village items whose "Hambalyo!" the child has already seen
  finishedStories: string[]; // stories read to the end (shown with a ✓)
  openedItems: Record<string, string[]>; // category id → item ids the child has opened
  levels: Record<string, number>; // category id → how many levels are open (1 when missing)
};

// Category quizzes use their category id, e.g. "cat:xayawaanka".
export type QuizGame = 'letters' | 'counting' | 'colors' | 'stories' | `cat:${string}`;
export type StarGame = QuizGame | 'painting';

const KEY = 'progress.v1';
const EMPTY: Progress = {
  stars: 0,
  openedLetters: [],
  quizRounds: {},
  openedNumbers: [],
  openedColors: [],
  starsByGame: {},
  seenVillage: [],
  finishedStories: [],
  openedItems: {},
  levels: {},
};

function load(): Progress {
  try {
    const raw = Storage.getItemSync(KEY);
    if (!raw) return EMPTY;
    const saved = JSON.parse(raw) as Partial<Omit<Progress, 'quizRounds'>> & { quizRounds?: unknown };
    return {
      stars: typeof saved.stars === 'number' ? saved.stars : 0,
      openedLetters: Array.isArray(saved.openedLetters) ? saved.openedLetters : [],
      quizRounds:
        typeof saved.quizRounds === 'number'
          ? { letters: saved.quizRounds } // saved by Phase 2/3: it counted letter rounds only
          : saved.quizRounds && typeof saved.quizRounds === 'object'
            ? (saved.quizRounds as Progress['quizRounds'])
            : {},
      openedNumbers: Array.isArray(saved.openedNumbers) ? saved.openedNumbers : [],
      openedColors: Array.isArray(saved.openedColors) ? saved.openedColors : [],
      starsByGame: saved.starsByGame && typeof saved.starsByGame === 'object' ? saved.starsByGame : {},
      seenVillage: Array.isArray(saved.seenVillage) ? saved.seenVillage : [],
      finishedStories: Array.isArray(saved.finishedStories) ? saved.finishedStories : [],
      openedItems: saved.openedItems && typeof saved.openedItems === 'object' ? saved.openedItems : {},
      levels: saved.levels && typeof saved.levels === 'object' ? saved.levels : {},
    };
  } catch (error) {
    console.warn('Could not load progress', error);
    return EMPTY;
  }
}

let state: Progress = load();
const listeners = new Set<() => void>();

function update(next: Progress) {
  state = next;
  listeners.forEach((l) => l());
  Storage.setItem(KEY, JSON.stringify(next)).catch((error) =>
    console.warn('Could not save progress', error),
  );
}

// Stars are only ever added — never spent or lost (only a parent can reset them).
export function addStars(count: number, game: StarGame) {
  if (count <= 0) return;
  update({
    ...state,
    stars: state.stars + count,
    starsByGame: { ...state.starsByGame, [game]: (state.starsByGame[game] ?? 0) + count },
  });
}

export function markVillageSeen(itemId: string) {
  if (!state.seenVillage.includes(itemId)) {
    update({ ...state, seenVillage: [...state.seenVillage, itemId] });
  }
}

export function markItemOpened(categoryId: string, itemId: string) {
  const list = state.openedItems[categoryId] ?? [];
  if (!list.includes(itemId)) {
    update({ ...state, openedItems: { ...state.openedItems, [categoryId]: [...list, itemId] } });
  }
}

/** How many levels of a category are open (at least 1). */
export function openLevels(categoryId: string): number {
  return Math.max(1, state.levels[categoryId] ?? 1);
}

/** Opens one more level of a category (when the child finished the newest one). */
export function openNextLevel(categoryId: string) {
  update({ ...state, levels: { ...state.levels, [categoryId]: openLevels(categoryId) + 1 } });
}

export function markStoryFinished(storyId: string) {
  if (!state.finishedStories.includes(storyId)) {
    update({ ...state, finishedStories: [...state.finishedStories, storyId] });
  }
}

/** Parent area: start again from zero (settings are kept). */
export function resetProgress() {
  update(EMPTY);
}

export function markLetterOpened(letterId: string) {
  if (!state.openedLetters.includes(letterId)) {
    update({ ...state, openedLetters: [...state.openedLetters, letterId] });
  }
}

export function markNumberOpened(value: number) {
  if (!state.openedNumbers.includes(value)) {
    update({ ...state, openedNumbers: [...state.openedNumbers, value] });
  }
}

export function markColorOpened(colorId: string) {
  if (!state.openedColors.includes(colorId)) {
    update({ ...state, openedColors: [...state.openedColors, colorId] });
  }
}

export function finishQuizRound(game: QuizGame) {
  update({ ...state, quizRounds: { ...state.quizRounds, [game]: quizRoundsPlayed(game) + 1 } });
}

/** How many rounds of this quiz the child has finished (ever). */
export function quizRoundsPlayed(game: QuizGame): number {
  return state.quizRounds[game] ?? 0;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Read progress in a screen; it re-renders automatically when progress changes. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => state);
}

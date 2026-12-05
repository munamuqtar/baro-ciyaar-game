import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

// The child's progress, saved on the phone (works offline, survives app restarts).
export type Progress = {
  stars: number; // total stars earned in all games
  openedLetters: string[]; // letter ids the child has looked at, e.g. ["b", "sh"]
  quizRounds: number; // finished Xarfaha Ciyaar rounds (early rounds are made easier)
  openedNumbers: number[]; // numbers the child has counted on the Tiri screen
};

const KEY = 'progress.v1';
const EMPTY: Progress = { stars: 0, openedLetters: [], quizRounds: 0, openedNumbers: [] };

function load(): Progress {
  try {
    const raw = Storage.getItemSync(KEY);
    if (!raw) return EMPTY;
    const saved = JSON.parse(raw) as Partial<Progress>;
    return {
      stars: typeof saved.stars === 'number' ? saved.stars : 0,
      openedLetters: Array.isArray(saved.openedLetters) ? saved.openedLetters : [],
      quizRounds: typeof saved.quizRounds === 'number' ? saved.quizRounds : 0,
      openedNumbers: Array.isArray(saved.openedNumbers) ? saved.openedNumbers : [],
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

export function addStars(count: number) {
  if (count > 0) update({ ...state, stars: state.stars + count });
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

export function finishQuizRound() {
  update({ ...state, quizRounds: state.quizRounds + 1 });
}

/** Current progress, for code outside React (e.g. building a quiz round). */
export function getProgress(): Progress {
  return state;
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

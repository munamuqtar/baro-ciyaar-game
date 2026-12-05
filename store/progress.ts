import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

// The child's progress, saved on the phone (works offline, survives app restarts).
export type Progress = {
  stars: number; // total stars earned in all games
  openedLetters: string[]; // letter ids the child has looked at, e.g. ["b", "sh"]
  quizRounds: Partial<Record<QuizGame, number>>; // finished Ciyaar rounds per game (early rounds are easier)
  openedNumbers: number[]; // numbers the child has counted on the Tiri screen
  openedColors: string[]; // color ids the child has looked at
};

export type QuizGame = 'letters' | 'counting' | 'colors';

const KEY = 'progress.v1';
const EMPTY: Progress = { stars: 0, openedLetters: [], quizRounds: {}, openedNumbers: [], openedColors: [] };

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

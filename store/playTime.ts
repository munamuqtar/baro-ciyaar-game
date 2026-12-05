import { createPersistedStore } from './persisted';

// How long the child played today. Starts again from zero every new day.
type PlayTime = {
  date: string; // e.g. "2026-12-05" (the phone's local date)
  seconds: number; // played today
  bonusMinutes: number; // extra time a parent gave today
};

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const store = createPersistedStore<PlayTime>('playtime.v1', { date: today(), seconds: 0, bonusMinutes: 0 });

// A new day: reset the counter (and yesterday's extra time).
function current(): PlayTime {
  const s = store.get();
  if (s.date === today()) return s;
  const fresh = { date: today(), seconds: 0, bonusMinutes: 0 };
  store.set(fresh);
  return fresh;
}

export function addPlaySeconds(seconds: number) {
  const s = current();
  store.set({ seconds: s.seconds + seconds });
}

export function addBonusMinutes(minutes: number) {
  const s = current();
  store.set({ bonusMinutes: s.bonusMinutes + minutes });
}

/** Today's play time; re-renders when it changes. */
export function usePlayTime(): PlayTime {
  const s = store.use();
  return s.date === today() ? s : { date: today(), seconds: 0, bonusMinutes: 0 };
}

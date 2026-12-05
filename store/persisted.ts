import Storage from 'expo-sqlite/kv-store';
import { useSyncExternalStore } from 'react';

// A tiny saved store: keeps a value in memory, saves it on the phone,
// and re-renders screens that use it when it changes.
export function createPersistedStore<T extends object>(key: string, empty: T) {
  let state: T = empty;
  try {
    const raw = Storage.getItemSync(key);
    if (raw) state = { ...empty, ...(JSON.parse(raw) as Partial<T>) };
  } catch (error) {
    console.warn(`Could not load ${key}`, error);
  }
  const listeners = new Set<() => void>();

  const set = (patch: Partial<T>) => {
    state = { ...state, ...patch };
    listeners.forEach((l) => l());
    Storage.setItem(key, JSON.stringify(state)).catch((error) => console.warn(`Could not save ${key}`, error));
  };

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return {
    get: () => state,
    set,
    use: () => useSyncExternalStore(subscribe, () => state),
  };
}

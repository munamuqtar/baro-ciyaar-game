import { createPersistedStore } from './persisted';

// Parent settings (changed in the parent area "Waalidka").
export type DailyLimit = 0 | 15 | 30 | 60; // minutes per day, 0 = no limit
export const DAILY_LIMITS: DailyLimit[] = [0, 15, 30, 60];

export type Settings = {
  sfx: boolean; // short sound effects (taps, "bloop")
  voice: boolean; // spoken letters, words and instructions
  dailyLimit: DailyLimit;
  homeAge: 'all' | '3-5' | '6-9'; // the age chip chosen on the home screen
};

const store = createPersistedStore<Settings>('settings.v1', { sfx: true, voice: true, dailyLimit: 0, homeAge: 'all' });

export const getSettings = store.get;
export const useSettings = store.use;
export const updateSettings = store.set;

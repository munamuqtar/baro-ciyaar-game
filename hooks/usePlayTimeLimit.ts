import { useEffect } from 'react';
import { AppState } from 'react-native';

import { addPlaySeconds, usePlayTime } from '@/store/playTime';
import { useSettings } from '@/store/settings';

const TICK_SECONDS = 10;

/**
 * Call once at the app root. Counts play time while the app is open
 * (not in the background) and returns true when today's limit is reached.
 */
export function usePlayTimeLimit(): boolean {
  const { dailyLimit } = useSettings();
  const { seconds, bonusMinutes } = usePlayTime();
  const timeUp = dailyLimit > 0 && seconds >= (dailyLimit + bonusMinutes) * 60;

  useEffect(() => {
    if (timeUp) return; // Geelo is asleep: stop counting
    const timer = setInterval(() => {
      if (AppState.currentState === 'active') addPlaySeconds(TICK_SECONDS);
    }, TICK_SECONDS * 1000);
    return () => clearInterval(timer);
  }, [timeUp]);

  return timeUp;
}

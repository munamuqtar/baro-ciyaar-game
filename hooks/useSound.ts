import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { useEffect } from 'react';

import { audioFiles } from '@/data/audioFiles';
import type { AudioKey } from '@/data/types';
import { getSettings } from '@/store/settings';

// Two shared players: one for speech (letters, words, prompts) and one for
// short sound effects, so a "bloop" never cuts off a spoken word.
let voicePlayer: AudioPlayer | null = null;
let sfxPlayer: AudioPlayer | null = null;
let voiceToken = 0; // changes every time the voice starts something new

/** Is this recording bundled in the app yet (and is the voice turned on)? */
export function hasSound(key: AudioKey | null | undefined): boolean {
  return !!key && audioFiles[key] != null && getSettings().voice;
}

function playOn(which: 'voice' | 'sfx', key: AudioKey | null | undefined): boolean {
  const source = key ? audioFiles[key] : undefined;
  if (source == null) return false; // not recorded yet → stay quiet, never crash
  const settings = getSettings();
  if (which === 'voice' ? !settings.voice : !settings.sfx) return false; // turned off by a parent
  try {
    let player = which === 'voice' ? voicePlayer : sfxPlayer;
    if (which === 'voice') voiceToken++;
    if (!player) {
      player = createAudioPlayer(source);
      if (which === 'voice') voicePlayer = player;
      else sfxPlayer = player;
    } else {
      player.replace(source);
    }
    player.seekTo(0).catch(() => {});
    player.play();
    return true;
  } catch (error) {
    console.warn(`Could not play sound "${key}"`, error);
    return false;
  }
}

/**
 * Play a spoken recording (e.g. "letters/b"). If it is missing, plays the
 * `fallback` sound effect instead (or nothing). Returns true if the recording played.
 */
export function playSound(key: AudioKey | null | undefined, fallback?: AudioKey): boolean {
  if (playOn('voice', key)) return true;
  if (fallback) playOn('sfx', fallback);
  return false;
}

/** Play a short sound effect (e.g. sfx.tap) without stopping speech. */
export function playSfx(key: AudioKey): void {
  playOn('sfx', key);
}

/**
 * Play a spoken recording and call `onDone` when it has finished (used by
 * "Ii akhri" to read a story). Returns a cancel function, or null if the
 * recording is missing / the voice is turned off (then `onDone` is never called).
 */
export function playVoiceThen(key: AudioKey, onDone: () => void): (() => void) | null {
  if (!playOn('voice', key) || !voicePlayer) return null;
  const token = voiceToken;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    sub.remove();
    clearTimeout(safety);
    if (token === voiceToken) onDone(); // nothing else started meanwhile
  };
  const sub = voicePlayer.addListener('playbackStatusUpdate', (status) => {
    if (status.didJustFinish) finish();
  });
  const safety = setTimeout(finish, 20000); // never get stuck if the "finished" event is missed
  return () => {
    finished = true;
    sub.remove();
    clearTimeout(safety);
  };
}

export function stopSound(): void {
  voiceToken++;
  try {
    voicePlayer?.pause();
  } catch {
    // ignore: player may already be released
  }
}

/** Call once at the app root: lets sounds play even when the phone is on silent (iOS). */
export function useAudioSetup(): void {
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);
}

/** Play a recording once when a screen opens (and again when `key` changes). */
export function usePlayOnOpen(key: AudioKey | null | undefined): void {
  useEffect(() => {
    // small delay so the screen transition finishes first
    const t = setTimeout(() => playSound(key), 350);
    return () => clearTimeout(t);
  }, [key]);
}

/** Convenience hook for screens. */
export function useSound() {
  return { play: playSound, playSfx, stop: stopSound, has: hasSound };
}

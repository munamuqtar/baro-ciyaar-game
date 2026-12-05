// The name of a recording, relative to assets/audio/ and without extension,
// e.g. "letters/b" → assets/audio/letters/b.mp3.
// If that file does not exist yet, the app simply stays silent.
// Run `npm run audio` after adding recordings (see docs/AUDIO_LIST.md).
export type AudioKey = string;

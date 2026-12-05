// An audio file bundled with the app, e.g. require('../assets/audio/b.mp3').
// `null` means "not recorded yet". (Used by numbers/colors until their phase.)
export type AudioFile = number | null;

// The name of a recording, relative to assets/audio/ and without extension,
// e.g. "letters/b" → assets/audio/letters/b.mp3.
// If that file does not exist yet, the app simply stays silent.
export type AudioKey = string;

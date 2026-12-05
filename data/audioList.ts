import { letters } from './letters';
import { phrases, quizPrompt } from './phrases';
import { syllables } from './syllables';
import type { AudioKey } from './types';

export type ExpectedAudio = { group: string; key: AudioKey; say: string };

// Every recording the Xarfaha game expects. Used by scripts/audio.mjs to
// write docs/AUDIO_LIST.md — keep it free of React Native imports.
export function expectedAudio(): ExpectedAudio[] {
  return [
    ...letters.map((l) => ({
      group: 'Xarfaha (letters)',
      key: l.audio,
      say: l.type === 'shaqal' ? `${l.upper} — "${l.lower}"` : `${l.upper} — "${l.lower}a"`,
    })),
    ...letters.map((l) => ({ group: 'Erayada (words)', key: l.wordAudio, say: l.word })),
    ...Object.values(phrases).map((p) => ({ group: 'Weedho (phrases)', key: p.audio, say: p.text })),
    ...letters.map((l) => {
      const p = quizPrompt(l);
      return { group: 'Ciyaar (quiz prompts)', key: p.audio, say: p.text };
    }),
    ...syllables.map((s) => ({ group: 'Isku dar (syllables)', key: s.audio, say: s.text })),
  ];
}

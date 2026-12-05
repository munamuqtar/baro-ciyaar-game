import { somaliColors } from './colors';
import { letters } from './letters';
import { numbers } from './numbers';
import { colorPrompt, phrases, quizPrompt } from './phrases';
import { syllables } from './syllables';
import { villageItems } from './village';
import type { AudioKey } from './types';

export type ExpectedAudio = { group: string; key: AudioKey; say: string };

// Every recording the app expects. Used by scripts/audio.mjs to
// write docs/AUDIO_LIST.md — keep it free of React Native imports.
// A file used in two places (e.g. "words/tufaax") is listed only once.
export function expectedAudio(): ExpectedAudio[] {
  const all: ExpectedAudio[] = [
    ...letters.map((l) => ({
      group: 'Xarfaha (letters)',
      key: l.audio,
      say: l.type === 'shaqal' ? `${l.upper} — "${l.lower}"` : `${l.upper} — "${l.lower}a"`,
    })),
    ...letters.map((l) => ({ group: 'Erayada (words)', key: l.wordAudio, say: l.word })),
    ...Object.values(phrases).map((p) => ({ group: 'Weedho (phrases)', key: p.audio, say: p.text })),
    ...letters.map((l) => {
      const p = quizPrompt(l);
      return { group: 'Xarfaha Ciyaar (quiz prompts)', key: p.audio, say: p.text };
    }),
    ...syllables.map((s) => ({ group: 'Isku dar (syllables)', key: s.audio, say: s.text })),
    ...numbers.map((n) => ({ group: 'Tirinta (numbers)', key: n.audio, say: `${n.value} — ${n.word}` })),
    ...somaliColors.map((c) => ({ group: 'Midabada (colors)', key: c.audio, say: c.word })),
    ...somaliColors.map((c) => ({ group: 'Midabada (object words)', key: c.example.audio, say: c.example.word })),
    ...somaliColors.map((c) => {
      const p = colorPrompt(c);
      return { group: 'Midabada Ciyaar (quiz prompts)', key: p.audio, say: p.text };
    }),
    ...villageItems.map((i) => ({ group: 'Tuulada Geelo (village names)', key: i.audio, say: i.word })),
    ...villageItems.map((i) => ({ group: 'Tuulada Geelo (unlocked)', key: i.found.audio, say: i.found.text })),
  ];
  const seen = new Set<string>();
  return all.filter((a) => !seen.has(a.key) && !!seen.add(a.key));
}

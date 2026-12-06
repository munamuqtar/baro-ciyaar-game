import { ENGINE_CATEGORIES } from './categories';
import { somaliColors } from './colors';
import { letters } from './letters';
import { numbers } from './numbers';
import { colorPrompt, levelPhrase, phrases, quizPrompt } from './phrases';
import { stories } from './stories';
import { questionAudio, sentenceAudio } from './stories/types';
import { syllables } from './syllables';
import { villageItems } from './village';
import type { AudioKey } from './types';

export type ExpectedAudio = { group: string; key: AudioKey; say: string };

// Every recording the app expects. Used by scripts/audio.mjs to
// write docs/AUDIO_LIST.md — keep it free of React Native imports.
// `say` is exactly what should be spoken (scripts/generate-audio.mjs reads it).
// A file used in two places (e.g. "words/tufaax") is listed only once.
export function expectedAudio(): ExpectedAudio[] {
  const all: ExpectedAudio[] = [
    ...letters.map((l) => ({
      group: 'Xarfaha (letters)',
      key: l.audio,
      // Letters are said the Somali way: consonants "Ba", "Kha"…, vowels "a", "e"…
      say: l.type === 'shaqal' ? l.lower : `${l.upper}a`,
    })),
    ...letters.map((l) => ({ group: 'Erayada (words)', key: l.wordAudio, say: l.word })),
    ...Object.values(phrases)
      .filter((p) => p !== phrases.heerCusub)
      .map((p) => ({ group: 'Weedho (phrases)', key: p.audio, say: p.text })),
    { group: 'Heerarka (levels)', key: phrases.heerCusub.audio, say: phrases.heerCusub.text },
    ...Array.from({ length: Math.max(...ENGINE_CATEGORIES.map((c) => c.levels.length)) }, (_, i) => {
      const p = levelPhrase(i + 1);
      return { group: 'Heerarka (levels)', key: p.audio, say: p.text };
    }),
    ...letters.map((l) => {
      const p = quizPrompt(l);
      return { group: 'Xarfaha Ciyaar (quiz prompts)', key: p.audio, say: p.text };
    }),
    ...syllables.map((s) => ({ group: 'Isku dar (syllables)', key: s.audio, say: s.text })),
    ...numbers.map((n) => ({ group: 'Tirinta (numbers)', key: n.audio, say: n.word })),
    ...somaliColors.map((c) => ({ group: 'Midabada (colors)', key: c.audio, say: c.word })),
    ...somaliColors.map((c) => ({ group: 'Midabada (object words)', key: c.example.audio, say: c.example.word })),
    ...somaliColors.map((c) => {
      const p = colorPrompt(c);
      return { group: 'Midabada Ciyaar (quiz prompts)', key: p.audio, say: p.text };
    }),
    ...villageItems.map((i) => ({ group: 'Tuulada Geelo (village names)', key: i.audio, say: i.word })),
    ...villageItems.map((i) => ({ group: 'Tuulada Geelo (unlocked)', key: i.found.audio, say: i.found.text })),
    ...ENGINE_CATEGORIES.flatMap((c) => [
      { group: `Qayb: ${c.title}`, key: c.intro.audio, say: c.intro.text },
      ...c.items.map((i) => ({ group: `Qayb: ${c.title}`, key: i.audio, say: i.word })),
      ...c.items.map((i) => ({ group: `Qayb: ${c.title}`, key: i.prompt.audio, say: i.prompt.text })),
    ]),
    ...stories.flatMap((story) => [
      ...story.pages.flatMap((page, p) =>
        page.sentences.map((text, s) => ({
          group: `Sheeko: ${story.title}`,
          key: sentenceAudio(story.id, p, s),
          say: text,
        })),
      ),
      ...story.questions.map((q, i) => ({
        group: `Sheeko: ${story.title}`,
        key: questionAudio(story.id, i),
        say: q.text,
      })),
    ]),
  ];
  const seen = new Set<string>();
  return all.filter((a) => !seen.has(a.key) && !!seen.add(a.key));
}

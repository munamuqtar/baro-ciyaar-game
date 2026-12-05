import type { StyleProp, ViewStyle } from 'react-native';

import { letters, type Letter } from '@/data/letters';
import { cardColor } from '@/theme';
import BigCard from './BigCard';

export type LetterDisplay = 'both' | 'upper' | 'lower';

type Props = {
  letter: Letter;
  color: string;
  size: number; // card width (and height)
  onPress: () => void;
  opened?: boolean; // shows a small ✓ badge
  form?: LetterDisplay; // "B b" (default), only "B", or only "b"
  style?: StyleProp<ViewStyle>;
};

export function letterLabel(letter: Letter, form: LetterDisplay = 'both'): string {
  if (form === 'upper') return letter.upper;
  if (form === 'lower') return letter.lower;
  return `${letter.upper} ${letter.lower}`;
}

// Text size that fits "B b", "Sh sh", "B" or "Sh" nicely on a card.
export function letterFontRatio(letter: Letter, form: LetterDisplay = 'both'): number {
  const twoChars = letter.upper.length > 1;
  if (form === 'both') return twoChars ? 0.3 : 0.38;
  return twoChars ? 0.42 : 0.55;
}

// A big colorful card showing "B b" (or "Sh sh", or one form only).
export default function LetterCard({ letter, color, size, onPress, opened, style, form = 'both' }: Props) {
  return (
    <BigCard
      label={letterLabel(letter, form)}
      fontRatio={letterFontRatio(letter, form)}
      color={color}
      width={size}
      onPress={onPress}
      opened={opened}
      style={style}
    />
  );
}

// Each letter always gets the same bright color, everywhere in the app.
export function letterColor(letter: Letter): string {
  return cardColor(letters.indexOf(letter));
}

import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { letters, type Letter } from '@/data/letters';
import { cardColor, colors, MIN_TOUCH } from './theme';

type Props = {
  letter: Letter;
  color: string;
  size: number; // card width (and height)
  onPress: () => void;
  opened?: boolean; // shows a small ✓ badge
  form?: 'both' | 'upper' | 'lower'; // "B b" (default), only "B", or only "b"
  style?: StyleProp<ViewStyle>;
};

// A big, rounded, colorful card showing "B b" (or "Sh sh").
export default function LetterCard({ letter, color, size, onPress, opened, style, form = 'both' }: Props) {
  const s = Math.max(size, MIN_TOUCH);
  const label = form === 'upper' ? letter.upper : form === 'lower' ? letter.lower : `${letter.upper} ${letter.lower}`;
  const ratio = form === 'both' ? (letter.upper.length > 1 ? 0.3 : 0.38) : letter.upper.length > 1 ? 0.42 : 0.55;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.card,
        { width: s, height: s, backgroundColor: color },
        pressed && styles.pressed,
        style,
      ]}>
      <Text
        style={[styles.text, { fontSize: s * ratio }]}
        numberOfLines={1}
        adjustsFontSizeToFit>
        {label}
      </Text>
      {opened ? (
        <View style={styles.badge}>
          <Text style={styles.check}>✓</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 3 },
  },
  pressed: { transform: [{ scale: 0.94 }] },
  text: { color: colors.white, fontWeight: '900' },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { fontSize: 16, fontWeight: '900', color: colors.success },
});

// Each letter always gets the same bright color, everywhere in the app.
export function letterColor(letter: Letter): string {
  return cardColor(letters.indexOf(letter));
}

import { Pressable, StyleSheet, Text } from 'react-native';

import type { CategoryItem } from '@/data/categories/types';
import { borderWidth, colors, fontSize, pressedScale, radius, shadows, spacing, type } from '@/theme';
import CheckBadge from '../CheckBadge';
import Illustration from '../illustrations/Illustration';

type Props = { item: CategoryItem; size: number; color: string; opened?: boolean; onPress: () => void };

// One thing in a category grid: its picture and its Somali word.
export default function ItemCard({ item, size, color, opened, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={item.word}
      style={({ pressed }) => [styles.card, { width: size, borderColor: color }, pressed && pressedScale.small]}>
      <Illustration name={item.picture} size={size * 0.68} />
      <Text style={styles.word} numberOfLines={1} adjustsFontSizeToFit>
        {item.word}
        {item.sublabel ? <Text style={styles.sub}> {item.sublabel}</Text> : null}
      </Text>
      {opened ? <CheckBadge /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.regular,
    borderBottomWidth: borderWidth.thick + 2,
    ...shadows.sm,
  },
  word: { ...type.title, fontSize: fontSize.lg },
  sub: { ...type.small, color: colors.textSoft },
});

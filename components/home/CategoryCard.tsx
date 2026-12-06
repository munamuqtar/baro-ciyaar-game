import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { CategoryArt } from '@/data/categories/types';
import { borderWidth, colors, fontSize, pressedScale, radius, shadows, spacing, type } from '@/theme';
import Icon from '../illustrations/Icon';
import Illustration from '../illustrations/Illustration';

type Props = { title: string; art: CategoryArt; color: string; size: number; onPress: () => void };

// A big rounded card on the home grid: a drawing in a white circle, the Somali name under it.
export default function CategoryCard({ title, art, color, size, onPress }: Props) {
  const circle = size * 0.62;
  const drawing = circle * 0.78;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [styles.card, { width: size, backgroundColor: color }, pressed && pressedScale.big]}>
      <View style={[styles.circle, { width: circle, height: circle }]}>
        {'picture' in art ? <Illustration name={art.picture} size={drawing} /> : <Icon name={art.icon} size={drawing} />}
      </View>
      <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.xl,
    borderBottomWidth: borderWidth.thick,
    borderColor: colors.border,
    ...shadows.md,
  },
  circle: { borderRadius: radius.round, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
  title: { ...type.button, fontSize: fontSize.lg },
});

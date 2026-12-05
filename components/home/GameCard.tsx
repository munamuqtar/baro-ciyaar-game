import { Pressable, StyleSheet, Text, View } from 'react-native';

import { borderWidth, colors, MIN_TOUCH, pressedScale, radius, shadows, spacing, type } from '@/theme';
import Icon, { type IconName } from '../illustrations/Icon';

type Props = {
  label: string;
  icon: IconName;
  color: string;
  onPress: () => void;
};

// A big illustrated card on the home screen: drawing in a white circle + name.
export default function GameCard({ label, icon, color, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.card, { backgroundColor: color }, pressed && pressedScale.big]}>
      <View style={styles.badge}>
        <Icon name={icon} size={58} />
      </View>
      <Text style={styles.label} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
      <Icon name="arrowRight" size={34} tint={colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: Math.max(MIN_TOUCH, 92),
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderBottomWidth: borderWidth.thick,
    borderColor: colors.border,
    ...shadows.md,
  },
  badge: {
    width: 74,
    height: 74,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { ...type.button, flex: 1 },
});

import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { borderWidth, colors, fontSize, MIN_TOUCH, pressedScale, radius, shadows, spacing, type } from '@/theme';
import Icon, { type IconName } from '../illustrations/Icon';

type Props = {
  label: string;
  icon: IconName;
  color: string;
  onPress: () => void;
  isNew?: boolean; // shows a pulsing star: something new is waiting inside
  compact?: boolean; // half width, smaller name (two cards side by side)
};

// A big illustrated card on the home screen: drawing in a white circle + name.
export default function GameCard({ label, icon, color, onPress, isNew, compact }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.card, compact && styles.compact, { backgroundColor: color }, pressed && pressedScale.big]}>
      <View style={styles.badge}>
        <Icon name={icon} size={54} />
      </View>
      <Text style={[styles.label, compact && styles.compactLabel]} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
      {compact ? null : <Icon name="arrowRight" size={34} tint={colors.white} />}
      {isNew ? <NewStar /> : null}
    </Pressable>
  );
}

function NewStar() {
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  useEffect(() => {
    scale.set(withRepeat(withTiming(1.25, { duration: 600 }), -1, true));
  }, [scale]);

  return (
    <Animated.View style={[styles.newStar, style]}>
      <Icon name="star" size={40} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: Math.max(MIN_TOUCH, 86),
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
    width: 68,
    height: 68,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { ...type.button, flex: 1 },
  compact: { flex: 1, flexDirection: 'row', paddingHorizontal: spacing.sm, gap: spacing.sm },
  compactLabel: { fontSize: fontSize.lg },
  newStar: { position: 'absolute', top: -spacing.md, right: -spacing.xs },
});

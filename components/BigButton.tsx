import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { borderWidth, colors, fontSize, MIN_TOUCH, pressedScale, radius, shadows, spacing, type } from '@/theme';
import Icon, { type IconName } from './illustrations/Icon';

type Props = {
  label: string;
  color: string;
  icon?: IconName;
  onPress: () => void;
  stacked?: boolean; // icon above the label (for two buttons side by side)
  iconSize?: number;
  textColor?: string; // default white (use dark text on light colors such as yellow)
  style?: StyleProp<ViewStyle>;
};

// A big, rounded, colorful button that is easy for small children to tap.
// The icon sits in a white circle, so every drawing stays clear on any color.
export default function BigButton({ label, color, icon, onPress, stacked, iconSize = stacked ? 36 : 44, textColor, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: color },
        stacked && styles.stacked,
        pressed && pressedScale.big,
        style,
      ]}>
      {icon ? (
        <View style={[styles.badge, { width: iconSize + 16, height: iconSize + 16 }]}>
          <Icon name={icon} size={iconSize} tint={color} />
        </View>
      ) : null}
      <Text style={[styles.label, stacked && styles.stackedLabel, textColor ? { color: textColor } : null]} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: Math.max(MIN_TOUCH, 96),
    borderRadius: radius.xl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
    borderBottomWidth: borderWidth.thick, // a darker "edge" makes it look pressable
    borderColor: colors.border,
    ...shadows.md,
  },
  stacked: {
    flexDirection: 'column',
    gap: spacing.xxs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
  },
  badge: {
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { ...type.button },
  stackedLabel: { fontSize: fontSize.lg },
});

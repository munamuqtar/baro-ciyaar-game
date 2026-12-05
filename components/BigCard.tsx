import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { borderWidth, colors, fontSize, MIN_TOUCH, pressedScale, radius, shadows, spacing, type } from '@/theme';
import CheckBadge from './CheckBadge';

type Props = {
  label: string; // the big text, e.g. "B b" or "3"
  sublabel?: string; // smaller text under it, e.g. "saddex"
  color: string;
  width: number;
  height?: number; // defaults to a square
  fontRatio?: number; // label size as a share of the width (default 0.45)
  onPress: () => void;
  opened?: boolean; // shows a small ✓ badge
  style?: StyleProp<ViewStyle>;
};

// A big, rounded, colorful card that small fingers can hit easily.
// Used for letters, numbers and quiz answers.
export default function BigCard({ label, sublabel, color, width, height, fontRatio = 0.45, onPress, opened, style }: Props) {
  const w = Math.max(width, MIN_TOUCH);
  const h = Math.max(height ?? w, MIN_TOUCH);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={sublabel ? `${label} ${sublabel}` : label}
      style={({ pressed }) => [
        styles.card,
        { width: w, height: h, backgroundColor: color },
        pressed && pressedScale.small,
        style,
      ]}>
      <Text style={[styles.label, { fontSize: w * fontRatio }]} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
      {sublabel ? (
        <Text style={[styles.sublabel, { fontSize: Math.max(fontSize.sm, w * 0.17) }]} numberOfLines={1} adjustsFontSizeToFit>
          {sublabel}
        </Text>
      ) : null}
      {opened ? <CheckBadge /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
    borderBottomWidth: borderWidth.thick, // darker bottom edge: looks like a toy block
    borderColor: colors.border,
    ...shadows.md,
  },
  label: { ...type.display },
  sublabel: { ...type.label, color: colors.white, marginTop: -spacing.sm },
});

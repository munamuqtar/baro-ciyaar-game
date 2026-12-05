import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import type { SomaliColor } from '@/data/colors';
import { borderWidth, colors, shadows, spacing, type } from '@/theme';
import CheckBadge from './CheckBadge';

type Props = {
  color: SomaliColor;
  size: number;
  label?: boolean; // show the Somali name under the circle
  opened?: boolean; // shows a small ✓
  selected?: boolean; // thick dark ring (e.g. chosen paint color)
  style?: StyleProp<ViewStyle>;
};

// A round color swatch. The soft border + shadow keep white (caddaan)
// and yellow (jaalle) visible on the cream background.
export default function ColorCircle({ color, size, label, opened, selected, style }: Props) {
  return (
    <View style={[styles.wrap, style]}>
      <View
        style={[
          styles.circle,
          { width: size, height: size, borderRadius: size / 2, backgroundColor: color.hex },
          selected && styles.selected,
        ]}
      />
      {label ? (
        <Text style={styles.label} numberOfLines={1} adjustsFontSizeToFit>
          {color.word}
        </Text>
      ) : null}
      {opened ? <CheckBadge /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: spacing.xs },
  circle: {
    borderWidth: borderWidth.regular,
    borderColor: colors.border,
    ...shadows.md,
  },
  selected: { borderWidth: borderWidth.thick + 1, borderColor: colors.text },
  label: { ...type.heading },
});

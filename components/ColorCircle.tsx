import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import type { SomaliColor } from '@/data/colors';
import CheckBadge from './CheckBadge';
import { colors } from './theme';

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
  wrap: { alignItems: 'center', gap: 6 },
  circle: {
    borderWidth: 4,
    borderColor: 'rgba(62, 39, 35, 0.18)',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  selected: { borderWidth: 7, borderColor: colors.text },
  label: { fontSize: 24, fontWeight: '900', color: colors.text },
});

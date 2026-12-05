import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors, MIN_TOUCH } from './theme';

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
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={[styles.label, { fontSize: w * fontRatio }]} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
      {sublabel ? (
        <Text style={[styles.sublabel, { fontSize: Math.max(16, w * 0.17) }]} numberOfLines={1} adjustsFontSizeToFit>
          {sublabel}
        </Text>
      ) : null}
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
  label: { color: colors.white, fontWeight: '900' },
  sublabel: { color: colors.white, fontWeight: '800', marginTop: -4 },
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

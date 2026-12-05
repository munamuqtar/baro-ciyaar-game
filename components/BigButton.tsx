import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { colors, MIN_TOUCH } from './theme';

type Props = {
  label: string;
  color: string;
  emoji?: string;
  onPress: () => void;
  stacked?: boolean; // emoji above the label (for two buttons side by side)
  style?: StyleProp<ViewStyle>;
};

// A big, rounded, colorful button that is easy for small children to tap.
export default function BigButton({ label, color, emoji, onPress, stacked, style }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: color },
        stacked && styles.stacked,
        pressed && styles.pressed,
        style,
      ]}>
      {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      <Text style={[styles.label, stacked && styles.stackedLabel]} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: Math.max(MIN_TOUCH, 100),
    borderRadius: 36,
    paddingHorizontal: 28,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    // soft shadow
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  stacked: {
    flexDirection: 'column',
    gap: 2,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 30,
  },
  stackedLabel: {
    fontSize: 26,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
  emoji: {
    fontSize: 40,
  },
  label: {
    color: colors.white,
    fontSize: 34,
    fontWeight: '800',
  },
});

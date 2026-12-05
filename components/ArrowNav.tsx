import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, MIN_TOUCH } from './theme';

type Props = {
  color: string;
  position: number; // 1-based, shown as "3 / 10"
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

// Big ◀ / ▶ buttons to move to the previous / next item.
export default function ArrowNav({ color, position, total, onPrevious, onNext }: Props) {
  return (
    <View style={styles.row}>
      <ArrowButton arrow="◀" label="Hore" color={color} onPress={onPrevious} />
      <Text style={styles.counter}>
        {position} / {total}
      </Text>
      <ArrowButton arrow="▶" label="Xiga" color={color} onPress={onNext} />
    </View>
  );
}

function ArrowButton({ arrow, label, color, onPress }: { arrow: string; label: string; color: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, { backgroundColor: color }, pressed && styles.pressed]}>
      <Text style={styles.arrow}>{arrow}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 8,
  },
  button: {
    width: 100,
    height: Math.max(MIN_TOUCH, 90),
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  pressed: { transform: [{ scale: 0.92 }] },
  arrow: { fontSize: 44, color: colors.white, fontWeight: '900' },
  counter: { fontSize: 22, fontWeight: '800', color: colors.text, opacity: 0.6 },
});

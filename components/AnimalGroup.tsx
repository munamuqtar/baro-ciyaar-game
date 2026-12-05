import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBounce } from '@/hooks/useBounce';
import { useCardSize } from '@/hooks/useCardSize';
import { colors } from './theme';

const PER_ROW = 5;
const GAP = 6;

type Props = { emoji: string; count: number };

// A group of animals to count, in neat rows of 5 (like a ten-frame):
// 7 = one full row of 5 + a row of 2, so it is easy to see and count.
export default function AnimalGroup({ emoji, count }: Props) {
  const { contentWidth } = useCardSize(1);
  const cell = Math.min(64, Math.floor((contentWidth - 24 - GAP * (PER_ROW - 1)) / PER_ROW));
  const rows = Array.from({ length: Math.ceil(count / PER_ROW) }, (_, r) =>
    Math.min(PER_ROW, count - r * PER_ROW),
  );

  return (
    <View style={styles.box} accessibilityLabel={`${count}`}>
      {rows.map((inRow, r) => (
        <View key={r} style={[styles.row, { width: cell * PER_ROW + GAP * (PER_ROW - 1) }]}>
          {Array.from({ length: inRow }, (_, i) => (
            <Animal key={i} emoji={emoji} size={cell} delay={(r * PER_ROW + i) * 70} />
          ))}
        </View>
      ))}
    </View>
  );
}

function Animal({ emoji, size, delay }: { emoji: string; size: number; delay: number }) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn(delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[{ width: size, height: size }, styles.cell, style]}>
      <Text style={{ fontSize: size * 0.72 }}>{emoji}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.white,
    borderRadius: 28,
    borderWidth: 5,
    borderColor: colors.tirinta,
    padding: 8,
    gap: GAP,
    minHeight: 64 * 2 + GAP + 26, // always room for 2 rows, so the layout does not jump
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', gap: GAP },
  cell: { alignItems: 'center', justifyContent: 'center' },
});

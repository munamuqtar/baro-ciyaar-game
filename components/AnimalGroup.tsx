import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import type { IllustrationName } from '@/data/types';
import { useBounce } from '@/hooks/useBounce';
import { useCardSize } from '@/hooks/useCardSize';
import { borderWidth, colors, radius, shadows, spacing } from '@/theme';
import Illustration from './illustrations/Illustration';

const PER_ROW = 5;
const GAP = spacing.xs;
const MAX_CELL = 64;

type Props = { picture: IllustrationName; count: number };

// A group of animals to count, in neat rows of 5 (like a ten-frame):
// 7 = one full row of 5 + a row of 2, so it is easy to see and count.
export default function AnimalGroup({ picture, count }: Props) {
  const { contentWidth } = useCardSize(1);
  const cell = Math.min(MAX_CELL, Math.floor((contentWidth - 24 - GAP * (PER_ROW - 1)) / PER_ROW));
  const rows = Array.from({ length: Math.ceil(count / PER_ROW) }, (_, r) =>
    Math.min(PER_ROW, count - r * PER_ROW),
  );

  return (
    <View style={styles.box} accessibilityLabel={`${count}`}>
      {rows.map((inRow, r) => (
        <View key={r} style={[styles.row, { width: cell * PER_ROW + GAP * (PER_ROW - 1) }]}>
          {Array.from({ length: inRow }, (_, i) => (
            <Animal key={i} picture={picture} size={cell} delay={(r * PER_ROW + i) * 70} />
          ))}
        </View>
      ))}
    </View>
  );
}

function Animal({ picture, size, delay }: { picture: IllustrationName; size: number; delay: number }) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn(delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[{ width: size, height: size }, styles.cell, style]}>
      <Illustration name={picture} size={size} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: borderWidth.thick - 1,
    borderColor: colors.tirinta,
    padding: spacing.sm,
    gap: GAP,
    minHeight: MAX_CELL * 2 + GAP + 26, // always room for 2 rows, so the layout does not jump
    justifyContent: 'center',
    ...shadows.sm,
  },
  row: { flexDirection: 'row', gap: GAP },
  cell: { alignItems: 'center', justifyContent: 'center' },
});

import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBounce } from '@/hooks/useBounce';
import { useProgress } from '@/store/progress';
import { colors } from './theme';

// "⭐ 12" — total stars. Jumps a little whenever the number goes up.
export default function StarCounter() {
  const { stars } = useProgress();
  const { style, bounce } = useBounce();

  useEffect(() => {
    if (stars > 0) bounce();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stars]);

  return (
    <Animated.View style={[styles.pill, style]} accessibilityLabel={`${stars} xiddigood`}>
      <Text style={styles.star}>⭐</Text>
      <Text style={styles.count}>{stars}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: colors.white,
    borderWidth: 4,
    borderColor: colors.star,
  },
  star: { fontSize: 26 },
  count: { fontSize: 26, fontWeight: '900', color: colors.text },
});

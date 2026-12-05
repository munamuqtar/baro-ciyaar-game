import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBounce } from '@/hooks/useBounce';
import { useProgress } from '@/store/progress';
import { borderWidth, colors, fontSize, radius, spacing, type } from '@/theme';
import Icon from './illustrations/Icon';

// "★ 12" — total stars. Jumps a little whenever the number goes up.
export default function StarCounter() {
  const { stars } = useProgress();
  const { style, bounce } = useBounce();

  useEffect(() => {
    if (stars > 0) bounce();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stars]);

  return (
    <Animated.View style={[styles.pill, style]} accessibilityLabel={`${stars} xiddigood`}>
      <Icon name="star" size={32} />
      <Text style={styles.count}>{stars}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingLeft: spacing.sm,
    paddingRight: spacing.lg,
    paddingVertical: spacing.xs,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.regular,
    borderColor: colors.star,
  },
  count: { ...type.title, fontSize: fontSize.lg },
});

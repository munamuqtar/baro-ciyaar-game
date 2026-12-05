import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { colors, fontSize, spacing, type } from '@/theme';
import BigButton from './BigButton';
import Geelo from './geelo/Geelo';
import Icon from './illustrations/Icon';

type Props = {
  stars: number; // stars earned this round
  onAgain: () => void;
  onHome: () => void;
};

// End of a quiz round: Geelo jumps for joy, "Hambalyo!", the stars pop in one by one.
export default function Celebration({ stars, onAgain, onHome }: Props) {
  const { width, height } = useWindowDimensions();
  const geeloSize = Math.min(width * 0.6, height * 0.3, 260);

  return (
    <View style={styles.wrap}>
      <View style={styles.titleRow}>
        <Icon name="party" size={52} />
        <Text style={styles.title}>Hambalyo!</Text>
      </View>
      <Geelo size={geeloSize} mood="cheer" />
      <View style={styles.stars}>
        {Array.from({ length: stars }, (_, i) => (
          <PopStar key={i} delay={300 + i * 250} />
        ))}
      </View>
      <View style={styles.plusRow}>
        <Text style={styles.plus}>+{stars}</Text>
        <Icon name="star" size={34} />
      </View>
      <View style={styles.buttons}>
        <BigButton stacked label="Mar kale" icon="again" color={colors.midabada} onPress={onAgain} style={styles.button} />
        <BigButton stacked label="Guriga" icon="home" color={colors.back} onPress={onHome} style={styles.button} />
      </View>
    </View>
  );
}

function PopStar({ delay }: { delay: number }) {
  const scale = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  useEffect(() => {
    scale.set(withDelay(delay, withSequence(withTiming(1.4, { duration: 160 }), withSpring(1, { damping: 6 }))));
  }, [delay, scale]);

  return (
    <Animated.View style={style}>
      <Icon name="star" size={50} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md, padding: spacing.xl },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { ...type.title, fontSize: fontSize.huge, color: colors.xarfaha },
  stars: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: spacing.xs, minHeight: 56 },
  plusRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  plus: { ...type.title },
  buttons: { flexDirection: 'row', gap: spacing.md, alignSelf: 'stretch', marginTop: spacing.sm },
  button: { flex: 1 },
});

import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import BigButton from './BigButton';
import GeeloPlaceholder from './GeeloPlaceholder';
import { colors } from './theme';

type Props = {
  stars: number; // stars earned this round
  onAgain: () => void;
  onHome: () => void;
};

// End of a quiz round: Geelo, "Hambalyo!", the stars popping in one by one.
export default function Celebration({ stars, onAgain, onHome }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.party}>🎉</Text>
      <Text style={styles.title}>Hambalyo!</Text>
      <GeeloPlaceholder />
      <View style={styles.stars}>
        {Array.from({ length: stars }, (_, i) => (
          <PopStar key={i} delay={300 + i * 250} />
        ))}
      </View>
      <Text style={styles.plus}>+{stars} ⭐</Text>
      <View style={styles.buttons}>
        <BigButton stacked label="Mar kale" emoji="🔁" color={colors.midabada} onPress={onAgain} style={styles.button} />
        <BigButton stacked label="Guriga" emoji="🏠" color={colors.back} onPress={onHome} style={styles.button} />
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

  return <Animated.Text style={[styles.star, style]}>⭐</Animated.Text>;
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14, padding: 20 },
  party: { fontSize: 64 },
  title: { fontSize: 48, fontWeight: '900', color: colors.xarfaha },
  stars: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6, minHeight: 56 },
  star: { fontSize: 48 },
  plus: { fontSize: 30, fontWeight: '900', color: colors.text },
  buttons: { flexDirection: 'row', gap: 12, alignSelf: 'stretch', marginTop: 8 },
  button: { flex: 1 },
});

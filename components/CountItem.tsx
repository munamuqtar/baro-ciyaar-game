import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useBounce } from '@/hooks/useBounce';
import { colors } from './theme';

type Props = {
  emoji: string;
  size: number;
  color: string;
  order: number | null; // which number this one got when counted (null = not counted yet)
  hint: boolean; // gently pulse: "tap me next"
  onPress: () => void;
};

// One thing to count (a camel): faded until tapped, then it lights up,
// bounces and shows its number.
export default function CountItem({ emoji, size, color, order, hint, onPress }: Props) {
  const { style: bounceStyle, bounce, popIn } = useBounce();
  const pulse = useSharedValue(1);
  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulse.value }] }));
  const counted = order !== null;

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (hint) {
      pulse.set(withRepeat(withSequence(withTiming(1.1, { duration: 500 }), withTiming(1, { duration: 500 })), -1));
    } else {
      cancelAnimation(pulse);
      pulse.set(withTiming(1, { duration: 120 }));
    }
  }, [hint, pulse]);

  return (
    <Animated.View style={pulseStyle}>
      <Pressable
        onPress={() => {
          bounce();
          onPress();
        }}
        accessibilityRole="button"
        accessibilityLabel={counted ? String(order) : 'geel'}>
        <Animated.View
          style={[
            styles.item,
            { width: size, height: size, borderRadius: size / 2 },
            counted ? { backgroundColor: color } : styles.idle,
            bounceStyle,
          ]}>
          <Text style={[{ fontSize: size * 0.55 }, !counted && styles.faded]}>{emoji}</Text>
          {counted ? (
            <View style={[styles.badge, { borderColor: color }]}>
              <Text style={[styles.badgeText, { color }]}>{order}</Text>
            </View>
          ) : null}
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  item: { alignItems: 'center', justifyContent: 'center' },
  idle: { backgroundColor: colors.muted, borderWidth: 3, borderColor: colors.white, borderStyle: 'dashed' },
  faded: { opacity: 0.3 },
  badge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    minWidth: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { fontSize: 18, fontWeight: '900' },
});

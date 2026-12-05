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

import type { IllustrationName } from '@/data/types';
import { useBounce } from '@/hooks/useBounce';
import { borderWidth, colors, fontSize, radius, type } from '@/theme';
import Illustration from './illustrations/Illustration';

type Props = {
  picture: IllustrationName;
  size: number;
  color: string;
  order: number | null; // which number this one got when counted (null = not counted yet)
  hint: boolean; // gently pulse: "tap me next"
  onPress: () => void;
};

// One thing to count (a camel): faded until tapped, then it lights up,
// bounces and shows its number.
export default function CountItem({ picture, size, color, order, hint, onPress }: Props) {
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
          <View style={!counted && styles.faded}>
            <Illustration name={picture} size={size * 0.72} />
          </View>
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
  idle: {
    backgroundColor: colors.muted,
    borderWidth: borderWidth.thin + 1,
    borderColor: colors.surface,
    borderStyle: 'dashed',
  },
  faded: { opacity: 0.45 },
  badge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    minWidth: 34,
    height: 34,
    borderRadius: radius.round,
    borderWidth: borderWidth.thin + 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { ...type.title, fontSize: fontSize.md },
});

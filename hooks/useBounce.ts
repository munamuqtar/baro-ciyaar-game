import {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

// Playful animations for letters and cards (run on the UI thread, smooth on cheap phones).
export function useBounce() {
  const scale = useSharedValue(1);
  const shakeX = useSharedValue(0);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }, { scale: scale.value }],
  }));

  // Grow from nothing with a springy wobble (when something appears).
  const popIn = (delayMs = 0) => {
    scale.set(
      withSequence(
        withTiming(delayMs > 0 ? 0 : 0.3, { duration: 0 }),
        withDelay(delayMs, withSpring(1, { damping: 7, stiffness: 140 })),
      ),
    );
  };

  // Quick happy jump (when tapped).
  const bounce = () => {
    scale.set(withSequence(withTiming(1.18, { duration: 110 }), withSpring(1, { damping: 5, stiffness: 180 })));
  };

  // Gentle side-to-side wiggle ("try again", never scary).
  const shake = () => {
    shakeX.set(
      withSequence(
        withTiming(-10, { duration: 60 }),
        withTiming(10, { duration: 80 }),
        withTiming(-8, { duration: 80 }),
        withTiming(8, { duration: 80 }),
        withTiming(0, { duration: 60 }),
      ),
    );
  };

  return { style, popIn, bounce, shake };
}

import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import ArtSvg from '../illustrations/ArtSvg';
import { GEELO_VIEWBOX, geeloBody, geeloHead, geeloWaveLeg, HEAD_PIVOT, LEG_PIVOT, type GeeloMood } from './geeloArt';

export type { GeeloMood };

type Props = {
  size: number;
  mood?: GeeloMood;
  // Change this number to play the mood's animation again (e.g. a second wrong answer).
  replay?: number;
  onPress?: () => void;
};

// Geelo the baby camel, alive: breathes and blinks all the time,
// hops when happy, jumps when cheering, tilts the head when thinking,
// nods when encouraging, waves hello, and sleeps when play time is over.
export default function Geelo({ size, mood = 'idle', replay = 0, onPress }: Props) {
  const blink = useBlink(mood === 'idle' || mood === 'thinking' || mood === 'encourage' || mood === 'wave');
  const breathe = useSharedValue(1);
  const hop = useSharedValue(0);
  const tilt = useSharedValue(0);
  const wave = useSharedValue(0);

  // Gentle breathing, forever.
  useEffect(() => {
    breathe.set(withRepeat(withTiming(1.025, { duration: 1500, easing: Easing.inOut(Easing.quad) }), -1, true));
    return () => cancelAnimation(breathe);
  }, [breathe]);

  // Each mood has its own little movement.
  useEffect(() => {
    const up = (h: number, ms: number) =>
      withSequence(
        withTiming(-size * h, { duration: ms, easing: Easing.out(Easing.quad) }),
        withTiming(0, { duration: ms, easing: Easing.in(Easing.quad) }),
      );

    tilt.set(withSpring(0));
    wave.set(withTiming(0, { duration: 150 }));

    if (mood === 'cheer') {
      hop.set(withRepeat(up(0.16, 230), 3)); // three big jumps
    } else if (mood === 'happy') {
      hop.set(up(0.07, 150)); // one small hop
    } else if (mood === 'sleep') {
      tilt.set(withTiming(10, { duration: 1200 })); // head droops sleepily
    } else if (mood === 'thinking') {
      tilt.set(withSpring(-9, { damping: 9 })); // head to the side: "hmm…"
    } else if (mood === 'encourage') {
      // a friendly nod: "you can do it!"
      tilt.set(
        withSequence(
          withTiming(7, { duration: 160 }),
          withTiming(-5, { duration: 200 }),
          withTiming(4, { duration: 180 }),
          withSpring(0),
        ),
      );
    } else if (mood === 'wave') {
      wave.set(
        withSequence(
          withRepeat(
            withSequence(withTiming(-28, { duration: 260 }), withTiming(4, { duration: 260 })),
            3,
          ),
          withTiming(0, { duration: 200 }),
        ),
      );
    }
  }, [mood, replay, size, hop, tilt, wave]);

  const bodyStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: hop.value }, { scaleY: breathe.value }],
  }));
  const headStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${tilt.value}deg` }] }));
  const legStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${wave.value}deg` }] }));

  const drawing = (
    <Animated.View style={[{ width: size, height: size }, styles.bottomOrigin, bodyStyle]}>
      <ArtSvg shapes={geeloBody(mood)} width={size} viewBox={GEELO_VIEWBOX} />
      <Animated.View style={[styles.layer, { transformOrigin: HEAD_PIVOT }, headStyle]}>
        <ArtSvg shapes={geeloHead(mood, blink)} width={size} viewBox={GEELO_VIEWBOX} />
      </Animated.View>
      {mood === 'wave' ? (
        <Animated.View style={[styles.layer, { transformOrigin: LEG_PIVOT }, legStyle]}>
          <ArtSvg shapes={geeloWaveLeg()} width={size} viewBox={GEELO_VIEWBOX} />
        </Animated.View>
      ) : null}
    </Animated.View>
  );

  if (!onPress) {
    return (
      <View accessible accessibilityLabel="Geelo">
        {drawing}
      </View>
    );
  }
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Geelo">
      {drawing}
    </Pressable>
  );
}

// Blinks every few seconds (only while the eyes are open).
function useBlink(enabled: boolean): boolean {
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let open: ReturnType<typeof setTimeout> | undefined;
    const timer = setInterval(() => {
      setClosed(true);
      open = setTimeout(() => setClosed(false), 150);
    }, 3200);
    return () => {
      clearInterval(timer);
      clearTimeout(open);
      setClosed(false);
    };
  }, [enabled]);

  return enabled && closed;
}

const styles = StyleSheet.create({
  layer: { ...StyleSheet.absoluteFill },
  bottomOrigin: { transformOrigin: 'center bottom' },
});

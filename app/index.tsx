import { router, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import Geelo, { type GeeloMood } from '@/components/geelo/Geelo';
import GameCard from '@/components/home/GameCard';
import HomeBackground from '@/components/home/HomeBackground';
import type { IconName } from '@/components/illustrations/Icon';
import StarCounter from '@/components/StarCounter';
import { phrases, sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { colors, fontSize, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

const GAMES: { label: string; icon: IconName; color: string; href: Href }[] = [
  { label: 'Xarfaha', icon: 'letters', color: colors.xarfaha, href: '/xarfaha' },
  { label: 'Tirinta', icon: 'abacus', color: colors.tirinta, href: '/tirinta' },
  { label: 'Midabada', icon: 'palette', color: colors.midabada, href: '/midabada' },
];

// Home: sky and sand, Geelo waving hello, and the three learning games.
export default function Home() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [groundY, setGroundY] = useState(height * 0.42);
  const [mood, setMood] = useState<GeeloMood>('wave');
  const [waves, setWaves] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const bubble = useBounce();
  usePlayOnOpen(phrases.sooDhowow.audio);

  const geeloSize = Math.max(130, Math.min(width * 0.5, height * 0.25, 230));

  useEffect(() => {
    bubble.popIn(400);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tap Geelo: a happy jump, then waves again.
  const tapGeelo = () => {
    setMood('cheer');
    bubble.bounce();
    playSound(phrases.sooDhowow.audio, sfx.success);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setMood('wave');
      setWaves((n) => n + 1);
    }, 1500);
  };

  // The sand starts just under Geelo's feet.
  const onStageLayout = (e: LayoutChangeEvent) => {
    const { y, height: h } = e.nativeEvent.layout;
    setGroundY(insets.top + y + h - geeloSize * 0.07);
  };

  return (
    <View style={styles.screen}>
      <HomeBackground width={width} height={height} groundY={groundY} />
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.content} bounces={false}>
          <View style={styles.topBar}>
            <Text style={styles.logo}>
              Baro <Text style={styles.logoAnd}>&</Text> Ciyaar
            </Text>
            <StarCounter />
          </View>

          <View style={styles.stage} onLayout={onStageLayout}>
            <Animated.View style={[styles.bubble, bubble.style]}>
              <Text style={styles.bubbleText}>{phrases.sooDhowow.text}</Text>
              <View style={styles.bubbleTail} />
            </Animated.View>
            <Geelo size={geeloSize} mood={mood} replay={waves} onPress={tapGeelo} />
          </View>

          <View style={styles.cards}>
            {GAMES.map((g) => (
              <GameCard
                key={g.label}
                label={g.label}
                icon={g.icon}
                color={g.color}
                onPress={() => {
                  playSfx(sfx.tap);
                  router.push(g.href);
                }}
              />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  safe: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'space-between', paddingBottom: spacing.lg },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: spacing.sm,
  },
  logo: { ...type.title, fontSize: fontSize.xl, color: colors.text },
  logoAnd: { color: colors.xarfaha },
  stage: { alignItems: 'center', paddingTop: spacing.sm },
  bubble: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    marginBottom: -spacing.xs,
    ...shadows.sm,
  },
  bubbleText: { ...type.heading },
  bubbleTail: {
    position: 'absolute',
    bottom: -9,
    alignSelf: 'center',
    width: 18,
    height: 18,
    backgroundColor: colors.surface,
    transform: [{ rotate: '45deg' }],
  },
  cards: { gap: spacing.md, paddingHorizontal: SCREEN_PADDING, paddingTop: spacing.lg },
});

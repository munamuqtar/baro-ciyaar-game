import { router, type Href } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View, type LayoutChangeEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import Geelo, { type GeeloMood } from '@/components/geelo/Geelo';
import GameCard from '@/components/home/GameCard';
import HomeBackground from '@/components/home/HomeBackground';
import Icon, { type IconName } from '@/components/illustrations/Icon';
import StarCounter from '@/components/StarCounter';
import { phrases, sfx } from '@/data/phrases';
import { unlockedItems } from '@/data/village';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { colors, fontSize, palette, pressedScale, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

const GAMES: { label: string; icon: IconName; color: string; href: Href }[] = [
  { label: 'Xarfaha', icon: 'letters', color: colors.xarfaha, href: '/xarfaha' },
  { label: 'Tirinta', icon: 'abacus', color: colors.tirinta, href: '/tirinta' },
  { label: 'Midabada', icon: 'palette', color: colors.midabada, href: '/midabada' },
];

// Smaller, side by side under the games.
const EXTRAS: { label: string; icon: IconName; color: string; href: Href }[] = [
  { label: 'Tuulada', icon: 'village', color: palette.sunsetPink, href: '/tuulada' },
  { label: 'Sheekooyin', icon: 'book', color: colors.back, href: '/sheekooyin' },
];

// Home: sky and sand, Geelo waving hello, the three learning games, Geelo's village and stories.
// A small lock (top left) leads to the parent area.
export default function Home() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [groundY, setGroundY] = useState(height * 0.42);
  const [mood, setMood] = useState<GeeloMood>('wave');
  const [waves, setWaves] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const bubble = useBounce();
  const { stars, seenVillage } = useProgress();
  const villageHasNew = unlockedItems(stars).some((i) => !seenVillage.includes(i.id));
  usePlayOnOpen(phrases.sooDhowow.audio);

  const geeloSize = Math.max(120, Math.min(width * 0.45, height * 0.21, 220));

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
            <Pressable
              onPress={() => router.push('/waalidka')}
              accessibilityRole="button"
              accessibilityLabel="Waalidka"
              hitSlop={spacing.sm}
              style={({ pressed }) => [styles.lock, pressed && pressedScale.small]}>
              <Icon name="lock" size={26} />
            </Pressable>
            <Text style={styles.logo} numberOfLines={1} adjustsFontSizeToFit>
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
            <View style={styles.extras}>
              {EXTRAS.map((g) => (
                <GameCard
                  key={g.label}
                  compact
                  label={g.label}
                  icon={g.icon}
                  color={g.color}
                  isNew={g.href === '/tuulada' && villageHasNew}
                  onPress={() => {
                    playSfx(sfx.tap);
                    router.push(g.href);
                  }}
                />
              ))}
            </View>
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
    gap: spacing.sm,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: spacing.sm,
  },
  // Small and quiet on purpose: it is for grown-ups (a gate protects it).
  lock: {
    width: 40,
    height: 40,
    borderRadius: radius.round,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.8,
  },
  logo: { ...type.title, fontSize: fontSize.xl, color: colors.text, flex: 1 },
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
  extras: { flexDirection: 'row', gap: spacing.sm + 2 },
  cards: { gap: spacing.sm + 2, paddingHorizontal: SCREEN_PADDING, paddingTop: spacing.md },
});

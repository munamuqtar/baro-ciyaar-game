import { router, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/home/CategoryCard';
import HomeBackground from '@/components/home/HomeBackground';
import Welcome from '@/components/home/Welcome';
import Icon from '@/components/illustrations/Icon';
import StarCounter from '@/components/StarCounter';
import { categoriesFor } from '@/data/categories';
import type { Category } from '@/data/categories/types';
import { sfx } from '@/data/phrases';
import { unlockedItems } from '@/data/village';
import { useCardSize } from '@/hooks/useCardSize';
import { playSfx } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { updateSettings, useSettings } from '@/store/settings';
import {
  borderWidth,
  categoryColors,
  colors,
  fontSize,
  GRID_GAP,
  MIN_TOUCH,
  pressedScale,
  radius,
  SCREEN_PADDING,
  shadows,
  spacing,
  type,
} from '@/theme';

const AGES: { id: 'all' | '3-5' | '6-9'; label: string }[] = [
  { id: 'all', label: 'Dhammaan' },
  { id: '3-5', label: '3–5 sano' },
  { id: '6-9', label: '6–9 sano' },
];

// The welcome screen is shown once each time the app is opened.
let welcomedThisLaunch = false;

// Home: a grid of big category cards, filtered by age. Stars and Geelo's village at
// the top; a small lock (top left corner) leads to the parent area.
export default function Home() {
  const [welcome, setWelcome] = useState(!welcomedThisLaunch);
  const { width, height } = useWindowDimensions();
  const { homeAge } = useSettings();
  const { stars, seenVillage } = useProgress();
  const { cardSize } = useCardSize(2);
  const villageHasNew = unlockedItems(stars).some((i) => !seenVillage.includes(i.id));
  const categories = categoriesFor(homeAge);

  const open = (c: Category) => {
    playSfx(sfx.tap);
    if (c.kind === 'screen') router.push(c.href as Href);
    else router.push({ pathname: '/qayb/[category]', params: { category: c.id } });
  };

  return (
    <View style={styles.screen}>
      <HomeBackground width={width} height={height} groundY={190} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.push('/waalidka')}
            accessibilityRole="button"
            accessibilityLabel="Waalidka"
            hitSlop={spacing.sm}
            style={({ pressed }) => [styles.lock, pressed && pressedScale.small]}>
            <Icon name="lock" size={24} />
          </Pressable>
          <Text style={styles.logo} numberOfLines={1} adjustsFontSizeToFit>
            Baro <Text style={styles.logoAnd}>&</Text> Ciyaar
          </Text>
          <VillageButton isNew={villageHasNew} />
          <StarCounter />
        </View>

        <View style={styles.chips}>
          {AGES.map((a) => {
            const on = a.id === homeAge;
            return (
              <Pressable
                key={a.id}
                onPress={() => {
                  playSfx(sfx.tap);
                  updateSettings({ homeAge: a.id });
                }}
                accessibilityRole="tab"
                accessibilityState={{ selected: on }}
                style={({ pressed }) => [styles.chip, on && styles.chipOn, pressed && pressedScale.small]}>
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{a.label}</Text>
              </Pressable>
            );
          })}
        </View>

        <ScrollView contentContainerStyle={styles.grid}>
          {categories.map((c) => (
            <CategoryCard key={c.id} title={c.title} art={c.art} color={categoryColors[c.color]} size={cardSize} onPress={() => open(c)} />
          ))}
        </ScrollView>
      </SafeAreaView>

      {welcome ? (
        <Welcome
          onStart={() => {
            welcomedThisLaunch = true;
            setWelcome(false);
          }}
        />
      ) : null}
    </View>
  );
}

// Geelo's village: a round button with the house; a pulsing star when something new is waiting.
function VillageButton({ isNew }: { isNew: boolean }) {
  const scale = useSharedValue(1);
  const starStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  useEffect(() => {
    if (isNew) scale.set(withRepeat(withTiming(1.25, { duration: 600 }), -1, true));
  }, [isNew, scale]);

  return (
    <Pressable
      onPress={() => {
        playSfx(sfx.tap);
        router.push('/tuulada');
      }}
      accessibilityRole="button"
      accessibilityLabel="Tuulada Geelo"
      style={({ pressed }) => [styles.village, pressed && pressedScale.small]}>
      <Icon name="village" size={48} />
      {isNew ? (
        <Animated.View style={[styles.newStar, starStyle]}>
          <Icon name="star" size={26} />
        </Animated.View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  safe: { flex: 1 },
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
  logo: { ...type.title, fontSize: fontSize.lg, flex: 1 },
  logoAnd: { color: colors.xarfaha },
  village: {
    width: MIN_TOUCH - 8,
    height: MIN_TOUCH - 8,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.regular,
    borderColor: categoryColors.pink,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  newStar: { position: 'absolute', top: -spacing.sm, right: -spacing.sm },
  chips: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: SCREEN_PADDING, paddingVertical: spacing.md },
  chip: {
    flex: 1,
    minHeight: 52,
    borderRadius: radius.round,
    backgroundColor: colors.overlay,
    borderWidth: borderWidth.regular,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipOn: { backgroundColor: colors.star, borderColor: colors.star },
  chipText: { ...type.label },
  chipTextOn: { color: colors.text },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GRID_GAP,
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: spacing.xl,
  },
});

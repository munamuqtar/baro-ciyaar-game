import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import ArrowNav from '@/components/ArrowNav';
import Icon from '@/components/illustrations/Icon';
import Illustration from '@/components/illustrations/Illustration';
import ScreenHeader from '@/components/ScreenHeader';
import { ENGINE_CATEGORIES, findEngineCategory, openItems } from '@/data/categories';
import { sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { markItemOpened, useProgress } from '@/store/progress';
import { borderWidth, categoryColors, colors, fontSize, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

// One item of a category, very big: tap the picture (or the word) to hear it.
export default function CategoryItemScreen() {
  const params = useLocalSearchParams<{ category: string; item: string }>();
  const category = findEngineCategory(params.category) ?? ENGINE_CATEGORIES[0];
  const { levels } = useProgress();
  const items = openItems(category, levels[category.id]); // ◀ ▶ go through the open levels only
  const index = Math.max(0, items.findIndex((i) => i.id === params.item));
  const item = items[index];
  const color = categoryColors[category.color];
  const { width, height } = useWindowDimensions();
  const anim = useBounce();

  usePlayOnOpen(item.audio);

  useEffect(() => {
    markItemOpened(category.id, item.id);
    anim.popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category.id, item.id]);

  const say = () => {
    anim.bounce();
    playSound(item.audio, sfx.tap);
  };

  // ◀ / ▶ wrap around, so there is never a dead end.
  const goTo = (step: number) => {
    const next = items[(index + step + items.length) % items.length];
    playSfx(sfx.tap);
    router.setParams({ item: next.id });
  };

  const pictureSize = Math.min(width * 0.7, height * 0.38, 320);

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader />
      <View style={styles.middle}>
        <Pressable onPress={say} accessibilityRole="button" accessibilityLabel={item.word}>
          <Animated.View style={[styles.card, { borderColor: color }, anim.style]}>
            <Illustration name={item.picture} size={pictureSize} />
          </Animated.View>
        </Pressable>
        <Pressable onPress={say} accessibilityRole="button" accessibilityLabel={item.word} style={styles.wordRow}>
          <Text style={styles.word}>
            {item.word}
            {item.sublabel ? <Text style={styles.sub}> {item.sublabel}</Text> : null}
          </Text>
          <Icon name="speaker" size={40} tint={color} />
        </Pressable>
      </View>
      <ArrowNav color={color} position={index + 1} total={items.length} onPrevious={() => goTo(-1)} onNext={() => goTo(1)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  middle: { flex: 1, alignItems: 'center', justifyContent: 'space-evenly', paddingHorizontal: SCREEN_PADDING },
  card: {
    padding: spacing.lg,
    borderRadius: radius.xxl,
    borderWidth: borderWidth.thick,
    backgroundColor: colors.surface,
    ...shadows.md,
  },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 80 },
  word: { ...type.title, fontSize: fontSize.huge },
  sub: { ...type.heading, color: colors.textSoft },
});

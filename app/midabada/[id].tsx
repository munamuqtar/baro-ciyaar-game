import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import ArrowNav from '@/components/ArrowNav';
import ColorCircle from '@/components/ColorCircle';
import Icon from '@/components/illustrations/Icon';
import Illustration from '@/components/illustrations/Illustration';
import ScreenHeader from '@/components/ScreenHeader';
import { findColor, somaliColors } from '@/data/colors';
import { sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { markColorOpened } from '@/store/progress';
import { borderWidth, colors, fontSize, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

// One color, very big: tap it to hear its name, tap the picture to hear the word.
export default function ColorDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const color = findColor(id) ?? somaliColors[0];
  const index = somaliColors.indexOf(color);
  const { width, height } = useWindowDimensions();
  const circleAnim = useBounce();
  const wordAnim = useBounce();

  usePlayOnOpen(color.audio);

  useEffect(() => {
    markColorOpened(color.id);
    circleAnim.popIn();
    wordAnim.popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [color.id]);

  // ◀ / ▶ wrap around, so there is never a dead end.
  const goTo = (step: number) => {
    const next = somaliColors[(index + step + somaliColors.length) % somaliColors.length];
    playSfx(sfx.tap);
    router.setParams({ id: next.id });
  };

  const bigSize = Math.min(width * 0.6, height * 0.25, 260);

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader />

      <View style={styles.middle}>
        <Pressable
          onPress={() => {
            circleAnim.bounce();
            playSound(color.audio, sfx.tap);
          }}
          accessibilityRole="button"
          accessibilityLabel={color.word}
          style={styles.center}>
          <Animated.View style={circleAnim.style}>
            <ColorCircle color={color} size={bigSize} />
          </Animated.View>
          <View style={styles.wordRow}>
            <Text style={styles.colorWord}>{color.word}</Text>
            <Icon name="speaker" size={36} tint={colors.midabada} />
          </View>
        </Pressable>

        <Pressable
          onPress={() => {
            wordAnim.bounce();
            playSound(color.example.audio, sfx.tap);
          }}
          accessibilityRole="button"
          accessibilityLabel={color.example.word}>
          <Animated.View style={[styles.wordCard, wordAnim.style]}>
            <Illustration name={color.example.picture} size={Math.min(120, height * 0.15)} />
            <Text style={styles.word}>{color.example.word}</Text>
          </Animated.View>
        </Pressable>
      </View>

      <ArrowNav
        color={color.hex}
        arrowColor={color.textHex}
        position={index + 1}
        total={somaliColors.length}
        onPrevious={() => goTo(-1)}
        onNext={() => goTo(1)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  middle: { flex: 1, alignItems: 'center', justifyContent: 'space-evenly', paddingHorizontal: SCREEN_PADDING },
  center: { alignItems: 'center', gap: spacing.sm },
  wordRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  colorWord: { ...type.title, fontSize: fontSize.xxl },
  wordCard: {
    minWidth: 220,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.xl,
    borderWidth: borderWidth.thick,
    borderColor: colors.muted,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  word: { ...type.title, fontSize: fontSize.xxl - 4 },
});

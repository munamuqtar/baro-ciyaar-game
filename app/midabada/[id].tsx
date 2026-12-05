import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import ArrowNav from '@/components/ArrowNav';
import ColorCircle from '@/components/ColorCircle';
import ScreenHeader from '@/components/ScreenHeader';
import { colors } from '@/components/theme';
import { findColor, somaliColors } from '@/data/colors';
import { sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { markColorOpened } from '@/store/progress';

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

  const bigSize = Math.min(width * 0.62, height * 0.27, 280);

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
          <Text style={styles.colorWord}>{color.word} 🔊</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            wordAnim.bounce();
            playSound(color.example.audio, sfx.tap);
          }}
          accessibilityRole="button"
          accessibilityLabel={color.example.word}>
          <Animated.View style={[styles.wordCard, wordAnim.style]}>
            <Text style={styles.emoji}>{color.example.emoji}</Text>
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
  middle: { flex: 1, alignItems: 'center', justifyContent: 'space-evenly', paddingHorizontal: 16 },
  center: { alignItems: 'center', gap: 8 },
  colorWord: { fontSize: 40, fontWeight: '900', color: colors.text },
  wordCard: {
    minWidth: 220,
    minHeight: 150,
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 36,
    borderWidth: 6,
    borderColor: colors.muted,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 80 },
  word: { fontSize: 36, fontWeight: '900', color: colors.text },
});

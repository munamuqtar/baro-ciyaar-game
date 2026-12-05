import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import ArrowNav from '@/components/ArrowNav';
import { letterColor } from '@/components/LetterCard';
import Icon from '@/components/illustrations/Icon';
import Illustration from '@/components/illustrations/Illustration';
import ScreenHeader from '@/components/ScreenHeader';
import { consonants, findLetter, letters, vowels } from '@/data/letters';
import { sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { markLetterOpened } from '@/store/progress';
import { borderWidth, colors, fontSize, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

// One letter, very big: tap it to hear it, tap the picture to hear the word.
export default function LetterDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const letter = findLetter(id) ?? letters[0];
  const { width, height } = useWindowDimensions();
  const letterAnim = useBounce();
  const wordAnim = useBounce();

  // Moving with Next / Previous stays inside the same group (consonants or vowels)
  // and wraps around, so the child never hits a dead end.
  const group = letter.type === 'shibbane' ? consonants : vowels;
  const index = group.indexOf(letter);
  const color = letterColor(letter);

  usePlayOnOpen(letter.audio);

  useEffect(() => {
    markLetterOpened(letter.id);
    letterAnim.popIn();
    wordAnim.popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [letter.id]);

  const goTo = (step: number) => {
    const next = group[(index + step + group.length) % group.length];
    playSfx(sfx.tap);
    router.setParams({ id: next.id });
  };

  const bigSize = Math.min(width * 0.72, height * 0.3, 320);
  const twoChars = letter.upper.length > 1;
  const pictureSize = Math.min(130, height * 0.16);

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader />

      <View style={styles.middle}>
        <Pressable
          onPress={() => {
            letterAnim.bounce();
            playSound(letter.audio, sfx.tap);
          }}
          accessibilityRole="button"
          accessibilityLabel={`${letter.upper} ${letter.lower}`}>
          <Animated.View
            style={[styles.letterBox, { width: bigSize, height: bigSize, backgroundColor: color }, letterAnim.style]}>
            <Text style={[styles.letterText, { fontSize: bigSize * (twoChars ? 0.36 : 0.48) }]} numberOfLines={1} adjustsFontSizeToFit>
              {letter.upper}
              <Text style={styles.letterLower}> {letter.lower}</Text>
            </Text>
            <View style={styles.speaker}>
              <Icon name="speaker" size={30} tint={colors.white} />
            </View>
          </Animated.View>
        </Pressable>

        <Pressable
          onPress={() => {
            wordAnim.bounce();
            playSound(letter.wordAudio, sfx.tap);
          }}
          accessibilityRole="button"
          accessibilityLabel={letter.word}>
          <Animated.View style={[styles.wordCard, { borderColor: color }, wordAnim.style]}>
            <Illustration name={letter.picture} size={pictureSize} />
            <Text style={styles.word}>
              <Text style={{ color }}>{letter.lower}</Text>
              {letter.word.slice(letter.lower.length)}
            </Text>
          </Animated.View>
        </Pressable>
      </View>

      <ArrowNav
        color={color}
        position={index + 1}
        total={group.length}
        onPrevious={() => goTo(-1)}
        onNext={() => goTo(1)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  middle: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: SCREEN_PADDING,
  },
  letterBox: {
    borderRadius: radius.xxl,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: borderWidth.thick + 2,
    borderColor: colors.border,
    ...shadows.lg,
  },
  letterText: { ...type.display },
  letterLower: { opacity: 0.85 },
  speaker: { position: 'absolute', bottom: spacing.sm, right: spacing.md },
  wordCard: {
    minWidth: 220,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    borderRadius: radius.xl,
    borderWidth: borderWidth.thick,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  word: { ...type.title, fontSize: fontSize.xxl },
});

import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { letterColor } from '@/components/LetterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { colors, MIN_TOUCH } from '@/components/theme';
import { consonants, findLetter, letters, vowels } from '@/data/letters';
import { sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { markLetterOpened } from '@/store/progress';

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
            <Text style={styles.speaker}>🔊</Text>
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
            <Text style={styles.emoji}>{letter.emoji}</Text>
            <Text style={styles.word}>
              <Text style={{ color }}>{letter.lower}</Text>
              {letter.word.slice(letter.lower.length)}
            </Text>
          </Animated.View>
        </Pressable>
      </View>

      <View style={styles.navRow}>
        <ArrowButton arrow="◀" label="Hore" color={color} onPress={() => goTo(-1)} />
        <Text style={styles.counter}>
          {index + 1} / {group.length}
        </Text>
        <ArrowButton arrow="▶" label="Xiga" color={color} onPress={() => goTo(1)} />
      </View>
    </SafeAreaView>
  );
}

function ArrowButton({ arrow, label, color, onPress }: { arrow: string; label: string; color: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.arrowButton, { backgroundColor: color }, pressed && styles.pressed]}>
      <Text style={styles.arrowText}>{arrow}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  middle: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingHorizontal: 16,
  },
  letterBox: {
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
  },
  letterText: { color: colors.white, fontWeight: '900' },
  letterLower: { opacity: 0.85 },
  speaker: { position: 'absolute', bottom: 10, right: 14, fontSize: 26 },
  wordCard: {
    minWidth: 220,
    minHeight: 160,
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 36,
    borderWidth: 6,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 84 },
  word: { fontSize: 38, fontWeight: '900', color: colors.text },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 16,
    paddingTop: 8,
  },
  arrowButton: {
    width: 100,
    height: Math.max(MIN_TOUCH, 90),
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  pressed: { transform: [{ scale: 0.92 }] },
  arrowText: { fontSize: 44, color: colors.white, fontWeight: '900' },
  counter: { fontSize: 22, fontWeight: '800', color: colors.text, opacity: 0.6 },
});

import { router } from 'expo-router';
import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AudioKey } from '@/data/types';
import { useBounce } from '@/hooks/useBounce';
import { GRID_GAP, SCREEN_PADDING } from '@/hooks/useCardSize';
import type { Feedback } from '@/hooks/useQuizRound';
import { hasSound, playSound } from '@/hooks/useSound';
import BigCard from './BigCard';
import Celebration from './Celebration';
import PopBanner from './PopBanner';
import ScreenHeader from './ScreenHeader';
import { colors, MIN_TOUCH } from './theme';

type Props = {
  title: string;
  quiz: {
    round: unknown[];
    qIndex: number;
    done: boolean;
    earned: number;
    feedback: Feedback;
    feedbackCount: number;
    playAgain: () => void;
  };
  prompt: ReactNode; // what to look at (target letter, group of animals…)
  promptText: string; // the question in words, e.g. "Imisa ayaa jira?"
  promptAudio: AudioKey;
  children: ReactNode; // the answer cards (use <AnswerCard />)
};

// Shared layout for every Ciyaar quiz: header, progress dots, the prompt,
// the answer cards, gentle feedback — and the Hambalyo! screen at the end.
export default function QuizScreen({ title, quiz, prompt, promptText, promptAudio, children }: Props) {
  if (quiz.done) {
    return (
      <SafeAreaView style={styles.screen}>
        <Celebration stars={quiz.earned} onAgain={quiz.playAgain} onHome={() => router.dismissTo('/')} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title={title} />

      {/* Progress dots: one per question */}
      <View style={styles.dots}>
        {quiz.round.map((_, i) => (
          <View key={i} style={[styles.dot, i < quiz.qIndex && styles.dotDone, i === quiz.qIndex && styles.dotNow]} />
        ))}
      </View>

      <View style={styles.prompt}>
        {prompt}
        <View style={styles.promptRow}>
          <Text style={styles.promptText} numberOfLines={1} adjustsFontSizeToFit>
            {promptText}
          </Text>
          {/* 🔊 only when the question is recorded, so it never does nothing */}
          {hasSound(promptAudio) ? (
            <Pressable
              onPress={() => playSound(promptAudio)}
              accessibilityRole="button"
              accessibilityLabel={promptText}
              style={({ pressed }) => [styles.replay, pressed && styles.pressed]}>
              <Text style={styles.replayIcon}>🔊</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View style={styles.answers}>{children}</View>

      <View style={styles.feedbackArea}>
        {quiz.feedback !== 'none' ? (
          <PopBanner
            key={quiz.feedbackCount}
            text={quiz.feedback === 'correct' ? 'Waa sax! 🌟' : 'Isku day mar kale!'}
            color={quiz.feedback === 'correct' ? colors.success : colors.gentle}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

type AnswerProps = {
  size: number;
  onAnswer: () => boolean; // true = right (bounce), false = wrong (gentle wiggle)
  // Either a colored card with a label (letters, numbers)…
  label?: string;
  color?: string;
  fontRatio?: number;
  // …or any custom content (e.g. a color circle) with a spoken/accessible name.
  children?: ReactNode;
  accessibilityLabel?: string;
};

// One answer card: pops in, bounces when right, wiggles when wrong.
// Give it a `key` that changes per question (quiz.questionKey) so it pops in again.
export function AnswerCard({ label, color, size, fontRatio = 0.55, onAnswer, children, accessibilityLabel }: AnswerProps) {
  const { style, popIn, bounce, shake } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPress = () => (onAnswer() ? bounce() : shake());

  return (
    <Animated.View style={style}>
      {children ? (
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          style={[styles.customAnswer, { width: Math.max(size, MIN_TOUCH), minHeight: Math.max(size, MIN_TOUCH) }]}>
          {children}
        </Pressable>
      ) : (
        <BigCard
          label={label ?? ''}
          color={color ?? colors.xarfaha}
          width={size}
          height={size * 1.3}
          fontRatio={fontRatio}
          onPress={onPress}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 10, paddingVertical: 8 },
  dot: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.muted },
  dotDone: { backgroundColor: colors.star },
  dotNow: { backgroundColor: colors.xarfaha, transform: [{ scale: 1.3 }] },
  prompt: { alignItems: 'center', gap: 8, paddingHorizontal: SCREEN_PADDING, paddingTop: 4 },
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: MIN_TOUCH,
  },
  promptText: { flexShrink: 1, fontSize: 30, fontWeight: '900', color: colors.text, textAlign: 'center' },
  replay: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    borderRadius: MIN_TOUCH / 2,
    backgroundColor: colors.white,
    borderWidth: 4,
    borderColor: colors.xarfaha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  replayIcon: { fontSize: 34 },
  pressed: { transform: [{ scale: 0.92 }] },
  answers: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: GRID_GAP,
    paddingHorizontal: SCREEN_PADDING,
  },
  customAnswer: { alignItems: 'center', justifyContent: 'center' },
  feedbackArea: { minHeight: 96, alignItems: 'center', justifyContent: 'center', paddingBottom: 20 },
});

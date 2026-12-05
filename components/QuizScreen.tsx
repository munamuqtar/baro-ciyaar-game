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
          <FeedbackBanner key={quiz.feedbackCount} correct={quiz.feedback === 'correct'} />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

type AnswerProps = {
  label: string;
  color: string;
  size: number;
  fontRatio?: number;
  onAnswer: () => boolean; // true = right (bounce), false = wrong (gentle wiggle)
};

// One answer card: pops in, bounces when right, wiggles when wrong.
// Give it a `key` that changes per question (quiz.questionKey) so it pops in again.
export function AnswerCard({ label, color, size, fontRatio = 0.55, onAnswer }: AnswerProps) {
  const { style, popIn, bounce, shake } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={style}>
      <BigCard
        label={label}
        color={color}
        width={size}
        height={size * 1.3}
        fontRatio={fontRatio}
        onPress={() => (onAnswer() ? bounce() : shake())}
      />
    </Animated.View>
  );
}

function FeedbackBanner({ correct }: { correct: boolean }) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[styles.banner, { backgroundColor: correct ? colors.success : colors.gentle }, style]}>
      <Text style={styles.bannerText}>{correct ? 'Waa sax! 🌟' : 'Isku day mar kale!'}</Text>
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
  feedbackArea: { minHeight: 96, alignItems: 'center', justifyContent: 'center', paddingBottom: 20 },
  banner: { paddingHorizontal: 28, paddingVertical: 16, borderRadius: 32 },
  bannerText: { fontSize: 30, fontWeight: '900', color: colors.white },
});

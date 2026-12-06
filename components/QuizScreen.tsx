import { router } from 'expo-router';
import { useEffect, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { AudioKey } from '@/data/types';
import { useBounce } from '@/hooks/useBounce';
import type { Feedback } from '@/hooks/useQuizRound';
import { hasSound, playSound } from '@/hooks/useSound';
import { borderWidth, colors, GRID_GAP, MIN_TOUCH, pressedScale, radius, SCREEN_PADDING, spacing, type } from '@/theme';
import BigCard from './BigCard';
import Celebration from './Celebration';
import Geelo, { type GeeloMood } from './geelo/Geelo';
import Icon from './illustrations/Icon';
import PopBanner from './PopBanner';
import ScreenHeader from './ScreenHeader';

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
  newLevel?: number; // shown on the Hambalyo! screen when the round opened a new level
};

// Geelo reacts to the child: thinks while waiting, hops when right,
// and nods kindly ("you can do it!") when wrong.
const GEELO_MOOD: Record<Feedback, GeeloMood> = { none: 'thinking', correct: 'happy', wrong: 'encourage' };
const GEELO_SIZE = 104;

// Shared layout for every Ciyaar quiz: header, progress dots, the prompt,
// the answer cards, Geelo with gentle feedback — and the Hambalyo! screen at the end.
export default function QuizScreen({ title, quiz, prompt, promptText, promptAudio, children, newLevel }: Props) {
  if (quiz.done) {
    return (
      <SafeAreaView style={styles.screen}>
        <Celebration stars={quiz.earned} newLevel={newLevel} onAgain={quiz.playAgain} onHome={() => router.dismissTo('/')} />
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
          <Text style={styles.promptText} numberOfLines={2} adjustsFontSizeToFit>
            {promptText}
          </Text>
          {/* the speaker only shows when the question is recorded, so it never does nothing */}
          {hasSound(promptAudio) ? (
            <Pressable
              onPress={() => playSound(promptAudio)}
              accessibilityRole="button"
              accessibilityLabel={promptText}
              style={({ pressed }) => [styles.replay, pressed && pressedScale.small]}>
              <Icon name="speaker" size={44} tint={colors.xarfaha} />
            </Pressable>
          ) : null}
        </View>
      </View>

      <View style={styles.answers}>{children}</View>

      <View style={styles.feedbackArea}>
        <Geelo size={GEELO_SIZE} mood={GEELO_MOOD[quiz.feedback]} replay={quiz.feedbackCount} />
        <View style={styles.bubble}>
          {quiz.feedback !== 'none' ? (
            <PopBanner
              key={quiz.feedbackCount}
              text={quiz.feedback === 'correct' ? 'Waa sax!' : 'Isku day mar kale!'}
              icon={quiz.feedback === 'correct' ? 'star' : undefined}
              color={quiz.feedback === 'correct' ? colors.success : colors.gentle}
            />
          ) : null}
        </View>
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
          height={size * 1.25}
          fontRatio={fontRatio}
          onPress={onPress}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm, paddingVertical: spacing.xs },
  dot: { width: 18, height: 18, borderRadius: radius.round, backgroundColor: colors.muted },
  dotDone: { backgroundColor: colors.star },
  dotNow: { backgroundColor: colors.xarfaha, transform: [{ scale: 1.3 }] },
  prompt: { alignItems: 'center', gap: spacing.xs, paddingHorizontal: SCREEN_PADDING, paddingTop: spacing.xs },
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    minHeight: MIN_TOUCH,
  },
  promptText: { ...type.title, flexShrink: 1, textAlign: 'center' },
  replay: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.regular,
    borderColor: colors.xarfaha,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answers: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: GRID_GAP,
    paddingHorizontal: SCREEN_PADDING,
  },
  customAnswer: { alignItems: 'center', justifyContent: 'center' },
  feedbackArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: spacing.md,
    minHeight: GEELO_SIZE + spacing.md,
  },
  bubble: { flex: 1, alignItems: 'flex-start' },
});

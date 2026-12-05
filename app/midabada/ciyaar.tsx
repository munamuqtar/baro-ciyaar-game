import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import ColorCircle from '@/components/ColorCircle';
import QuizScreen, { AnswerCard } from '@/components/QuizScreen';
import type { SomaliColor } from '@/data/colors';
import { makeColorRound, type ColorQuestion } from '@/data/colorQuiz';
import { colorPrompt } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { useCardSize } from '@/hooks/useCardSize';
import { useQuizRound } from '@/hooks/useQuizRound';
import { finishQuizRound, quizRoundsPlayed } from '@/store/progress';
import { borderWidth, colors, fontSize, radius, shadows, spacing, type } from '@/theme';

// Midabada Ciyaar: "Taabo midabka cas" → tap the red circle.
// The color is also shown at the top, so it works without audio.
export default function ColorQuizScreen() {
  const quiz = useQuizRound<ColorQuestion, SomaliColor>({
    makeRound: () => makeColorRound(quizRoundsPlayed('colors')),
    isCorrect: (q, c) => c.id === q.answer.id,
    promptAudio: (q) => colorPrompt(q.answer).audio,
    onRoundFinished: () => finishQuizRound('colors'),
  });
  const { cardSize } = useCardSize(3);
  const { question } = quiz;
  const prompt = colorPrompt(question.answer);

  return (
    <QuizScreen
      title="Ciyaar"
      quiz={quiz}
      promptText={prompt.text}
      promptAudio={prompt.audio}
      prompt={<ColorTarget key={quiz.questionKey} color={question.answer} />}>
      {question.options.map((option) => (
        <AnswerCard
          key={`${quiz.questionKey}-${option.id}`}
          size={cardSize}
          accessibilityLabel={option.word}
          onAnswer={() => quiz.answer(option)}>
          <ColorCircle color={option} size={cardSize} />
        </AnswerCard>
      ))}
    </QuizScreen>
  );
}

// The color to find: a small sample + its name, on a white card.
function ColorTarget({ color }: { color: SomaliColor }) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[styles.target, style]}>
      <ColorCircle color={color} size={64} />
      <Text style={styles.targetWord}>{color.word}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  target: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    borderWidth: borderWidth.thick,
    borderColor: colors.midabada,
    backgroundColor: colors.surface,
    ...shadows.md,
  },
  targetWord: { ...type.title, fontSize: fontSize.huge - 6 },
});

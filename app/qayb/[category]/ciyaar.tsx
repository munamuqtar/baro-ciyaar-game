import { useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';

import Illustration from '@/components/illustrations/Illustration';
import QuizScreen, { AnswerCard } from '@/components/QuizScreen';
import { ENGINE_CATEGORIES, findEngineCategory } from '@/data/categories';
import type { CategoryItem } from '@/data/categories/types';
import { makeCategoryRound, type CategoryQuestion } from '@/data/categoryQuiz';
import { useBounce } from '@/hooks/useBounce';
import { useCardSize } from '@/hooks/useCardSize';
import { useQuizRound } from '@/hooks/useQuizRound';
import { borderWidth, categoryColors, colors, radius, shadows, spacing } from '@/theme';

// The quiz of ANY engine category: "Taabo geela" + a target at the top
// (the picture's dark shape, or the picture itself) + 3 pictures to choose from.
// Same rules as every quiz: +1 star per right answer, gentle retry, Hambalyo!
export default function CategoryQuizScreen() {
  const params = useLocalSearchParams<{ category: string }>();
  const category = findEngineCategory(params.category) ?? ENGINE_CATEGORIES[0];
  const quiz = useQuizRound<CategoryQuestion, CategoryItem>({
    makeRound: () => makeCategoryRound(category.items),
    isCorrect: (q, choice) => choice.id === q.answer.id,
    promptAudio: (q) => q.answer.prompt.audio,
    game: `cat:${category.id}`,
  });
  const { cardSize } = useCardSize(3);
  const { height } = useWindowDimensions();
  const { question } = quiz;
  const color = categoryColors[category.color];

  return (
    <QuizScreen
      title={category.title}
      quiz={quiz}
      promptText={question.answer.prompt.text}
      promptAudio={question.answer.prompt.audio}
      prompt={
        <Target
          key={quiz.questionKey}
          item={question.answer}
          silhouette={category.quizTarget === 'silhouette'}
          size={Math.max(90, Math.min(130, height * 0.15))}
          color={color}
        />
      }>
      {question.options.map((option) => (
        <AnswerCard key={`${quiz.questionKey}-${option.id}`} size={cardSize} accessibilityLabel={option.word} onAnswer={() => quiz.answer(option)}>
          <Animated.View style={[styles.option, { width: cardSize, borderColor: color }]}>
            <Illustration name={option.picture} size={cardSize * 0.8} />
          </Animated.View>
        </AnswerCard>
      ))}
    </QuizScreen>
  );
}

function Target({ item, silhouette, size, color }: { item: CategoryItem; silhouette: boolean; size: number; color: string }) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[styles.target, { borderColor: color }, style]}>
      <Illustration name={item.picture} size={size} silhouette={silhouette} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  target: {
    padding: spacing.sm,
    borderRadius: radius.xl,
    borderWidth: borderWidth.thick,
    backgroundColor: colors.surface,
    ...shadows.md,
  },
  option: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderRadius: radius.lg,
    borderWidth: borderWidth.regular,
    backgroundColor: colors.surface,
  },
});

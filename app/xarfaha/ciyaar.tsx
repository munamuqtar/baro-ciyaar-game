import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';
import Animated from 'react-native-reanimated';

import { letterColor, letterFontRatio, letterLabel } from '@/components/LetterCard';
import QuizScreen, { AnswerCard } from '@/components/QuizScreen';
import { colors } from '@/components/theme';
import type { Letter } from '@/data/letters';
import { makeLetterRound, type LetterQuestion } from '@/data/letterQuiz';
import { quizPrompt } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { useCardSize } from '@/hooks/useCardSize';
import { useQuizRound } from '@/hooks/useQuizRound';
import { finishQuizRound, quizRoundsPlayed } from '@/store/progress';

// Xarfaha Ciyaar: a big target letter at the top ("D") → find the same one below.
// Works without audio; no losing, only stars.
export default function LetterQuizScreen() {
  const quiz = useQuizRound<LetterQuestion, Letter>({
    makeRound: () => makeLetterRound(quizRoundsPlayed('letters')),
    isCorrect: (q, letter) => letter.id === q.answer.id,
    promptAudio: (q) => quizPrompt(q.answer, q.form).audio,
    onRoundFinished: () => finishQuizRound('letters'),
  });
  const { cardSize } = useCardSize(3);
  const { height } = useWindowDimensions();
  const { question } = quiz;
  const prompt = quizPrompt(question.answer, question.form);

  return (
    <QuizScreen
      title="Ciyaar"
      quiz={quiz}
      promptText={prompt.text}
      promptAudio={prompt.audio}
      prompt={
        <TargetCard
          key={quiz.questionKey}
          text={letterLabel(question.answer, question.form)}
          size={Math.max(110, Math.min(150, height * 0.17))}
        />
      }>
      {question.options.map((option) => (
        <AnswerCard
          key={`${quiz.questionKey}-${option.id}`}
          label={letterLabel(option, question.form)}
          fontRatio={letterFontRatio(option, question.form)}
          color={letterColor(option)}
          size={cardSize}
          onAnswer={() => quiz.answer(option)}
        />
      ))}
    </QuizScreen>
  );
}

// The big letter to find. White on purpose: if it had the answer's card color,
// children could match colors instead of letter shapes.
function TargetCard({ text, size }: { text: string; size: number }) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[styles.targetCard, { width: size, height: size }, style]}>
      <Text style={[styles.targetText, { fontSize: size * (text.length > 1 ? 0.45 : 0.6) }]} numberOfLines={1} adjustsFontSizeToFit>
        {text}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  targetCard: {
    borderRadius: 36,
    borderWidth: 6,
    borderColor: colors.xarfaha,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  targetText: { fontWeight: '900', color: colors.text },
});

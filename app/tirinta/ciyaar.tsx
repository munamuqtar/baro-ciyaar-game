import AnimalGroup from '@/components/AnimalGroup';
import QuizScreen, { AnswerCard } from '@/components/QuizScreen';
import { numberColor } from '@/components/theme';
import { makeCountingRound, type CountingQuestion } from '@/data/countingQuiz';
import { phrases } from '@/data/phrases';
import { useCardSize } from '@/hooks/useCardSize';
import { useQuizRound } from '@/hooks/useQuizRound';
import { finishQuizRound } from '@/store/progress';

// Tirinta Ciyaar: count the animals, then tap the right number.
// Starts with 1–5, later questions go up to 10. No losing, only stars.
export default function CountingQuizScreen() {
  const quiz = useQuizRound<CountingQuestion, number>({
    makeRound: makeCountingRound,
    isCorrect: (q, value) => value === q.answer.value,
    promptAudio: () => phrases.imisaAyaaJira.audio,
    onRoundFinished: () => finishQuizRound('counting'),
  });
  const { cardSize } = useCardSize(3);
  const { question } = quiz;

  return (
    <QuizScreen
      title="Ciyaar"
      quiz={quiz}
      promptText={phrases.imisaAyaaJira.text}
      promptAudio={phrases.imisaAyaaJira.audio}
      prompt={<AnimalGroup key={quiz.questionKey} emoji={question.animal} count={question.answer.value} />}>
      {question.options.map((value) => (
        <AnswerCard
          key={`${quiz.questionKey}-${value}`}
          label={String(value)}
          color={numberColor(value)}
          size={cardSize}
          onAnswer={() => quiz.answer(value)}
        />
      ))}
    </QuizScreen>
  );
}

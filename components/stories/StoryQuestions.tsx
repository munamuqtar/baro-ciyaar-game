import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { shuffle } from '@/data/random';
import { questionAudio, type Story, type StoryOption } from '@/data/stories/types';
import { useCardSize } from '@/hooks/useCardSize';
import { useQuizRound } from '@/hooks/useQuizRound';
import { markStoryFinished } from '@/store/progress';
import { borderWidth, cardColor, colors, radius, spacing, type } from '@/theme';
import Geelo from '../geelo/Geelo';
import Illustration from '../illustrations/Illustration';
import QuizScreen, { AnswerCard } from '../QuizScreen';
import StoryScene, { SCENE_RATIO } from './StoryScene';

type Question = { index: number; text: string; options: StoryOption[]; answer: StoryOption };

// The story's questions in a random answer order (the right answer is not always first).
function makeRound(story: Story): Question[] {
  return story.questions.map((q, index) => ({
    index,
    text: q.text,
    options: shuffle(q.options),
    answer: q.options[q.answer],
  }));
}

// Questions after a story — same rules as every quiz: +1 star per right answer,
// a gentle "try again", and Hambalyo! at the end.
export default function StoryQuestions({ story }: { story: Story }) {
  const quiz = useQuizRound<Question, StoryOption>({
    makeRound: () => makeRound(story),
    isCorrect: (q, option) => option === q.answer,
    promptAudio: (q) => questionAudio(story.id, q.index),
    game: 'stories',
  });
  const { cardSize } = useCardSize(3);
  const { height } = useWindowDimensions();
  const { question } = quiz;

  useEffect(() => {
    if (quiz.done) markStoryFinished(story.id);
  }, [quiz.done, story.id]);

  const sceneWidth = Math.min(220, (height * 0.18) / SCENE_RATIO);

  return (
    <QuizScreen
      title="Su’aalo"
      quiz={quiz}
      promptText={question.text}
      promptAudio={questionAudio(story.id, question.index)}
      prompt={<StoryScene scene={story.cover ?? story.pages[0].picture} width={sceneWidth} />}>
      {question.options.map((option, i) =>
        'letter' in option ? (
          <AnswerCard
            key={`${quiz.questionKey}-${i}`}
            label={option.letter}
            color={cardColor(option.letter.charCodeAt(0))}
            size={cardSize}
            onAnswer={() => quiz.answer(option)}
          />
        ) : (
          <AnswerCard
            key={`${quiz.questionKey}-${i}`}
            size={cardSize}
            accessibilityLabel={option.label}
            onAnswer={() => quiz.answer(option)}>
            <View style={[styles.option, { width: cardSize }]}>
              {option.picture === 'geelo' ? (
                <Geelo size={cardSize * 0.78} />
              ) : (
                <Illustration name={option.picture} size={cardSize * 0.78} />
              )}
              <Text style={styles.label} numberOfLines={1} adjustsFontSizeToFit>
                {option.label}
              </Text>
            </View>
          </AnswerCard>
        ),
      )}
    </QuizScreen>
  );
}

const styles = StyleSheet.create({
  option: {
    alignItems: 'center',
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.regular,
    borderColor: colors.border,
  },
  label: { ...type.heading },
});

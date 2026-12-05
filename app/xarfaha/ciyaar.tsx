import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import Celebration from '@/components/Celebration';
import LetterCard, { letterColor } from '@/components/LetterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { colors, MIN_TOUCH } from '@/components/theme';
import type { Letter } from '@/data/letters';
import { phrases, quizPrompt, sfx } from '@/data/phrases';
import { letterInForm, makeRound, type LetterForm } from '@/data/quiz';
import { useBounce } from '@/hooks/useBounce';
import { hasSound, playSfx, playSound } from '@/hooks/useSound';
import { addStars, finishQuizRound, getProgress } from '@/store/progress';

type Feedback = 'none' | 'correct' | 'wrong';

// Ciyaar: a big target letter at the top ("D") → find the same one below.
// Works without audio; no losing, only stars.
export default function CiyaarScreen() {
  const [round, setRound] = useState(() => makeRound(getProgress().quizRounds));
  const [roundNumber, setRoundNumber] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [earned, setEarned] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>('none');
  const [feedbackCount, setFeedbackCount] = useState(0); // re-runs the pop animation
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const locked = useRef(false); // true while showing "Waa sax!" so fast double taps don't count twice
  const { width, height } = useWindowDimensions();

  const done = qIndex >= round.length;
  const question = round[Math.min(qIndex, round.length - 1)];
  const prompt = quizPrompt(question.answer, question.form);
  const canReplay = hasSound(prompt.audio);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  // Clear pending timers when leaving the screen.
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  // Speak the question each time a new one appears.
  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => playSound(prompt.audio), 400);
    return () => clearTimeout(t);
  }, [prompt.audio, roundNumber, qIndex, done]);

  const answer = (letter: Letter): boolean => {
    if (locked.current) return true; // already moving on, ignore extra taps
    setFeedbackCount((n) => n + 1);

    if (letter.id !== question.answer.id) {
      setFeedback('wrong');
      playSound(phrases.iskuDay.audio, sfx.tap);
      return false;
    }

    locked.current = true;
    setFeedback('correct');
    setEarned((n) => n + 1);
    addStars(1);
    playSfx(sfx.success);
    later(() => playSound(phrases.waaSax.audio), 450);
    later(() => {
      locked.current = false;
      setFeedback('none');
      const next = qIndex + 1;
      setQIndex(next);
      if (next >= round.length) {
        finishQuizRound();
        playSfx(sfx.success);
        later(() => playSound(phrases.hambalyo.audio), 500);
      }
    }, 1700);
    return true;
  };

  const playAgain = () => {
    locked.current = false;
    setRound(makeRound(getProgress().quizRounds));
    setRoundNumber((n) => n + 1);
    setQIndex(0);
    setEarned(0);
    setFeedback('none');
  };

  if (done) {
    return (
      <SafeAreaView style={styles.screen}>
        <Celebration stars={earned} onAgain={playAgain} onHome={() => router.dismissTo('/')} />
      </SafeAreaView>
    );
  }

  const cardSize = Math.max(MIN_TOUCH, Math.floor((Math.min(width, 600) - 32 - 2 * 14) / 3));
  const targetSize = Math.max(110, Math.min(150, height * 0.17));

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Ciyaar" />

      {/* Progress dots: one per question */}
      <View style={styles.dots}>
        {round.map((q, i) => (
          <View key={q.answer.id} style={[styles.dot, i < qIndex && styles.dotDone, i === qIndex && styles.dotNow]} />
        ))}
      </View>

      {/* The letter to find, big, plus the question text (and 🔊 when recorded) */}
      <View style={styles.target}>
        <TargetCard
          key={`${roundNumber}-${qIndex}`}
          text={letterInForm(question.answer, question.form)}
          size={targetSize}
        />
        <View style={styles.promptRow}>
          <Text style={styles.prompt} numberOfLines={1} adjustsFontSizeToFit>
            {prompt.text}
          </Text>
          {canReplay ? (
            <Pressable
              onPress={() => playSound(prompt.audio)}
              accessibilityRole="button"
              accessibilityLabel={prompt.text}
              style={({ pressed }) => [styles.replay, pressed && styles.pressed]}>
              <Text style={styles.replayIcon}>🔊</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View style={styles.cards}>
        {question.options.map((option) => (
          <QuizOption
            key={`${roundNumber}-${qIndex}-${option.id}`}
            letter={option}
            form={question.form}
            size={cardSize}
            onAnswer={answer}
          />
        ))}
      </View>

      <View style={styles.feedbackArea}>
        {feedback !== 'none' ? <FeedbackBanner key={feedbackCount} correct={feedback === 'correct'} /> : null}
      </View>
    </SafeAreaView>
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

type OptionProps = { letter: Letter; form: LetterForm; size: number; onAnswer: (l: Letter) => boolean };

function QuizOption({ letter, form, size, onAnswer }: OptionProps) {
  const { style, popIn, bounce, shake } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={style}>
      <LetterCard
        letter={letter}
        form={form}
        color={letterColor(letter)}
        size={size}
        style={{ height: size * 1.3 }}
        onPress={() => (onAnswer(letter) ? bounce() : shake())}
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
  target: { alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingTop: 4 },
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
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: MIN_TOUCH,
  },
  prompt: { flexShrink: 1, fontSize: 30, fontWeight: '900', color: colors.text, textAlign: 'center' },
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
  cards: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    paddingHorizontal: 16,
  },
  feedbackArea: { minHeight: 96, alignItems: 'center', justifyContent: 'center', paddingBottom: 20 },
  banner: { paddingHorizontal: 28, paddingVertical: 16, borderRadius: 32 },
  bannerText: { fontSize: 30, fontWeight: '900', color: colors.white },
});

import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import Celebration from '@/components/Celebration';
import LetterCard, { letterColor } from '@/components/LetterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { colors, MIN_TOUCH } from '@/components/theme';
import { letters, type Letter } from '@/data/letters';
import { phrases, quizPrompt, sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound } from '@/hooks/useSound';
import { addStars } from '@/store/progress';

const QUESTIONS_PER_ROUND = 5;
const OPTIONS_PER_QUESTION = 3;

type Question = { answer: Letter; options: Letter[] };

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 5 different letters to find, each shown with 2 other random letters.
function makeRound(): Question[] {
  return shuffle(letters)
    .slice(0, QUESTIONS_PER_ROUND)
    .map((answer) => {
      const others = shuffle(letters.filter((l) => l.id !== answer.id)).slice(0, OPTIONS_PER_QUESTION - 1);
      return { answer, options: shuffle([answer, ...others]) };
    });
}

type Feedback = 'none' | 'correct' | 'wrong';

// Ciyaar: "Taabo xarafka B" → tap the right card. No losing, only stars.
export default function CiyaarScreen() {
  const [round, setRound] = useState(makeRound);
  const [roundNumber, setRoundNumber] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [earned, setEarned] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>('none');
  const [feedbackCount, setFeedbackCount] = useState(0); // re-runs the pop animation
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const locked = useRef(false); // true while showing "Waa sax!" so fast double taps don't count twice
  const { width } = useWindowDimensions();

  const done = qIndex >= round.length;
  const question = round[Math.min(qIndex, round.length - 1)];
  const prompt = quizPrompt(question.answer);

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
        playSfx(sfx.success);
        later(() => playSound(phrases.hambalyo.audio), 500);
      }
    }, 1700);
    return true;
  };

  const playAgain = () => {
    locked.current = false;
    setRound(makeRound());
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

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Ciyaar" />

      {/* Progress dots: one per question */}
      <View style={styles.dots}>
        {round.map((q, i) => (
          <View key={q.answer.id} style={[styles.dot, i < qIndex && styles.dotDone, i === qIndex && styles.dotNow]} />
        ))}
      </View>

      {/* The question, with a big button to hear it again */}
      <View style={styles.promptRow}>
        <Text style={styles.prompt} numberOfLines={2} adjustsFontSizeToFit>
          Taabo xarafka <Text style={{ color: letterColor(question.answer) }}>{question.answer.upper}</Text>
        </Text>
        <Pressable
          onPress={() => playSound(prompt.audio, sfx.tap)}
          accessibilityRole="button"
          accessibilityLabel={prompt.text}
          style={({ pressed }) => [styles.replay, pressed && styles.pressed]}>
          <Text style={styles.replayIcon}>🔊</Text>
        </Pressable>
      </View>

      <View style={styles.cards}>
        {question.options.map((option) => (
          <QuizOption
            key={`${roundNumber}-${qIndex}-${option.id}`}
            letter={option}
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

function QuizOption({ letter, size, onAnswer }: { letter: Letter; size: number; onAnswer: (l: Letter) => boolean }) {
  const { style, popIn, bounce, shake } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={style}>
      <LetterCard
        letter={letter}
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
  promptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  prompt: { flexShrink: 1, fontSize: 34, fontWeight: '900', color: colors.text, textAlign: 'center' },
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
  feedbackArea: { minHeight: 110, alignItems: 'center', justifyContent: 'center', paddingBottom: 20 },
  banner: { paddingHorizontal: 28, paddingVertical: 16, borderRadius: 32 },
  bannerText: { fontSize: 30, fontWeight: '900', color: colors.white },
});

import { useEffect, useRef, useState } from 'react';

import { phrases, sfx } from '@/data/phrases';
import type { AudioKey } from '@/data/types';
import { addStars, finishQuizRound, type QuizGame } from '@/store/progress';
import { playSfx, playSound } from './useSound';

export type Feedback = 'none' | 'correct' | 'wrong';

type Options<Q, C> = {
  makeRound: () => Q[]; // builds a new set of questions
  isCorrect: (question: Q, choice: C) => boolean;
  promptAudio: (question: Q) => AudioKey; // spoken automatically for each question
  game: QuizGame; // which game the stars and finished rounds count for
  // Called when the round is finished. Return a recording to say it instead of "Hambalyo!".
  onFinish?: (round: Q[]) => AudioKey | undefined;
};

/**
 * The shared quiz "engine" used by every Ciyaar game:
 * one question at a time, +1 star per right answer, gentle "try again"
 * for wrong answers (never punishes), and a celebration at the end.
 */
export function useQuizRound<Q, C>({ makeRound, isCorrect, promptAudio, game, onFinish }: Options<Q, C>) {
  const [round, setRound] = useState<Q[]>(() => makeRound());
  const [roundNumber, setRoundNumber] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [earned, setEarned] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>('none');
  const [feedbackCount, setFeedbackCount] = useState(0); // changes on every answer → re-runs the pop animation
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const locked = useRef(false); // true while showing "Waa sax!" so fast double taps don't count twice

  const done = qIndex >= round.length;
  const question = round[Math.min(qIndex, round.length - 1)];
  const audio = promptAudio(question);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };

  // Clear pending timers when leaving the screen.
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  // Speak the question each time a new one appears (if it is recorded).
  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => playSound(audio), 400);
    return () => clearTimeout(t);
  }, [audio, roundNumber, qIndex, done]);

  /** Returns true if the choice was right (the card bounces) or false (it wiggles). */
  const answer = (choice: C): boolean => {
    if (locked.current) return true; // already moving on, ignore extra taps
    setFeedbackCount((n) => n + 1);

    if (!isCorrect(question, choice)) {
      setFeedback('wrong');
      playSound(phrases.iskuDay.audio, sfx.tap);
      return false;
    }

    locked.current = true;
    setFeedback('correct');
    setEarned((n) => n + 1);
    addStars(1, game);
    playSfx(sfx.success);
    later(() => playSound(phrases.waaSax.audio), 450);
    later(() => {
      locked.current = false;
      setFeedback('none');
      const next = qIndex + 1;
      setQIndex(next);
      if (next >= round.length) {
        finishQuizRound(game);
        const praise = onFinish?.(round) ?? phrases.hambalyo.audio;
        playSfx(sfx.success);
        later(() => playSound(praise), 500);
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

  return {
    round,
    question,
    qIndex,
    /** Changes for every new question — use it as a React `key` to re-animate cards. */
    questionKey: `${roundNumber}-${qIndex}`,
    promptAudio: audio,
    earned,
    done,
    feedback,
    feedbackCount,
    answer,
    playAgain,
  };
}

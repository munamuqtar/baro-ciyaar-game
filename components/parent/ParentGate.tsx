import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { numbers } from '@/data/numbers';
import { borderWidth, colors, fontSize, pressedScale, radius, shadows, spacing, type } from '@/theme';
import Icon from '../illustrations/Icon';

const HOLD_MS = 3000;

type Props = {
  onPass: () => void;
  onCancel: () => void;
};

// A check that a grown-up is here (small children cannot pass it):
// 1. press and hold a button for 3 seconds, then
// 2. answer a sum written in words ("Toddoba iyo shan waa imisa?") on a number pad.
export default function ParentGate({ onPass, onCancel }: Props) {
  const [step, setStep] = useState<'hold' | 'sum'>('hold');

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Icon name="lock" size={44} />
        <Text style={styles.title}>Waalidka kaliya</Text>
      </View>
      {step === 'hold' ? <HoldStep onDone={() => setStep('sum')} /> : <SumStep onPass={onPass} />}
      <Pressable
        onPress={onCancel}
        accessibilityRole="button"
        style={({ pressed }) => [styles.cancel, pressed && pressedScale.small]}>
        <Text style={styles.cancelText}>Ka noqo</Text>
      </Pressable>
    </View>
  );
}

function HoldStep({ onDone }: { onDone: () => void }) {
  const progress = useSharedValue(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fill = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));

  useEffect(() => () => clearTimeout(timer.current), []);

  const start = () => {
    progress.set(withTiming(1, { duration: HOLD_MS }));
    timer.current = setTimeout(onDone, HOLD_MS);
  };
  const stop = () => {
    clearTimeout(timer.current);
    progress.set(withTiming(0, { duration: 200 }));
  };

  return (
    <>
      <Text style={styles.text}>Riix badhanka oo ku hay 3 ilbiriqsi.</Text>
      <Pressable onPressIn={start} onPressOut={stop} accessibilityRole="button" style={styles.hold}>
        <Animated.View style={[styles.holdFill, fill]} />
        <Text style={styles.holdText}>Riix oo hay</Text>
      </Pressable>
    </>
  );
}

function makeSum() {
  const pick = () => 3 + Math.floor(Math.random() * 7); // 3 … 9
  return { a: pick(), b: pick() };
}

const word = (n: number) => numbers[n - 1].word;
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function SumStep({ onPass }: { onPass: () => void }) {
  const [sum, setSum] = useState(makeSum);
  const [typed, setTyped] = useState('');
  const [wrong, setWrong] = useState(false);

  const press = (key: string) => {
    setWrong(false);
    if (key === 'del') setTyped((t) => t.slice(0, -1));
    else if (key === 'ok') {
      if (Number(typed) === sum.a + sum.b) onPass();
      else {
        setWrong(true);
        setTyped('');
        setSum(makeSum()); // a new question each time
      }
    } else if (typed.length < 2) setTyped((t) => t + key);
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];

  return (
    <>
      <Text style={styles.text}>{capital(`${word(sum.a)} iyo ${word(sum.b)} waa imisa?`)}</Text>
      <View style={[styles.answer, wrong && styles.answerWrong]}>
        <Text style={styles.answerText}>{typed || ' '}</Text>
      </View>
      {wrong ? <Text style={styles.wrongText}>Maya. Isku day mar kale.</Text> : null}
      <View style={styles.pad}>
        {keys.map((k) => (
          <Pressable
            key={k}
            onPress={() => press(k)}
            accessibilityRole="button"
            accessibilityLabel={k === 'del' ? 'Tirtir' : k === 'ok' ? 'Hubi' : k}
            style={({ pressed }) => [styles.key, k === 'ok' && styles.keyOk, pressed && pressedScale.small]}>
            {k === 'del' ? (
              <Icon name="arrowLeft" size={30} tint={colors.textSoft} />
            ) : k === 'ok' ? (
              <Icon name="check" size={32} />
            ) : (
              <Text style={styles.keyText}>{k}</Text>
            )}
          </Pressable>
        ))}
      </View>
    </>
  );
}

const KEY = 72;

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: spacing.lg, padding: spacing.xl },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { ...type.title },
  text: { ...type.label, textAlign: 'center' },
  hold: {
    width: 260,
    height: 80,
    borderRadius: radius.round,
    backgroundColor: colors.muted,
    borderWidth: borderWidth.regular,
    borderColor: colors.back,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  holdFill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: colors.back },
  holdText: { ...type.heading },
  answer: {
    minWidth: 120,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    borderWidth: borderWidth.regular,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  answerWrong: { borderColor: colors.gentle },
  answerText: { ...type.title, fontSize: fontSize.xxl },
  wrongText: { ...type.small, color: colors.gentle },
  pad: { flexDirection: 'row', flexWrap: 'wrap', width: KEY * 3 + spacing.sm * 2, gap: spacing.sm },
  key: {
    width: KEY,
    height: KEY - 12,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  keyOk: { backgroundColor: colors.muted },
  keyText: { ...type.title },
  cancel: { paddingHorizontal: spacing.xl, paddingVertical: spacing.md },
  cancelText: { ...type.label, color: colors.textSoft, textDecorationLine: 'underline' },
});

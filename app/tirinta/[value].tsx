import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import ArrowNav from '@/components/ArrowNav';
import CountItem from '@/components/CountItem';
import ScreenHeader from '@/components/ScreenHeader';
import { colors, MIN_TOUCH, numberColor } from '@/components/theme';
import { findNumber, numbers, type SomaliNumber } from '@/data/numbers';
import { phrases, sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { SCREEN_PADDING } from '@/hooks/useCardSize';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { markNumberOpened } from '@/store/progress';

// Tiri: the number big at the top, and that many camels to count by tapping.
export default function CountScreen() {
  const { value } = useLocalSearchParams<{ value: string }>();
  const number = findNumber(value) ?? numbers[0];
  const color = numberColor(number.value);
  const digitAnim = useBounce();
  usePlayOnOpen(phrases.tiriGeela.audio);

  useEffect(() => {
    markNumberOpened(number.value);
    digitAnim.popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number.value]);

  // ◀ / ▶ wrap around 1…10, so there is never a dead end.
  const goTo = (step: number) => {
    const next = numbers[(number.value - 1 + step + numbers.length) % numbers.length];
    playSfx(sfx.tap);
    router.setParams({ value: String(next.value) });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader />

      {/* `key` restarts the counting whenever the number changes */}
      <CountingBoard
        key={number.value}
        number={number}
        color={color}
        target={
          <Pressable
            onPress={() => {
              digitAnim.bounce();
              playSound(number.audio, sfx.tap);
            }}
            accessibilityRole="button"
            accessibilityLabel={`${number.value} ${number.word}`}>
            <Animated.View style={[styles.digitCard, { backgroundColor: color }, digitAnim.style]}>
              <Text style={styles.digit}>{number.value}</Text>
              <Text style={styles.digitWord}>{number.word}</Text>
            </Animated.View>
          </Pressable>
        }
        onDone={() => digitAnim.bounce()}
      />

      <ArrowNav
        color={color}
        position={number.value}
        total={numbers.length}
        onPrevious={() => goTo(-1)}
        onNext={() => goTo(1)}
      />
    </SafeAreaView>
  );
}

type BoardProps = {
  number: SomaliNumber;
  color: string;
  target: ReactNode; // the big "5 / shan" card
  onDone: () => void;
};

const GAP = 10;

// Neat rows of at most 4, at most 3 rows: 5 → 3+2, 7 → 4+3, 9 → 3+3+3, 10 → 4+4+2.
function layoutFor(count: number) {
  const rows = Math.ceil(count / 4);
  return { rows, cols: Math.ceil(count / rows) };
}

function CountingBoard({ number, color, target, onDone }: BoardProps) {
  const total = number.value;
  // order[i] = the number camel i got when tapped (null = not counted yet)
  const [order, setOrder] = useState<(number | null)[]>(() => Array(total).fill(null));
  const [area, setArea] = useState({ width: 0, height: 0 });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const counterAnim = useBounce();

  const count = order.filter((o) => o !== null).length;
  const done = count === total;
  const shown = count > 0 ? numbers[count - 1] : null; // what the counter shows

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const tap = (i: number) => {
    if (order[i] !== null) {
      // already counted: just say its number again
      playSound(numbers[order[i]! - 1].audio);
      return;
    }
    const next = count + 1;
    setOrder(order.map((o, j) => (j === i ? next : o)));
    counterAnim.bounce();
    playSound(numbers[next - 1].audio, sfx.tap);

    if (next === total) {
      timers.current.push(
        setTimeout(() => {
          playSfx(sfx.success);
          onDone();
        }, 500),
        setTimeout(() => playSound(number.audio), 1100), // the full number again
      );
    }
  };

  const restart = () => {
    playSfx(sfx.tap);
    setOrder(Array(total).fill(null));
  };

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setArea({ width, height });
  };

  const { rows, cols } = layoutFor(total);
  const fit = Math.min(
    (area.width - SCREEN_PADDING * 2 - GAP * (cols - 1)) / cols,
    (area.height - GAP * (rows - 1)) / rows,
    120,
  );
  const size = Math.max(MIN_TOUCH, Math.floor(fit));
  const firstUncounted = order.findIndex((o) => o === null);

  return (
    <>
      <View style={styles.topRow}>
        {target}
        {/* The counter: 1, 2, 3… as the child taps */}
        <Animated.View
          style={[
            styles.counter,
            { borderColor: shown ? numberColor(shown.value) : colors.muted },
            done && { backgroundColor: colors.success, borderColor: colors.success },
            counterAnim.style,
          ]}>
          {shown ? (
            <>
              <Text style={[styles.counterDigit, done && styles.white]}>{shown.value}</Text>
              <Text style={[styles.counterWord, done && styles.white]}>{shown.word}</Text>
            </>
          ) : (
            <Text style={styles.counterHint}>👆</Text>
          )}
        </Animated.View>
      </View>

      <View style={styles.area} onLayout={onLayout}>
        {area.width > 0 ? (
          <View style={[styles.grid, { gap: GAP, width: cols * size + GAP * (cols - 1) }]}>
            {order.map((o, i) => (
              <CountItem
                key={i}
                emoji="🐪"
                size={size}
                color={color}
                order={o}
                hint={i === firstUncounted && count === 0}
                onPress={() => tap(i)}
              />
            ))}
          </View>
        ) : null}

        {done ? (
          <View style={styles.doneRow}>
            <View style={styles.banner}>
              <Text style={styles.bannerText}>Waa sax! 🌟</Text>
            </View>
            <Pressable
              onPress={restart}
              accessibilityRole="button"
              accessibilityLabel="Mar kale"
              style={({ pressed }) => [styles.again, pressed && { transform: [{ scale: 0.92 }] }]}>
              <Text style={styles.againIcon}>🔁</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: 8,
  },
  digitCard: {
    width: 130,
    height: 120,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  digit: { fontSize: 64, fontWeight: '900', color: colors.white, lineHeight: 70 },
  digitWord: { fontSize: 22, fontWeight: '900', color: colors.white },
  counter: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 6,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterDigit: { fontSize: 44, fontWeight: '900', color: colors.text, lineHeight: 50 },
  counterWord: { fontSize: 18, fontWeight: '800', color: colors.text },
  counterHint: { fontSize: 44 },
  white: { color: colors.white },
  area: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: SCREEN_PADDING },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  doneRow: {
    position: 'absolute',
    bottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  banner: { backgroundColor: colors.success, paddingHorizontal: 24, paddingVertical: 14, borderRadius: 32 },
  bannerText: { fontSize: 28, fontWeight: '900', color: colors.white },
  again: {
    width: MIN_TOUCH,
    height: MIN_TOUCH,
    borderRadius: MIN_TOUCH / 2,
    backgroundColor: colors.white,
    borderWidth: 4,
    borderColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  againIcon: { fontSize: 34 },
});

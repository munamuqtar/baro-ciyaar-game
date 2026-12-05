import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import LetterCard, { letterColor } from '@/components/LetterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { consonants, findLetter } from '@/data/letters';
import { phrases, sfx } from '@/data/phrases';
import { syllableRowsFor, type Syllable } from '@/data/syllables';
import { useBounce } from '@/hooks/useBounce';
import { playSound, usePlayOnOpen } from '@/hooks/useSound';
import { borderWidth, colors, fontSize, MIN_TOUCH, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

// Isku dar: pick a consonant, then tap the syllables it makes with each vowel.
export default function IskuDarScreen() {
  const [consonantId, setConsonantId] = useState(consonants[0].id);
  const [selected, setSelected] = useState<Syllable | null>(null);
  usePlayOnOpen(phrases.dooroXaraf.audio);

  const consonant = findLetter(consonantId) ?? consonants[0];
  const rows = syllableRowsFor(consonantId);

  const tapSyllable = (s: Syllable) => {
    setSelected(s);
    playSound(s.audio, sfx.tap);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Isku dar" />

      {/* 1. Choose a consonant */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.picker}>
        {consonants.map((c) => {
          const active = c.id === consonantId;
          return (
            <LetterCard
              key={c.id}
              letter={c}
              color={letterColor(c)}
              size={MIN_TOUCH + 4}
              onPress={() => {
                setConsonantId(c.id);
                setSelected(null);
                playSound(c.audio, sfx.tap);
              }}
              style={active ? styles.pickerActive : styles.pickerIdle}
            />
          );
        })}
      </ScrollView>

      {/* 2. What we are building: "b + a = ba" */}
      <View style={styles.equation}>
        <Text style={[styles.eqPart, { color: letterColor(consonant) }]}>{consonant.lower}</Text>
        <Text style={styles.eqSign}>+</Text>
        <Text style={[styles.eqPart, selected && { color: letterColor(findLetter(selected.vowelId)!) }]}>
          {selected ? selected.text.slice(consonant.lower.length) : '?'}
        </Text>
        <Text style={styles.eqSign}>=</Text>
        <Text style={styles.eqResult}>{selected ? selected.text : '?'}</Text>
      </View>

      {/* 3. The syllables: short on the left, long (wider) on the right */}
      <ScrollView contentContainerStyle={styles.rows}>
        {rows.map((row) => (
          <View key={row.vowel.id} style={styles.row}>
            <SyllableTile
              syllable={row.short}
              color={letterColor(row.vowel)}
              selected={selected?.id === row.short.id}
              onPress={tapSyllable}
              flex={1}
            />
            <SyllableTile
              syllable={row.long}
              color={letterColor(row.vowel)}
              selected={selected?.id === row.long.id}
              onPress={tapSyllable}
              flex={1.5}
            />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

type TileProps = {
  syllable: Syllable;
  color: string;
  selected: boolean;
  flex: number;
  onPress: (s: Syllable) => void;
};

function SyllableTile({ syllable, color, selected, flex, onPress }: TileProps) {
  const { style, bounce } = useBounce();

  useEffect(() => {
    if (selected) bounce();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  return (
    <Pressable
      style={{ flex }}
      onPress={() => {
        if (selected) bounce(); // tapping the same one again still feels alive
        onPress(syllable);
      }}
      accessibilityRole="button"
      accessibilityLabel={syllable.text}
      accessibilityState={{ selected }}>
      <Animated.View
        style={[
          styles.tile,
          { backgroundColor: color },
          selected ? styles.tileSelected : styles.tileIdle,
          style,
        ]}>
        <Text style={styles.tileText}>{syllable.text}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  picker: { gap: spacing.sm, paddingHorizontal: SCREEN_PADDING, paddingVertical: spacing.sm },
  pickerActive: { borderWidth: borderWidth.thick - 1, borderColor: colors.text, transform: [{ scale: 1.05 }] },
  pickerIdle: { opacity: 0.75 },
  equation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
  },
  eqPart: { ...type.title, fontSize: fontSize.huge - 8 },
  eqSign: { ...type.title, color: colors.textSoft },
  eqResult: { ...type.title, fontSize: fontSize.huge },
  rows: { gap: spacing.md, paddingHorizontal: SCREEN_PADDING, paddingBottom: spacing.xl, paddingTop: spacing.xs },
  row: { flexDirection: 'row', gap: spacing.md },
  tile: {
    minHeight: MIN_TOUCH + 4,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  tileIdle: { borderWidth: borderWidth.thick - 1, borderColor: 'transparent' },
  tileSelected: { borderWidth: borderWidth.thick - 1, borderColor: colors.text },
  tileText: { ...type.display, fontSize: fontSize.xxl },
});

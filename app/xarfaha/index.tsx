import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import LetterCard, { letterColor } from '@/components/LetterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { consonants, vowels, type Letter } from '@/data/letters';
import { phrases, sfx } from '@/data/phrases';
import { useCardSize } from '@/hooks/useCardSize';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { colors, GRID_GAP as GAP, MIN_TOUCH, radius, SCREEN_PADDING as PADDING, shadows, spacing, type } from '@/theme';

type Tab = Letter['type'];

const TABS: { id: Tab; label: string; sample: string; phrase: { audio: string } }[] = [
  { id: 'shibbane', label: 'Shibbanayaal', sample: 'B T J', phrase: phrases.shibbanayaal },
  { id: 'shaqal', label: 'Shaqallo', sample: 'A E I', phrase: phrases.shaqallo },
];

// Xarfaha: pick consonants or vowels, then tap a big letter card.
export default function XarfahaScreen() {
  const [tab, setTab] = useState<Tab>('shibbane');
  const { openedLetters } = useProgress();
  const { cardSize, contentWidth } = useCardSize(3, GAP);
  usePlayOnOpen(phrases.taaboXaraf.audio);

  const list = tab === 'shibbane' ? consonants : vowels;

  const openLetter = (letter: Letter) => {
    playSfx(sfx.tap);
    router.push({ pathname: '/xarfaha/[id]', params: { id: letter.id } });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Xarfaha" />

      <View style={styles.tabs}>
        {TABS.map((t) => {
          const active = t.id === tab;
          return (
            <Pressable
              key={t.id}
              onPress={() => {
                setTab(t.id);
                playSound(t.phrase.audio, sfx.tap);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={t.label}
              style={[styles.tab, active ? styles.tabActive : styles.tabIdle]}>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]} numberOfLines={1} adjustsFontSizeToFit>
                {t.label}
              </Text>
              <Text style={[styles.tabSample, active && styles.tabLabelActive]}>{t.sample}</Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView contentContainerStyle={[styles.grid, { width: contentWidth + PADDING * 2 }]}>
        {list.map((letter) => (
          <LetterCard
            key={letter.id}
            letter={letter}
            color={letterColor(letter)}
            size={cardSize}
            opened={openedLetters.includes(letter.id)}
            onPress={() => openLetter(letter)}
          />
        ))}
      </ScrollView>

      <View style={styles.bottom}>
        <BigButton
          stacked
          label="Isku dar"
          icon="puzzle"
          color={colors.tirinta}
          style={styles.bottomButton}
          onPress={() => {
            playSfx(sfx.tap);
            router.push('/xarfaha/isku-dar');
          }}
        />
        <BigButton
          stacked
          label="Ciyaar"
          icon="play"
          color={colors.midabada}
          style={styles.bottomButton}
          onPress={() => {
            playSfx(sfx.tap);
            router.push('/xarfaha/ciyaar');
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  tabs: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: PADDING,
    paddingBottom: spacing.md,
  },
  tab: {
    flex: 1,
    minHeight: MIN_TOUCH,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  tabActive: { backgroundColor: colors.xarfaha, ...shadows.sm },
  tabIdle: { backgroundColor: colors.muted },
  tabLabel: { ...type.heading },
  tabSample: { ...type.small, color: colors.textSoft },
  tabLabelActive: { color: colors.white },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
    paddingHorizontal: PADDING,
    paddingBottom: spacing.lg,
    alignSelf: 'center',
  },
  bottom: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: PADDING,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  bottomButton: { flex: 1 },
});

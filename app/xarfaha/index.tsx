import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import LetterCard, { letterColor } from '@/components/LetterCard';
import ScreenHeader from '@/components/ScreenHeader';
import { colors, MIN_TOUCH } from '@/components/theme';
import { consonants, vowels, type Letter } from '@/data/letters';
import { phrases, sfx } from '@/data/phrases';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';

type Tab = Letter['type'];

const TABS: { id: Tab; label: string; sample: string; phrase: { audio: string } }[] = [
  { id: 'shibbane', label: 'Shibbanayaal', sample: 'B T J', phrase: phrases.shibbanayaal },
  { id: 'shaqal', label: 'Shaqallo', sample: 'A E I', phrase: phrases.shaqallo },
];

const COLUMNS = 3;
const GAP = 12;
const PADDING = 16;

// Xarfaha: pick consonants or vowels, then tap a big letter card.
export default function XarfahaScreen() {
  const [tab, setTab] = useState<Tab>('shibbane');
  const { openedLetters } = useProgress();
  const { width } = useWindowDimensions();
  usePlayOnOpen(phrases.taaboXaraf.audio);

  const list = tab === 'shibbane' ? consonants : vowels;
  const contentWidth = Math.min(width, 600) - PADDING * 2;
  const cardSize = Math.max(MIN_TOUCH, Math.floor((contentWidth - GAP * (COLUMNS - 1)) / COLUMNS));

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
          emoji="🧩"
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
          emoji="🎮"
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
    gap: 10,
    paddingHorizontal: PADDING,
    paddingBottom: 12,
  },
  tab: {
    flex: 1,
    minHeight: MIN_TOUCH,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  tabActive: { backgroundColor: colors.xarfaha, elevation: 3 },
  tabIdle: { backgroundColor: colors.muted },
  tabLabel: { fontSize: 22, fontWeight: '900', color: colors.text },
  tabSample: { fontSize: 16, fontWeight: '800', color: colors.text, opacity: 0.8 },
  tabLabelActive: { color: colors.white, opacity: 1 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
    paddingHorizontal: PADDING,
    paddingBottom: 16,
    alignSelf: 'center',
  },
  bottom: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: PADDING,
    paddingTop: 8,
    paddingBottom: 12,
  },
  bottomButton: { flex: 1 },
});

import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import BigCard from '@/components/BigCard';
import ScreenHeader from '@/components/ScreenHeader';
import { numbers, type SomaliNumber } from '@/data/numbers';
import { phrases, sfx } from '@/data/phrases';
import { useCardSize } from '@/hooks/useCardSize';
import { playSfx, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { colors, GRID_GAP, numberColor, SCREEN_PADDING, spacing } from '@/theme';

// Tirinta: 10 big number cards ("3" / "saddex"). Tap one to count camels.
export default function TirintaScreen() {
  const { openedNumbers } = useProgress();
  const { cardSize, contentWidth } = useCardSize(3);
  usePlayOnOpen(phrases.dooroTiro.audio);

  const openNumber = (n: SomaliNumber) => {
    playSfx(sfx.tap);
    router.push({ pathname: '/tirinta/[value]', params: { value: String(n.value) } });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Tirinta" />

      <ScrollView contentContainerStyle={[styles.grid, { width: contentWidth + SCREEN_PADDING * 2 }]}>
        {numbers.map((n) => (
          <BigCard
            key={n.value}
            label={String(n.value)}
            sublabel={n.word}
            fontRatio={0.5}
            color={numberColor(n.value)}
            width={cardSize}
            height={cardSize * 1.1}
            opened={openedNumbers.includes(n.value)}
            onPress={() => openNumber(n)}
          />
        ))}
      </ScrollView>

      <View style={styles.bottom}>
        <BigButton
          label="Ciyaar"
          icon="play"
          color={colors.midabada}
          onPress={() => {
            playSfx(sfx.tap);
            router.push('/tirinta/ciyaar');
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center', // the 10 sits in the middle of the last row
    gap: GRID_GAP,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    alignSelf: 'center',
  },
  bottom: { paddingHorizontal: SCREEN_PADDING, paddingTop: spacing.sm, paddingBottom: spacing.md },
});

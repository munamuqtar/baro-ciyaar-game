import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import ColorCircle from '@/components/ColorCircle';
import ScreenHeader from '@/components/ScreenHeader';
import { somaliColors, type SomaliColor } from '@/data/colors';
import { phrases, sfx } from '@/data/phrases';
import { useCardSize } from '@/hooks/useCardSize';
import { playSfx, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { colors, GRID_GAP, pressedScale, SCREEN_PADDING, spacing } from '@/theme';

// Midabada: 6 big color circles with their Somali names. Tap one to learn it.
export default function MidabadaScreen() {
  const { openedColors } = useProgress();
  const { cardSize, contentWidth } = useCardSize(3, GRID_GAP * 1.5);
  usePlayOnOpen(phrases.dooroMidab.audio);

  const openColor = (c: SomaliColor) => {
    playSfx(sfx.tap);
    router.push({ pathname: '/midabada/[id]', params: { id: c.id } });
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Midabada" />

      <ScrollView
        contentContainerStyle={[styles.grid, { width: contentWidth + SCREEN_PADDING * 2 }]}>
        {somaliColors.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => openColor(c)}
            accessibilityRole="button"
            accessibilityLabel={c.word}
            style={({ pressed }) => pressed && pressedScale.small}>
            <ColorCircle color={c} size={cardSize} label opened={openedColors.includes(c.id)} />
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.bottom}>
        <BigButton
          stacked
          label="Ciyaar"
          icon="play"
          color={colors.midabada}
          style={styles.bottomButton}
          onPress={() => {
            playSfx(sfx.tap);
            router.push('/midabada/ciyaar');
          }}
        />
        <BigButton
          stacked
          label="Rinji"
          icon="brush"
          color={colors.xarfaha}
          style={styles.bottomButton}
          onPress={() => {
            playSfx(sfx.tap);
            router.push('/midabada/rinji');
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
    justifyContent: 'center',
    columnGap: GRID_GAP * 1.5,
    rowGap: spacing.xl,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    alignSelf: 'center',
  },
  bottom: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  bottomButton: { flex: 1 },
});

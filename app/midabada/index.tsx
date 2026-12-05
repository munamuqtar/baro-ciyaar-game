import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import ColorCircle from '@/components/ColorCircle';
import ScreenHeader from '@/components/ScreenHeader';
import { colors } from '@/components/theme';
import { somaliColors, type SomaliColor } from '@/data/colors';
import { phrases, sfx } from '@/data/phrases';
import { GRID_GAP, SCREEN_PADDING, useCardSize } from '@/hooks/useCardSize';
import { playSfx, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';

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
            style={({ pressed }) => pressed && styles.pressed}>
            <ColorCircle color={c} size={cardSize} label opened={openedColors.includes(c.id)} />
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.bottom}>
        <BigButton
          stacked
          label="Ciyaar"
          emoji="🎮"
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
          emoji="🖌️"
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
    rowGap: 20,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 12,
    paddingBottom: 16,
    alignSelf: 'center',
  },
  pressed: { transform: [{ scale: 0.94 }] },
  bottom: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 8,
    paddingBottom: 12,
  },
  bottomButton: { flex: 1 },
});

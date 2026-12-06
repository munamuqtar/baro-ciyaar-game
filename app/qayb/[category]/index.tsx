import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import ItemCard from '@/components/category/ItemCard';
import ScreenHeader from '@/components/ScreenHeader';
import { ENGINE_CATEGORIES, findEngineCategory } from '@/data/categories';
import { sfx } from '@/data/phrases';
import { useCardSize } from '@/hooks/useCardSize';
import { playSfx, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { categoryColors, colors, GRID_GAP, SCREEN_PADDING, spacing } from '@/theme';

// The learn screen of ANY category made with the engine (data/categories/*.ts):
// a grid of pictures with their Somali words, and a "Ciyaar" button for the quiz.
export default function CategoryScreen() {
  const { category: id } = useLocalSearchParams<{ category: string }>();
  const category = findEngineCategory(id) ?? ENGINE_CATEGORIES[0];
  const { openedItems } = useProgress();
  const { cardSize, contentWidth } = useCardSize(2);
  const color = categoryColors[category.color];
  const opened = openedItems[category.id] ?? [];
  usePlayOnOpen(category.intro.audio);

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title={category.title} />
      <ScrollView contentContainerStyle={[styles.grid, { width: contentWidth + SCREEN_PADDING * 2 }]}>
        {category.items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            size={cardSize}
            color={color}
            opened={opened.includes(item.id)}
            onPress={() => {
              playSfx(sfx.tap);
              router.push({ pathname: '/qayb/[category]/[item]', params: { category: category.id, item: item.id } });
            }}
          />
        ))}
      </ScrollView>
      <View style={styles.bottom}>
        <BigButton
          label="Ciyaar"
          icon="play"
          color={color}
          onPress={() => {
            playSfx(sfx.tap);
            router.push({ pathname: '/qayb/[category]/ciyaar', params: { category: category.id } });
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
    gap: GRID_GAP,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    alignSelf: 'center',
  },
  bottom: { paddingHorizontal: SCREEN_PADDING, paddingTop: spacing.sm, paddingBottom: spacing.md },
});

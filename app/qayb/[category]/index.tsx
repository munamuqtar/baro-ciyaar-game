import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import ItemCard from '@/components/category/ItemCard';
import Icon from '@/components/illustrations/Icon';
import ScreenHeader from '@/components/ScreenHeader';
import { clampLevels, ENGINE_CATEGORIES, findEngineCategory } from '@/data/categories';
import { levelPhrase, sfx } from '@/data/phrases';
import { useCardSize } from '@/hooks/useCardSize';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { borderWidth, categoryColors, colors, GRID_GAP, MIN_TOUCH, pressedScale, radius, SCREEN_PADDING, spacing, type } from '@/theme';

// The learn screen of ANY category made with the engine (data/categories/*.ts):
// a grid of pictures with their Somali words, and a "Ciyaar" button for the quiz.
// With more than one level: a "Heerka N" heading over each open level, and one
// locked card for each level that is not open yet.
export default function CategoryScreen() {
  const { category: id } = useLocalSearchParams<{ category: string }>();
  const category = findEngineCategory(id) ?? ENGINE_CATEGORIES[0];
  const { openedItems, levels } = useProgress();
  const { cardSize, contentWidth } = useCardSize(2);
  const color = categoryColors[category.color];
  const opened = openedItems[category.id] ?? [];
  const open = clampLevels(category, levels[category.id]);
  const showLevels = category.levels.length > 1;
  usePlayOnOpen(category.intro.audio);

  const sayLevel = (level: number) => playSound(levelPhrase(level).audio, sfx.tap);

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title={category.title} />
      <ScrollView contentContainerStyle={[styles.content, { width: contentWidth + SCREEN_PADDING * 2 }]}>
        {category.levels.slice(0, open).map((items, i) => (
          <View key={i} style={styles.section}>
            {showLevels ? (
              <Pressable
                onPress={() => sayLevel(i + 1)}
                accessibilityRole="button"
                accessibilityLabel={levelPhrase(i + 1).text}
                style={({ pressed }) => [styles.heading, pressed && pressedScale.small]}>
                <Text style={[styles.headingText, { color }]}>{levelPhrase(i + 1).text}</Text>
                <Icon name="speaker" size={30} tint={color} />
              </Pressable>
            ) : null}
            <View style={styles.grid}>
              {items.map((item) => (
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
            </View>
          </View>
        ))}
        {showLevels && open < category.levels.length ? (
          <View style={styles.grid}>
            {category.levels.slice(open).map((_, i) => (
              <LockedLevel key={i} level={open + i + 1} size={cardSize} onPress={() => sayLevel(open + i + 1)} />
            ))}
          </View>
        ) : null}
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

// A level that is not open yet: a quiet card with a lock. It opens by playing the quiz.
function LockedLevel({ level, size, onPress }: { level: number; size: number; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${levelPhrase(level).text} (xiran)`}
      style={({ pressed }) => [styles.locked, { width: size, minHeight: Math.max(size * 0.9, MIN_TOUCH) }, pressed && pressedScale.small]}>
      <Icon name="lock" size={size * 0.36} />
      <Text style={styles.lockedText}>{levelPhrase(level).text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: {
    gap: spacing.md,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: spacing.xs,
    paddingBottom: spacing.lg,
    alignSelf: 'center',
  },
  section: { gap: spacing.sm },
  heading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 48, alignSelf: 'flex-start' },
  headingText: { ...type.heading },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GRID_GAP },
  locked: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.overlay,
    borderWidth: borderWidth.regular,
    borderStyle: 'dashed',
    borderColor: colors.muted,
  },
  lockedText: { ...type.title, color: colors.textSoft },
  bottom: { paddingHorizontal: SCREEN_PADDING, paddingTop: spacing.sm, paddingBottom: spacing.md },
});

import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CheckBadge from '@/components/CheckBadge';
import ScreenHeader from '@/components/ScreenHeader';
import StoryScene from '@/components/stories/StoryScene';
import { phrases, sfx } from '@/data/phrases';
import { stories } from '@/data/stories';
import { useCardSize } from '@/hooks/useCardSize';
import { playSfx, usePlayOnOpen } from '@/hooks/useSound';
import { useProgress } from '@/store/progress';
import { borderWidth, colors, pressedScale, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

// Sheekooyin: every story as a big picture card. ✓ = read to the end.
export default function StoriesScreen() {
  const { finishedStories } = useProgress();
  const { contentWidth } = useCardSize(1);
  usePlayOnOpen(phrases.dooroSheeko.audio);

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Sheekooyin" />
      <ScrollView contentContainerStyle={styles.list}>
        {stories.map((story) => (
          <Pressable
            key={story.id}
            onPress={() => {
              playSfx(sfx.tap);
              router.push({ pathname: '/sheekooyin/[id]', params: { id: story.id } });
            }}
            accessibilityRole="button"
            accessibilityLabel={story.title}
            style={({ pressed }) => [styles.card, pressed && pressedScale.big]}>
            <StoryScene scene={story.cover ?? story.pages[0].picture} width={contentWidth - spacing.sm * 2} />
            <View style={styles.titleRow}>
              <Text style={styles.title} numberOfLines={2}>
                {story.title}
              </Text>
            </View>
            {finishedStories.includes(story.id) ? <CheckBadge /> : null}
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { gap: spacing.lg, paddingHorizontal: SCREEN_PADDING, paddingBottom: spacing.xl, alignSelf: 'center' },
  card: {
    padding: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    borderBottomWidth: borderWidth.thick,
    borderColor: colors.border,
    ...shadows.md,
  },
  titleRow: { paddingHorizontal: spacing.sm, paddingVertical: spacing.sm },
  title: { ...type.title },
});

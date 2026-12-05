import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Icon from '@/components/illustrations/Icon';
import Illustration from '@/components/illustrations/Illustration';
import ScreenHeader from '@/components/ScreenHeader';
import UnlockCelebration from '@/components/village/UnlockCelebration';
import VillageScene from '@/components/village/VillageScene';
import { phrases } from '@/data/phrases';
import { nextItem, unlockedItems } from '@/data/village';
import { usePlayOnOpen } from '@/hooks/useSound';
import { markVillageSeen, useProgress } from '@/store/progress';
import { borderWidth, colors, radius, SCREEN_PADDING, shadows, spacing, type } from '@/theme';

// Tuulada Geelo: the village grows as the child's total stars grow.
export default function VillageScreen() {
  const { stars, seenVillage } = useProgress();
  const [justAdded, setJustAdded] = useState<string>();
  usePlayOnOpen(phrases.tuuladaGeelo.audio);

  const unlocked = unlockedItems(stars);
  const shown = unlocked.filter((i) => seenVillage.includes(i.id));
  const waiting = unlocked.filter((i) => !seenVillage.includes(i.id)); // new! celebrate one by one
  const next = nextItem(stars);

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Tuulada Geelo" />

      <VillageScene shown={shown} next={waiting.length ? undefined : next} justAdded={justAdded} />

      {/* The goal: the next thing to unlock, and how many stars it needs */}
      <View style={styles.goal}>
        {next ? (
          <>
            <View style={styles.goalPicture}>
              <Illustration name={next.picture} size={64} />
            </View>
            <View style={styles.goalRight}>
              <View style={styles.goalRow}>
                <Icon name="star" size={34} />
                <Text style={styles.goalText}>
                  {stars} / {next.stars}
                </Text>
              </View>
              <View style={styles.bar}>
                <View style={[styles.barFill, { width: `${Math.min(100, (stars / next.stars) * 100)}%` }]} />
              </View>
            </View>
          </>
        ) : (
          <View style={styles.goalRow}>
            <Icon name="party" size={44} />
            <Text style={styles.goalText}>Dhammaan waad heshay!</Text>
          </View>
        )}
      </View>

      {waiting.length ? (
        <UnlockCelebration
          key={waiting[0].id}
          item={waiting[0]}
          onDone={() => {
            setJustAdded(waiting[0].id);
            markVillageSeen(waiting[0].id);
          }}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  goal: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    margin: SCREEN_PADDING,
    padding: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.regular,
    borderColor: colors.star,
    minHeight: 96,
    ...shadows.sm,
  },
  goalPicture: { opacity: 0.45 },
  goalRight: { flex: 1, gap: spacing.sm },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  goalText: { ...type.title },
  bar: { height: 18, borderRadius: radius.round, backgroundColor: colors.muted, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: radius.round, backgroundColor: colors.star },
});

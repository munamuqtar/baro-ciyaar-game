import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { phrases, sfx } from '@/data/phrases';
import type { VillageItem } from '@/data/village';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, playSound } from '@/hooks/useSound';
import { colors, fontSize, radius, shadows, spacing, type } from '@/theme';
import BigButton from '../BigButton';
import Geelo from '../geelo/Geelo';
import Illustration from '../illustrations/Illustration';

type Props = { item: VillageItem; onDone: () => void };

// "Hambalyo! Waxaad heshay aqal!" — shown over the village when a new item unlocks.
export default function UnlockCelebration({ item, onDone }: Props) {
  const { width, height } = useWindowDimensions();
  const pictureAnim = useBounce();
  const pictureSize = Math.min(width * 0.45, height * 0.22, 200);

  useEffect(() => {
    pictureAnim.popIn(250);
    playSfx(sfx.success);
    // "Hambalyo!", then "Waxaad heshay …!" (or the item's name if that is not recorded yet)
    const t = setTimeout(() => playSound(phrases.hambalyo.audio), 300);
    const t2 = setTimeout(() => playSound(item.found.audio) || playSound(item.audio), 1300);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <Text style={styles.title}>Hambalyo!</Text>
        <Animated.View style={pictureAnim.style}>
          <Illustration name={item.picture} size={pictureSize} />
        </Animated.View>
        <Text style={styles.found} numberOfLines={2} adjustsFontSizeToFit>
          {item.found.text}
        </Text>
        <Geelo size={Math.min(140, height * 0.17)} mood="cheer" />
        <BigButton label="Haye!" icon="check" color={colors.midabada} onPress={onDone} style={styles.button} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  card: {
    alignSelf: 'stretch',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
    borderRadius: radius.xxl,
    backgroundColor: colors.surface,
    ...shadows.lg,
  },
  title: { ...type.title, fontSize: fontSize.huge, color: colors.xarfaha },
  found: { ...type.title, textAlign: 'center' },
  button: { alignSelf: 'stretch' },
});

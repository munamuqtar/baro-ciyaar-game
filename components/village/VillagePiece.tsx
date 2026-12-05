import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { phrases, sfx } from '@/data/phrases';
import type { VillageItem } from '@/data/village';
import { useBounce } from '@/hooks/useBounce';
import { playSound } from '@/hooks/useSound';
import { borderWidth, colors, radius, spacing, type } from '@/theme';
import Icon from '../illustrations/Icon';
import Illustration from '../illustrations/Illustration';

type Props = {
  item: VillageItem;
  size: number; // px
  left: number; // px
  top: number; // px
  locked?: boolean; // the next goal: faded, with "★ 15"
  appear?: boolean; // pop in (when it was just unlocked)
};

// One thing in Geelo's village. Tap it: it jumps and says its name.
export default function VillagePiece({ item, size, left, top, locked, appear }: Props) {
  const { style, popIn, bounce, shake } = useBounce();

  useEffect(() => {
    if (appear) popIn(200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPress = () => {
    if (locked) {
      shake();
      playSound(phrases.xiddigoUruri.audio, sfx.tap);
    } else {
      bounce();
      playSound(item.audio, sfx.tap);
    }
  };

  return (
    <Animated.View style={[styles.wrap, { left, top, width: size, height: size }, style]}>
      <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={item.word} hitSlop={spacing.sm}>
        <View style={locked && styles.faded}>
          <Illustration name={item.picture} size={size} />
        </View>
        {locked ? (
          <View style={styles.badge}>
            <Icon name="star" size={22} />
            <Text style={styles.badgeText}>{item.stars}</Text>
          </View>
        ) : null}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute' },
  faded: { opacity: 0.3 },
  badge: {
    position: 'absolute',
    alignSelf: 'center',
    top: '35%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xxs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.thin,
    borderColor: colors.star,
  },
  badgeText: { ...type.label },
});

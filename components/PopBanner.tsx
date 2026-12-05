import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBounce } from '@/hooks/useBounce';
import { colors, fontSize, radius, shadows, spacing, type } from '@/theme';
import Icon, { type IconName } from './illustrations/Icon';

type Props = { text: string; color?: string; icon?: IconName };

// A big rounded message that pops in ("Waa sax!", "Isku day mar kale!").
// Give it a new `key` to pop it in again.
export default function PopBanner({ text, color = colors.success, icon }: Props) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[styles.banner, { backgroundColor: color }, style]}>
      <Text style={styles.text} numberOfLines={1} adjustsFontSizeToFit>
        {text}
      </Text>
      {icon ? <Icon name={icon} size={34} /> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.xl,
    flexShrink: 1,
    ...shadows.md,
  },
  text: { ...type.button, fontSize: fontSize.lg, flexShrink: 1 },
});

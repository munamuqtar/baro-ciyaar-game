import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { sfx } from '@/data/phrases';
import { playSfx } from '@/hooks/useSound';
import { colors, MIN_TOUCH, pressedScale, radius, shadows, spacing, type } from '@/theme';
import Icon from './illustrations/Icon';

export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}

// "Dib u noqo" (go back): a purple pill with an arrow.
export default function BackButton() {
  return (
    <Pressable
      onPress={() => {
        playSfx(sfx.tap);
        goBack();
      }}
      accessibilityRole="button"
      accessibilityLabel="Dib u noqo"
      hitSlop={spacing.sm}
      style={({ pressed }) => [styles.button, pressed && pressedScale.small]}>
      <View style={styles.badge}>
        <Icon name="arrowLeft" size={28} tint={colors.back} />
      </View>
      <Text style={styles.label}>Dib u noqo</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    borderRadius: radius.round,
    paddingLeft: spacing.sm,
    paddingRight: spacing.lg,
    backgroundColor: colors.back,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    ...shadows.sm,
  },
  badge: {
    width: 46,
    height: 46,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { ...type.label, color: colors.white },
});

import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

import { playSfx } from '@/hooks/useSound';
import { sfx } from '@/data/phrases';
import { colors, MIN_TOUCH } from './theme';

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
      hitSlop={8}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Text style={styles.arrow}>⬅️</Text>
      <Text style={styles.label}>Dib u noqo</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_TOUCH,
    minWidth: MIN_TOUCH,
    borderRadius: 40,
    paddingHorizontal: 16,
    backgroundColor: colors.back,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    elevation: 3,
  },
  pressed: { transform: [{ scale: 0.95 }] },
  arrow: { fontSize: 26 },
  label: { fontSize: 20, fontWeight: '800', color: colors.white },
});

import { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import Animated from 'react-native-reanimated';

import { useBounce } from '@/hooks/useBounce';
import { colors } from './theme';

type Props = { text: string; color?: string };

// A big rounded message that pops in ("Waa sax! 🌟", "Isku day mar kale!").
// Give it a new `key` to pop it in again.
export default function PopBanner({ text, color = colors.success }: Props) {
  const { style, popIn } = useBounce();

  useEffect(() => {
    popIn();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View style={[styles.banner, { backgroundColor: color }, style]}>
      <Text style={styles.text}>{text}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: { paddingHorizontal: 26, paddingVertical: 14, borderRadius: 32, elevation: 4 },
  text: { fontSize: 28, fontWeight: '900', color: colors.white },
});

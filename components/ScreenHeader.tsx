import { StyleSheet, Text, View } from 'react-native';

import { SCREEN_PADDING, spacing, type } from '@/theme';
import BackButton from './BackButton';
import StarCounter from './StarCounter';

type Props = { title?: string };

// Top bar of every game screen: back button, optional title, star count.
export default function ScreenHeader({ title }: Props) {
  return (
    <View style={styles.row}>
      <BackButton />
      {title ? (
        <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
          {title}
        </Text>
      ) : (
        <View style={styles.spacer} />
      )}
      <StarCounter />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: SCREEN_PADDING,
    paddingVertical: spacing.sm,
  },
  title: { ...type.title, flex: 1, textAlign: 'center' },
  spacer: { flex: 1 },
});

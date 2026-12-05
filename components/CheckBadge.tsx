import { StyleSheet, View } from 'react-native';

import { borderWidth, colors, radius, spacing } from '@/theme';
import Icon from './illustrations/Icon';

// Small ✓ in the corner of something the child has already opened.
export default function CheckBadge() {
  return (
    <View style={styles.badge}>
      <Icon name="check" size={20} />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    width: 28,
    height: 28,
    borderRadius: radius.round,
    backgroundColor: colors.surface,
    borderWidth: borderWidth.thin,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

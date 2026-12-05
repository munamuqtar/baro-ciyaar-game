import { StyleSheet, Text, View } from 'react-native';

import { colors } from './theme';

// Small ✓ in the corner of something the child has already opened.
export default function CheckBadge() {
  return (
    <View style={styles.badge}>
      <Text style={styles.check}>✓</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { fontSize: 16, fontWeight: '900', color: colors.success },
});

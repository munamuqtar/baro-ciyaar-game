import { StyleSheet, Text, View } from 'react-native';

import { colors } from './theme';

// Temporary stand-in for Geelo the baby camel.
// Will be replaced by a Lottie animation in a later phase.
export default function GeeloPlaceholder() {
  return (
    <View style={styles.circle} accessibilityLabel="Geelo">
      <Text style={styles.camel}>🐪</Text>
      <Text style={styles.name}>Geelo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: colors.white,
    borderWidth: 6,
    borderColor: colors.geelo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  camel: {
    fontSize: 80,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.geelo,
  },
});

import { StyleSheet, Text, View } from 'react-native';

import BackButton from './BackButton';
import StarCounter from './StarCounter';
import { colors } from './theme';

type Props = { title?: string };

// Top bar used by the Xarfaha screens: back button, optional title, star count.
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
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '900',
    color: colors.text,
  },
  spacer: { flex: 1 },
});

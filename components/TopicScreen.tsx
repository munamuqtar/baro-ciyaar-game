import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from './BigButton';
import { colors } from './theme';

type Props = {
  title: string;
  color: string;
  emoji: string;
};

// Shared layout for a topic screen: big title + "Dib u noqo" (go back) button.
export default function TopicScreen({ title, color, emoji }: Props) {
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: color }]}>
      <View style={styles.center}>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>
      <BigButton label="Dib u noqo" emoji="⬅️" color={colors.back} onPress={goBack} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emoji: {
    fontSize: 96,
  },
  title: {
    fontSize: 52,
    fontWeight: '900',
    color: colors.white,
    textAlign: 'center',
  },
});

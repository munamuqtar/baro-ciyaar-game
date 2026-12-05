import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BigButton from '@/components/BigButton';
import GeeloPlaceholder from '@/components/GeeloPlaceholder';
import StarCounter from '@/components/StarCounter';
import { colors } from '@/components/theme';

// Home screen: title, Geelo, and the three learning areas.
export default function Home() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topBar}>
        <StarCounter />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Baro & Ciyaar</Text>
        <GeeloPlaceholder />
        <View style={styles.buttons}>
          <BigButton
            label="Xarfaha"
            emoji="🔤"
            color={colors.xarfaha}
            onPress={() => router.push('/xarfaha')}
          />
          <BigButton
            label="Tirinta"
            emoji="🔢"
            color={colors.tirinta}
            onPress={() => router.push('/tirinta')}
          />
          <BigButton
            label="Midabada"
            emoji="🎨"
            color={colors.midabada}
            onPress={() => router.push('/midabada')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 28,
  },
  title: {
    fontSize: 44,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
  },
  buttons: {
    alignSelf: 'stretch',
    gap: 20,
  },
});

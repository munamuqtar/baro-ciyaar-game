import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import TimeUp from '@/components/TimeUp';
import { useAppFonts } from '@/hooks/useAppFonts';
import { usePlayTimeLimit } from '@/hooks/usePlayTimeLimit';
import { useAudioSetup } from '@/hooks/useSound';
import { colors } from '@/theme';

// Keep the splash screen (Geelo's face) up until the font is ready.
SplashScreen.preventAutoHideAsync().catch(() => {});

// Root navigator: a simple stack of screens with no top header bar.
export default function RootLayout() {
  useAudioSetup();
  const ready = useAppFonts();
  const timeUp = usePlayTimeLimit(); // the parent's daily limit (off by default)

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      />
      {/* Covers everything when play time is over; the game underneath stays where it was. */}
      {timeUp ? <TimeUp /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
});

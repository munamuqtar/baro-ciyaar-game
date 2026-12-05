import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { useAppFonts } from '@/hooks/useAppFonts';
import { useAudioSetup } from '@/hooks/useSound';
import { colors } from '@/theme';

// Keep the splash screen (Geelo's face) up until the font is ready.
SplashScreen.preventAutoHideAsync().catch(() => {});

// Root navigator: a simple stack of screens with no top header bar.
export default function RootLayout() {
  useAudioSetup();
  const ready = useAppFonts();

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      />
    </>
  );
}

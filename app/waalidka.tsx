import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { goBack } from '@/components/BackButton';
import ParentGate from '@/components/parent/ParentGate';
import {
  AboutSection,
  PlayTimeSection,
  ProgressSection,
  ResetSection,
  SoundSection,
} from '@/components/parent/ParentSections';
import ScreenHeader from '@/components/ScreenHeader';
import { stopSound } from '@/hooks/useSound';
import { colors, SCREEN_PADDING, spacing } from '@/theme';

// Waalidka (parents): progress, play time, sounds, reset, privacy.
// Behind the parent gate every time it is opened.
export default function ParentScreen() {
  const [passed, setPassed] = useState(false);

  if (!passed) {
    return (
      <SafeAreaView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.center}>
          <ParentGate
            onPass={() => {
              stopSound();
              setPassed(true);
            }}
            onCancel={goBack}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Waalidka" />
      <ScrollView contentContainerStyle={styles.content}>
        <ProgressSection />
        <PlayTimeSection />
        <SoundSection />
        <ResetSection />
        <AboutSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  center: { flexGrow: 1, justifyContent: 'center' },
  content: { gap: spacing.lg, padding: SCREEN_PADDING, paddingBottom: spacing.xxl },
});

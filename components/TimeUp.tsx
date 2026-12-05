import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { phrases } from '@/data/phrases';
import { stopSound, usePlayOnOpen } from '@/hooks/useSound';
import { addBonusMinutes } from '@/store/playTime';
import { colors, palette, pressedScale, radius, spacing, type } from '@/theme';
import BigButton from './BigButton';
import Geelo from './geelo/Geelo';
import Icon from './illustrations/Icon';
import ParentGate from './parent/ParentGate';

// Shown over the whole app when today's play time is over.
// Gentle, not a harsh lock: Geelo is sleeping. Only a parent can add time.
export default function TimeUp() {
  const { width, height } = useWindowDimensions();
  const [step, setStep] = useState<'sleep' | 'gate' | 'extend'>('sleep');
  usePlayOnOpen(phrases.geeloDaalay.audio);

  useEffect(() => {
    stopSound(); // stop whatever the game was saying
  }, []);

  const extend = (minutes: number) => {
    addBonusMinutes(minutes); // the app opens again by itself
    setStep('sleep');
  };

  return (
    <View style={styles.overlay}>
      <SafeAreaView style={styles.safe}>
        {step === 'sleep' ? (
          <View style={styles.center}>
            <Geelo size={Math.min(width * 0.7, height * 0.38, 300)} mood="sleep" />
            <Text style={styles.title}>Geelo wuu daalay,</Text>
            <Text style={styles.title}>berri ayaan ciyaari doonnaa!</Text>
          </View>
        ) : step === 'gate' ? (
          <ScrollView contentContainerStyle={styles.center}>
            <ParentGate onPass={() => setStep('extend')} onCancel={() => setStep('sleep')} />
          </ScrollView>
        ) : (
          <View style={[styles.center, styles.gap]}>
            <Text style={styles.title}>Waqti dheeri ah ku dar</Text>
            <BigButton label="+15 daqiiqo" color={colors.midabada} onPress={() => extend(15)} style={styles.wide} />
            <BigButton label="+30 daqiiqo" color={colors.tirinta} onPress={() => extend(30)} style={styles.wide} />
            <Pressable onPress={() => setStep('sleep')} accessibilityRole="button" style={styles.parent}>
              <Text style={styles.parentText}>Ka noqo</Text>
            </Pressable>
          </View>
        )}

        {step === 'sleep' ? (
          <Pressable
            onPress={() => setStep('gate')}
            accessibilityRole="button"
            accessibilityLabel="Waalidka"
            style={({ pressed }) => [styles.parent, pressed && pressedScale.small]}>
            <Icon name="lock" size={24} />
            <Text style={styles.parentText}>Waalidka</Text>
          </Pressable>
        ) : null}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: palette.skyLight },
  safe: { flex: 1 },
  center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl },
  gap: { gap: spacing.lg },
  title: { ...type.title, textAlign: 'center' },
  wide: { alignSelf: 'stretch' },
  parent: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: spacing.xs,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderRadius: radius.round,
  },
  parentText: { ...type.small, color: colors.textSoft },
});

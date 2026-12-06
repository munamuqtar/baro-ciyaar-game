import { useEffect } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { phrases, sfx } from '@/data/phrases';
import { useBounce } from '@/hooks/useBounce';
import { playSfx, usePlayOnOpen } from '@/hooks/useSound';
import { colors, fontSize, SCREEN_PADDING, spacing, type } from '@/theme';
import BigButton from '../BigButton';
import Geelo from '../geelo/Geelo';
import HomeBackground from './HomeBackground';

type Props = { onStart: () => void };

// The first screen when the app opens: Geelo waves hello, "Bilow Ciyaarta!" goes home.
export default function Welcome({ onStart }: Props) {
  const { width, height } = useWindowDimensions();
  const title = useBounce();
  const geeloSize = Math.min(width * 0.75, height * 0.42, 340);
  usePlayOnOpen(phrases.sooDhowow.audio);

  useEffect(() => {
    title.popIn(200);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.overlay}>
      <HomeBackground width={width} height={height} groundY={height * 0.62} />
      <SafeAreaView style={styles.safe}>
        <Animated.View style={title.style}>
          <Text style={styles.title}>
            Baro <Text style={styles.and}>&</Text> Ciyaar
          </Text>
        </Animated.View>
        <Geelo size={geeloSize} mood="wave" />
        <BigButton
          label="Bilow Ciyaarta!"
          icon="play"
          color={colors.star}
          textColor={colors.text}
          onPress={() => {
            playSfx(sfx.tap);
            onStart();
          }}
          style={styles.button}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: colors.background },
  safe: { flex: 1, alignItems: 'center', justifyContent: 'space-evenly', paddingHorizontal: SCREEN_PADDING },
  title: { ...type.title, fontSize: fontSize.huge, textAlign: 'center' },
  and: { color: colors.xarfaha },
  button: { alignSelf: 'stretch', marginBottom: spacing.lg },
});

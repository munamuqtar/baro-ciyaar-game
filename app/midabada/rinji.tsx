import { useState } from 'react';
import { Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import BigButton from '@/components/BigButton';
import ColorCircle from '@/components/ColorCircle';
import PopBanner from '@/components/PopBanner';
import ScreenHeader from '@/components/ScreenHeader';
import { colors, MIN_TOUCH } from '@/components/theme';
import { findColor, somaliColors, type SomaliColor } from '@/data/colors';
import { phrases, sfx } from '@/data/phrases';
import { PICTURE_SIZE, pictures } from '@/data/pictures';
import { SCREEN_PADDING } from '@/hooks/useCardSize';
import { playSfx, playSound, usePlayOnOpen } from '@/hooks/useSound';
import { addStars } from '@/store/progress';

const UNPAINTED = '#ECE6D8'; // light sand, so white paint still looks different
const OUTLINE = colors.text;
const PALETTE_GAP = 12;

// Rinji: free painting. Pick a color, tap an area to fill it. No right or wrong.
// Coloring every area of a picture gives 1 star (once per picture per visit).
export default function RinjiScreen() {
  const [pictureIndex, setPictureIndex] = useState(0);
  const [fills, setFills] = useState<Record<string, string>>({}); // area id → color id
  const [selected, setSelected] = useState<SomaliColor>(somaliColors[0]);
  const [rewarded, setRewarded] = useState<string[]>([]); // pictures that already gave a star
  const [rewardKey, setRewardKey] = useState(0); // > 0 shows "Hambalyo!"
  const [box, setBox] = useState({ width: 0, height: 0 });
  usePlayOnOpen(phrases.dooroMidab.audio);

  const picture = pictures[pictureIndex];

  const chooseColor = (c: SomaliColor) => {
    setSelected(c);
    playSound(c.audio, sfx.tap); // says "cas", "buluug"… (or a bloop until recorded)
  };

  const paint = (areaId: string) => {
    const next = { ...fills, [areaId]: selected.id };
    setFills(next);
    playSfx(sfx.tap);

    const complete = picture.areas.every((a) => next[a.id]);
    if (complete && !rewarded.includes(picture.id)) {
      setRewarded([...rewarded, picture.id]);
      setRewardKey((k) => k + 1);
      addStars(1);
      playSfx(sfx.success);
    }
  };

  const clear = () => {
    playSfx(sfx.tap);
    setFills({});
    setRewardKey(0);
  };

  const nextPicture = () => {
    playSfx(sfx.tap);
    setPictureIndex((i) => (i + 1) % pictures.length);
    setFills({});
    setRewardKey(0);
  };

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setBox({ width, height });
  };
  const size = Math.max(0, Math.min(box.width - SCREEN_PADDING * 2, box.height - 8, 520));

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenHeader title="Rinji" />

      {/* The picture: fills the space that is left, always square */}
      <View style={styles.pictureArea} onLayout={onLayout}>
        {size > 0 ? (
          <View style={[styles.paper, { width: size, height: size }]}>
            <Svg width={size - 16} height={size - 16} viewBox={`0 0 ${PICTURE_SIZE} ${PICTURE_SIZE}`}>
              {picture.areas.map((a) => (
                <Path
                  key={a.id}
                  d={a.d}
                  fill={fills[a.id] ? findColor(fills[a.id])!.hex : UNPAINTED}
                  stroke={OUTLINE}
                  strokeWidth={4}
                  strokeLinejoin="round"
                  onPress={() => paint(a.id)}
                />
              ))}
            </Svg>
          </View>
        ) : null}
        {rewardKey > 0 ? (
          <View style={styles.reward} pointerEvents="none">
            <PopBanner key={rewardKey} text="Hambalyo! +1 ⭐" />
          </View>
        ) : null}
      </View>

      <View style={styles.actions}>
        <BigButton label="Tirtir" emoji="🧽" color={colors.back} onPress={clear} style={styles.action} />
        <BigButton label="Sawir kale" emoji="➡️" color={colors.tirinta} onPress={nextPicture} style={styles.action} />
      </View>

      {/* Palette: 6 colors in 2 rows of 3 */}
      <View style={[styles.palette, { width: MIN_TOUCH * 3 + PALETTE_GAP * 2 }]}>
        {somaliColors.map((c) => (
          <Pressable
            key={c.id}
            onPress={() => chooseColor(c)}
            accessibilityRole="button"
            accessibilityLabel={c.word}
            accessibilityState={{ selected: c.id === selected.id }}>
            <ColorCircle
              color={c}
              size={MIN_TOUCH}
              selected={c.id === selected.id}
              style={c.id === selected.id ? styles.selected : undefined}
            />
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  pictureArea: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  paper: {
    backgroundColor: colors.white,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  reward: { position: 'absolute', bottom: 12 },
  actions: { flexDirection: 'row', gap: 12, paddingHorizontal: SCREEN_PADDING, paddingTop: 10 },
  action: { flex: 1, minHeight: MIN_TOUCH, paddingHorizontal: 12, paddingVertical: 6, gap: 8, borderRadius: 30 },
  palette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: PALETTE_GAP,
    alignSelf: 'center',
    paddingTop: 12,
    paddingBottom: 12,
  },
  selected: { transform: [{ scale: 1.08 }] },
});

import { StyleSheet, Text, View } from 'react-native';

import type { Scene, SceneActor } from '@/data/stories/types';
import { art, borderWidth, cardColor, colors, fonts, radius, shadows } from '@/theme';
import Geelo from '../geelo/Geelo';
import Illustration from '../illustrations/Illustration';
import StoryBackground from './StoryBackground';

export const SCENE_RATIO = 0.75; // pictures are 4 wide × 3 high

type Props = { scene: Scene; width: number };

// A story picture: background + characters and things, placed as the data says.
// Actors lower on the picture are drawn later, so they stand in front.
export default function StoryScene({ scene, width }: Props) {
  const height = width * SCENE_RATIO;
  const actors = [...scene.actors].sort((a, b) => a.y - b.y);

  return (
    <View style={[styles.scene, { width, height }]}>
      <StoryBackground kind={scene.background} width={width} height={height} />
      {actors.map((a, i) => (
        <Actor key={i} actor={a} width={width} height={height} />
      ))}
    </View>
  );
}

function Actor({ actor: a, width, height }: { actor: SceneActor; width: number; height: number }) {
  const size = a.size * width;
  const boxHeight = a.kind === 'board' ? size * 0.75 : size;
  const place = {
    left: a.x * width - size / 2,
    top: a.y * height - boxHeight,
    width: size,
    height: boxHeight,
  };
  const flip = a.flip ? styles.flip : undefined;

  switch (a.kind) {
    case 'geelo':
      return (
        <View style={[styles.actor, place, flip]}>
          <Geelo size={size} mood={a.mood} />
        </View>
      );
    case 'picture':
      return (
        <View style={[styles.actor, place, flip]}>
          <Illustration name={a.name} size={size} />
        </View>
      );
    case 'letter': {
      const color = cardColor(a.text.charCodeAt(0));
      return (
        <View style={[styles.actor, place, styles.letter, { borderColor: color, borderRadius: size / 2 }]}>
          <Text style={[styles.letterText, { color, fontSize: size * 0.55 }]}>{a.text}</Text>
        </View>
      );
    }
    case 'board':
      return (
        <View style={[styles.actor, place, styles.board]}>
          <Text style={[styles.boardText, { fontSize: boxHeight * 0.55 }]}>{a.text}</Text>
        </View>
      );
  }
}

const styles = StyleSheet.create({
  scene: { overflow: 'hidden', borderRadius: radius.lg, backgroundColor: colors.surface },
  actor: { position: 'absolute' },
  flip: { transform: [{ scaleX: -1 }] },
  letter: {
    backgroundColor: colors.surface,
    borderWidth: borderWidth.regular,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  letterText: { fontFamily: fonts.black },
  board: {
    backgroundColor: art.greenDark,
    borderWidth: borderWidth.thick,
    borderColor: art.brown,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boardText: { fontFamily: fonts.black, color: colors.white },
});

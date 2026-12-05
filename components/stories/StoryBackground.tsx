import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import type { SceneBackground } from '@/data/stories/types';
import { palette } from '@/theme';

type Props = { kind: SceneBackground; width: number; height: number };

const SKY: Record<Exclude<SceneBackground, 'classroom'>, [string, string]> = {
  day: [palette.sky, palette.skyLight],
  hot: [palette.hotSky, palette.sandLight],
  evening: [palette.eveningSky, palette.eveningGlow],
};

// The backdrop of a story page: sky + sand outside, or a classroom.
export default function StoryBackground({ kind, width: w, height: h }: Props) {
  if (kind === 'classroom') {
    return (
      <Svg width={w} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
        <Rect width={w} height={h} fill={palette.sandLight} />
        <Rect y={h * 0.8} width={w} height={h * 0.2} fill={palette.sandDeep} />
        <Rect y={h * 0.8 - 4} width={w} height={8} fill={palette.sand} />
      </Svg>
    );
  }
  const [top, bottom] = SKY[kind];
  return (
    <Svg width={w} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <LinearGradient id={`sky-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={top} />
          <Stop offset="1" stopColor={bottom} />
        </LinearGradient>
      </Defs>
      <Rect width={w} height={h} fill={`url(#sky-${kind})`} />
      {kind === 'hot' ? (
        <>
          <Circle cx={w * 0.86} cy={h * 0.18} r={w * 0.16} fill={palette.sunYellow} opacity={0.3} />
          <Circle cx={w * 0.86} cy={h * 0.18} r={w * 0.1} fill={palette.sunYellow} />
        </>
      ) : kind === 'evening' ? (
        <Circle cx={w * 0.2} cy={h * 0.5} r={w * 0.07} fill={palette.sunset} />
      ) : (
        <Circle cx={w * 0.12} cy={h * 0.16} r={w * 0.06} fill={palette.sunYellow} />
      )}
      <Path
        d={`M0,${h * 0.6} Q${w / 2},${h * 0.48} ${w},${h * 0.6} L${w},${h} L0,${h} Z`}
        fill={kind === 'evening' ? palette.sandDeep : palette.sand}
      />
    </Svg>
  );
}

import { StyleSheet } from 'react-native';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

import { art, colors, palette } from '@/theme';

type Props = {
  width: number;
  height: number;
  groundY: number; // where the sand starts (Geelo stands here)
};

// Soft sky, a sun, clouds, far hills with an acacia tree, and warm sand.
// Plain shapes only, so it is light and fast on cheap phones.
export default function HomeBackground({ width: w, height: h, groundY: g }: Props) {
  const cloud = (x: number, y: number, s: number) => (
    <>
      <Ellipse cx={x} cy={y} rx={34 * s} ry={14 * s} fill={colors.white} opacity={0.9} />
      <Circle cx={x - 12 * s} cy={y - 8 * s} r={14 * s} fill={colors.white} opacity={0.9} />
      <Circle cx={x + 10 * s} cy={y - 12 * s} r={18 * s} fill={colors.white} opacity={0.9} />
    </>
  );

  return (
    <Svg width={w} height={h} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={palette.sky} />
          <Stop offset="1" stopColor={palette.skyLight} />
        </LinearGradient>
        <LinearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={palette.sand} />
          <Stop offset="1" stopColor={palette.sandLight} />
        </LinearGradient>
      </Defs>

      <Rect x={0} y={0} width={w} height={g + 40} fill="url(#sky)" />

      {/* sun */}
      <Circle cx={w * 0.14} cy={g * 0.3} r={46} fill={palette.sunYellow} opacity={0.25} />
      <Circle cx={w * 0.14} cy={g * 0.3} r={30} fill={palette.sunYellow} />

      {cloud(w * 0.72, g * 0.28, 1)}
      {cloud(w * 0.38, g * 0.14, 0.7)}

      {/* far hills */}
      <Path
        d={`M0,${g - 30} Q${w * 0.2},${g - 80} ${w * 0.45},${g - 34} T${w},${g - 46} L${w},${g + 20} L0,${g + 20} Z`}
        fill={palette.sandDeep}
        opacity={0.55}
      />

      {/* an acacia tree on the far hill */}
      <Rect x={w * 0.84 - 3} y={g - 82} width={6} height={36} rx={3} fill={art.brownDark} />
      <Ellipse cx={w * 0.84} cy={g - 84} rx={30} ry={9} fill={palette.tree} />

      {/* the sand Geelo stands on */}
      <Path d={`M0,${g + 6} Q${w * 0.5},${g - 26} ${w},${g + 6} L${w},${h} L0,${h} Z`} fill="url(#sand)" />
    </Svg>
  );
}

import { memo } from 'react';
import Svg, { Path } from 'react-native-svg';

import { colors } from '@/theme';
import { TINT, type Shape } from './shapes';

type Props = {
  shapes: Shape[];
  width: number;
  height?: number; // defaults to a square
  viewBox?: string;
  tint?: string; // color for TINT parts
  silhouette?: boolean; // one dark shape (quiz target); soft glows and shines are left out
};

// Draws a list of shapes (see shapes.ts). Touches pass through to the parent.
function ArtSvg({ shapes, width, height = width, viewBox = '0 0 100 100', tint = colors.text, silhouette }: Props) {
  const paint = (v?: string) => (silhouette ? (v ? colors.text : v) : v === TINT ? tint : v);
  const visible = silhouette ? shapes.filter((s) => s.opacity === undefined) : shapes;
  return (
    <Svg width={width} height={height} viewBox={viewBox} pointerEvents="none">
      {visible.map((s, i) => (
        <Path
          key={i}
          d={s.d}
          fill={paint(s.fill) ?? 'none'}
          stroke={paint(s.stroke)}
          strokeWidth={s.width}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={s.opacity}
        />
      ))}
    </Svg>
  );
}

export default memo(ArtSvg);

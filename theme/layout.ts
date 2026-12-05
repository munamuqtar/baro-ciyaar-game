import type { ViewStyle } from 'react-native';

// Minimum touch target for small fingers (see CLAUDE.md: min 80px).
export const MIN_TOUCH = 80;

// Space between things. Use these instead of random numbers.
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const SCREEN_PADDING = spacing.lg; // left/right padding of every screen
export const GRID_GAP = spacing.md; // gap between cards in a grid
export const MAX_CONTENT_WIDTH = 600; // on tablets, content stays this wide

// How round corners are.
export const radius = {
  sm: 12,
  md: 20,
  lg: 28,
  xl: 36,
  xxl: 48,
  round: 999, // pills and circles
};

export const borderWidth = {
  thin: 2,
  regular: 4,
  thick: 6,
};

// Soft shadows (iOS uses shadow*, Android uses elevation).
const shadow = (elevation: number, opacity: number, radiusPx: number, y: number): ViewStyle => ({
  elevation,
  shadowColor: '#000',
  shadowOpacity: opacity,
  shadowRadius: radiusPx,
  shadowOffset: { width: 0, height: y },
});

export const shadows = {
  none: {} as ViewStyle,
  sm: shadow(2, 0.1, 3, 2),
  md: shadow(4, 0.15, 6, 3),
  lg: shadow(6, 0.2, 8, 5),
};

// How much a button shrinks when pressed.
export const pressedScale = {
  small: { transform: [{ scale: 0.92 }] },
  big: { transform: [{ scale: 0.96 }], opacity: 0.92 },
} satisfies Record<string, ViewStyle>;

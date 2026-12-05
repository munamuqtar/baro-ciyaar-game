import { useWindowDimensions } from 'react-native';

import { MIN_TOUCH } from '@/components/theme';

export const GRID_GAP = 12;
export const SCREEN_PADDING = 16;

// Width of one card when `columns` cards share a row (never below 80px).
// On tablets the content stays at most 600px wide.
export function useCardSize(columns: number, gap = GRID_GAP) {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 600) - SCREEN_PADDING * 2;
  const cardSize = Math.max(MIN_TOUCH, Math.floor((contentWidth - gap * (columns - 1)) / columns));
  return { cardSize, contentWidth };
}

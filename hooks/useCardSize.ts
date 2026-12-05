import { useWindowDimensions } from 'react-native';

import { GRID_GAP, MAX_CONTENT_WIDTH, MIN_TOUCH, SCREEN_PADDING } from '@/theme';

// Width of one card when `columns` cards share a row (never below 80px).
// On tablets the content stays at most 600px wide.
export function useCardSize(columns: number, gap = GRID_GAP) {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH) - SCREEN_PADDING * 2;
  const cardSize = Math.max(MIN_TOUCH, Math.floor((contentWidth - gap * (columns - 1)) / columns));
  return { cardSize, contentWidth };
}

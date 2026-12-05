// Bright, child-friendly colors and sizes used across the app.
export const colors = {
  background: '#FFF6E0', // warm cream (desert sand)
  text: '#3E2723',
  white: '#FFFFFF',
  xarfaha: '#FF7043', // orange
  tirinta: '#29B6F6', // sky blue
  midabada: '#66BB6A', // green
  back: '#AB47BC', // purple
  geelo: '#D7A86E', // camel brown
  star: '#FFC107', // gold
  success: '#43A047', // happy green
  gentle: '#7E57C2', // soft purple for "try again" (never red)
  muted: '#EFE3C8', // light sand for unselected things
};

// Bright card colors (deep enough for white letters to stay readable).
export const cardColors = [
  '#E53935', // red
  '#F4511E', // orange
  '#FB8C00', // amber
  '#43A047', // green
  '#00897B', // teal
  '#039BE5', // blue
  '#3949AB', // indigo
  '#8E24AA', // purple
  '#D81B60', // pink
];

export function cardColor(index: number): string {
  return cardColors[((index % cardColors.length) + cardColors.length) % cardColors.length];
}

// Minimum touch target for small fingers (see CLAUDE.md: min 80px).
export const MIN_TOUCH = 80;

// Each number (1–10) always gets the same bright color.
export function numberColor(value: number): string {
  return cardColor(value - 1);
}

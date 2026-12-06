// All colors of Baro & Ciyaar, in one place.
// Inspired by the Somali landscape: warm sand, blue sky, sunsets and green trees.

export const palette = {
  // Sand & earth
  sand: '#F6D9A0',
  sandLight: '#FFF4DC',
  sandDeep: '#E8BC78',
  // Sky
  sky: '#9ED8FF',
  skyLight: '#DDF2FF',
  // Sunset
  sunset: '#FF7A45',
  sunsetPink: '#F25C8A',
  sunYellow: '#FFC93C',
  hotSky: '#FFE08A', // story pages: a hot day
  eveningSky: '#FF9F6B', // story pages: sunset
  eveningGlow: '#FFD8C8',
  // Trees
  tree: '#4CB860',
  treeLight: '#9ADB7C',
  // Others
  ocean: '#2FA0EC',
  berry: '#9C5BD6',
  ink: '#3B2A20', // dark brown, softer than black
  inkSoft: '#7A6555',
  white: '#FFFFFF',
};

export const colors = {
  background: palette.sandLight, // screen background
  surface: palette.white, // cards, bubbles
  text: palette.ink,
  textSoft: palette.inkSoft,
  white: palette.white,
  // One color per learning area (used on home cards, headers, accents)
  xarfaha: palette.sunset,
  tirinta: palette.ocean,
  midabada: palette.tree,
  back: palette.berry, // back button, secondary buttons
  star: palette.sunYellow,
  success: '#34A853', // "Waa sax!"
  gentle: '#8A63D2', // "Isku day mar kale!" — soft purple, never red
  danger: '#D84315', // parent area only: "reset progress"
  muted: '#F1E4C8', // unselected tabs, empty dots
  border: 'rgba(59, 42, 32, 0.16)', // soft edge that keeps white/yellow visible
  outline: '#4A3426', // the dark line around every drawing
  unpainted: '#ECE6D8', // Rinji areas before painting
  overlay: 'rgba(255, 255, 255, 0.85)',
};

// Home category cards (keys used in data/categories: CategoryColor).
export const categoryColors: Record<string, string> = {
  sunset: palette.sunset,
  ocean: palette.ocean,
  tree: palette.tree,
  berry: palette.berry,
  pink: palette.sunsetPink,
  teal: '#00A99D',
  gold: '#E8A400',
  indigo: '#5C6BC0',
};

// Bright card colors (deep enough for white letters to stay readable).
export const cardColors = [
  '#E53935', // red
  '#F4511E', // orange
  '#EF8A00', // amber
  '#34A853', // green
  '#00897B', // teal
  '#1E88E5', // blue
  '#3949AB', // indigo
  '#8E24AA', // purple
  '#D81B60', // pink
];

export function cardColor(index: number): string {
  return cardColors[((index % cardColors.length) + cardColors.length) % cardColors.length];
}

// Each number (1–10) always gets the same bright color.
export function numberColor(value: number): string {
  return cardColor(value - 1);
}

// Colors used inside the drawings (illustrations, icons, Geelo).
export const art = {
  outline: colors.outline,
  white: '#FFFFFF',
  cream: '#FFF3DC',
  red: '#F0504A',
  redDark: '#C93A36',
  orange: '#FF9A3D',
  orangeDark: '#E0782A',
  yellow: '#FFD23F',
  yellowLight: '#FFF0A8',
  yellowDark: '#F2B630',
  green: '#5CC064',
  greenDark: '#3E9B4C',
  greenLight: '#A6E28C',
  blue: '#4AA8F0',
  blueDark: '#2B7FC4',
  blueLight: '#CBE8FF',
  navy: '#2A2F5C',
  purple: '#9C6ADE',
  pink: '#FF9CB0',
  pinkDark: '#F25C8A',
  brown: '#A86B3C',
  brownDark: '#7A4B2A',
  tan: '#D9A066',
  gray: '#A9A6A0',
  grayLight: '#D6D2CA',
  grayDark: '#6F6B66',
  skin: '#B97A4E',
  hair: '#2E2320',
  // Geelo the camel
  camel: '#E9BC7E',
  camelDark: '#C98F4F',
  camelLight: '#F8DDB2',
  hoof: '#7A5236',
};

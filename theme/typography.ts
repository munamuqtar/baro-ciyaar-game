import type { TextStyle } from 'react-native';

import { colors } from './colors';

// Nunito: round, friendly, and very readable for children. Only 2 weights are
// bundled to keep the app small. Loaded in app/_layout.tsx (see useAppFonts).
// If the font cannot load, the phone's own font is used instead.
export const fonts = {
  bold: 'Nunito_800ExtraBold', // labels, small text
  black: 'Nunito_900Black', // titles, big letters and numbers
};

export const fontSize = {
  xs: 14, // small notes for parents only
  sm: 16,
  md: 20,
  lg: 24,
  xl: 30,
  xxl: 38,
  huge: 48,
  giant: 60, // the big digit on the counting screen
};

// Ready-made text styles. Use `...type.title` in a StyleSheet.
export const type = {
  title: { fontFamily: fonts.black, fontSize: fontSize.xl, color: colors.text },
  heading: { fontFamily: fonts.black, fontSize: fontSize.lg, color: colors.text },
  button: { fontFamily: fonts.black, fontSize: fontSize.xl, color: colors.white },
  label: { fontFamily: fonts.bold, fontSize: fontSize.md, color: colors.text },
  small: { fontFamily: fonts.bold, fontSize: fontSize.sm, color: colors.text },
  // Big letters and numbers on cards (size is set per card).
  display: { fontFamily: fonts.black, color: colors.white },
} satisfies Record<string, TextStyle>;

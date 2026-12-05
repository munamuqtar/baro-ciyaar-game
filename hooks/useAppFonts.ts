import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { Nunito_900Black } from '@expo-google-fonts/nunito/900Black';
import { useFonts } from 'expo-font';
import { useEffect, useState } from 'react';

import { fonts } from '@/theme';

const MAX_WAIT_MS = 2500;

// Loads the app's font (bundled, works offline). Returns true when the app may
// show: once the font is ready — or if it fails or takes too long, in which
// case the phone's own font is used as a fallback.
export function useAppFonts(): boolean {
  const [loaded, error] = useFonts({
    [fonts.bold]: Nunito_800ExtraBold,
    [fonts.black]: Nunito_900Black,
  });
  const [gaveUp, setGaveUp] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGaveUp(true), MAX_WAIT_MS);
    return () => clearTimeout(t);
  }, []);

  return loaded || !!error || gaveUp;
}

import ArtSvg from './ArtSvg';
import { iconArt, type IconName } from './icons';

type Props = {
  name: IconName;
  size: number;
  tint?: string; // color for the tintable parts (arrows, speaker)
};

// A small drawing for buttons and badges, e.g. <Icon name="star" size={28} />.
export default function Icon({ name, size, tint }: Props) {
  return <ArtSvg shapes={iconArt[name]} width={size} tint={tint} />;
}

export type { IconName };

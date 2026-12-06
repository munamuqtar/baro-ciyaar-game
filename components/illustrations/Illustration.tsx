import type { IllustrationName } from '@/data/types';
import ArtSvg from './ArtSvg';
import { pictureArt } from './pictures';

type Props = { name: IllustrationName; size: number; silhouette?: boolean };

// A picture from the app's drawing set, e.g. <Illustration name="bisad" size={120} />.
export default function Illustration({ name, size, silhouette }: Props) {
  return <ArtSvg shapes={pictureArt[name]} width={size} silhouette={silhouette} />;
}

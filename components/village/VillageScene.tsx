import { useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';

import { sfx } from '@/data/phrases';
import type { VillageItem } from '@/data/village';
import { playSfx } from '@/hooks/useSound';
import Geelo, { type GeeloMood } from '../geelo/Geelo';
import HomeBackground from '../home/HomeBackground';
import VillagePiece from './VillagePiece';

const HORIZON = 0.3; // where the sand starts, as a share of the scene height
const GEELO = { x: 0.44, y: 0.99, size: 0.32 };

type Props = {
  shown: VillageItem[]; // unlocked items the child has already celebrated
  next?: VillageItem; // the next goal (drawn faded)
  justAdded?: string; // id of the item that should pop in
};

// The village picture: sky, sand, every unlocked item in its place, and Geelo.
// Things lower on the screen are drawn later, so they stand in front.
export default function VillageScene({ shown, next, justAdded }: Props) {
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [mood, setMood] = useState<GeeloMood>('idle');
  const [hops, setHops] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setBox({ width, height });
  };

  const { width: W, height: H } = box;
  const pieces = [...shown.map((item) => ({ item, locked: false })), ...(next ? [{ item: next, locked: true }] : [])]
    .flatMap(({ item, locked }) =>
      (item.place.copies ?? [{ dx: 0, dy: 0 }]).map((c, i) => ({
        key: `${item.id}-${i}`,
        item,
        locked,
        x: item.place.x + c.dx,
        y: item.place.y + c.dy,
      })),
    )
    .sort((a, b) => a.y - b.y);
  const geeloSize = GEELO.size * W;

  return (
    <View style={styles.scene} onLayout={onLayout}>
      {W > 0 ? (
        <>
          <HomeBackground width={W} height={H} groundY={H * HORIZON} />
          {pieces.map((p) => {
            const size = p.item.place.size * W;
            return (
              <VillagePiece
                key={p.key}
                item={p.item}
                size={size}
                left={p.x * W - size / 2}
                top={p.y * H - size}
                locked={p.locked}
                appear={p.item.id === justAdded}
              />
            );
          })}
          <View style={[styles.geelo, { left: GEELO.x * W - geeloSize / 2, top: GEELO.y * H - geeloSize }]}>
            <Geelo
              size={geeloSize}
              mood={mood}
              replay={hops}
              onPress={() => {
                playSfx(sfx.tap);
                setMood('happy');
                setHops((n) => n + 1);
              }}
            />
          </View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  scene: { flex: 1, overflow: 'hidden' },
  geelo: { position: 'absolute' },
});

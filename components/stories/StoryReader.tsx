import { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type GestureResponderEvent,
} from 'react-native';

import { phrases, sfx } from '@/data/phrases';
import { sentenceAudio, type Story } from '@/data/stories/types';
import { hasSound, playSfx, playSound, playVoiceThen, stopSound } from '@/hooks/useSound';
import { useCardSize } from '@/hooks/useCardSize';
import { borderWidth, colors, fontSize, palette, pressedScale, radius, SCREEN_PADDING, spacing, type } from '@/theme';
import ArrowNav from '../ArrowNav';
import Icon, { type IconName } from '../illustrations/Icon';
import StoryScene, { SCENE_RATIO } from './StoryScene';

type Mode = 'readToMe' | 'myself';

type Props = {
  story: Story;
  onFinished: () => void; // after the last page → questions
};

const PAUSE_BETWEEN_SENTENCES = 400;
const PAUSE_BEFORE_NEXT_PAGE = 1000;
const MS_PER_WORD = 550; // reading time when a sentence has no recording yet

// One page at a time: the picture, then the text in big letters.
// "Ii akhri": each sentence is read aloud (and highlighted), pages turn by themselves.
// "Anigaa akhrinaya": the child turns pages (arrows or swipe) and taps sentences to hear them.
export default function StoryReader({ story, onFinished }: Props) {
  // Reading aloud is only offered once the story is recorded.
  const canReadAloud = hasSound(sentenceAudio(story.id, 0, 0));
  const [mode, setMode] = useState<Mode>(canReadAloud ? 'readToMe' : 'myself');
  const [page, setPage] = useState(0);
  const [sentence, setSentence] = useState(canReadAloud ? 0 : -1); // highlighted sentence (-1 = none)
  const { contentWidth } = useCardSize(1);
  const { height } = useWindowDimensions();
  const sceneWidth = Math.min(contentWidth, (height * 0.4) / SCENE_RATIO);

  const finishedRef = useRef(onFinished);
  useEffect(() => {
    finishedRef.current = onFinished;
  });

  const { sentences } = story.pages[page];
  const isLastPage = page === story.pages.length - 1;

  // Read to me: say the highlighted sentence, then move on.
  useEffect(() => {
    if (mode !== 'readToMe' || sentence < 0) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancel: (() => void) | null = null;

    const next = () => {
      const moreOnPage = sentence + 1 < sentences.length;
      timer = setTimeout(
        () => {
          if (moreOnPage) setSentence(sentence + 1);
          else if (!isLastPage) {
            setPage(page + 1);
            setSentence(0);
          } else finishedRef.current();
        },
        moreOnPage ? PAUSE_BETWEEN_SENTENCES : PAUSE_BEFORE_NEXT_PAGE,
      );
    };

    const start = setTimeout(() => {
      cancel = playVoiceThen(sentenceAudio(story.id, page, sentence), next);
      if (!cancel) {
        // Not recorded (or voice turned off): wait as long as reading would take.
        const words = sentences[sentence].split(/\s+/).length;
        timer = setTimeout(next, words * MS_PER_WORD);
      }
    }, 300);

    return () => {
      clearTimeout(start);
      clearTimeout(timer);
      cancel?.();
    };
  }, [mode, page, sentence, story.id, sentences, isLastPage]);

  useEffect(() => () => stopSound(), []);

  const goTo = (target: number) => {
    playSfx(sfx.tap);
    if (target >= story.pages.length) {
      stopSound();
      onFinished();
      return;
    }
    if (target < 0) return;
    setPage(target);
    setSentence(mode === 'readToMe' ? 0 : -1);
  };

  const tapSentence = (i: number) => {
    // Tapping a sentence: hear it again (and take over the reading yourself).
    setMode('myself');
    setSentence(i);
    playSound(sentenceAudio(story.id, page, i), sfx.tap);
  };

  const chooseMode = (m: Mode) => {
    if (m === 'readToMe' && !canReadAloud) return;
    stopSound();
    setMode(m);
    setSentence(m === 'readToMe' ? 0 : -1);
    if (m === 'myself') playSound(phrases.anigaaAkhrinaya.audio, sfx.tap);
  };

  // Swipe left / right on the picture to turn the page.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swipeHandlers = {
    onTouchStart: (e: GestureResponderEvent) => {
      touchStart.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY };
    },
    onTouchEnd: (e: GestureResponderEvent) => {
      const start = touchStart.current;
      touchStart.current = null;
      if (!start) return;
      const dx = e.nativeEvent.pageX - start.x;
      const dy = e.nativeEvent.pageY - start.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goTo(page + (dx < 0 ? 1 : -1));
    },
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.modes}>
        <ModeButton
          icon="speaker"
          label="Ii akhri"
          active={mode === 'readToMe'}
          disabled={!canReadAloud}
          onPress={() => chooseMode('readToMe')}
        />
        <ModeButton icon="book" label="Anigaa akhrinaya" active={mode === 'myself'} onPress={() => chooseMode('myself')} />
      </View>

      <View style={styles.picture} {...swipeHandlers}>
        <StoryScene key={page} scene={story.pages[page].picture} width={sceneWidth} />
      </View>

      <ScrollView style={styles.textBox} contentContainerStyle={styles.textContent}>
        <Text style={styles.text}>
          {sentences.map((s, i) => (
            <Text
              key={i}
              onPress={() => tapSentence(i)}
              suppressHighlighting
              style={i === sentence ? styles.highlight : undefined}>
              {s}
              {i < sentences.length - 1 ? ' ' : ''}
            </Text>
          ))}
        </Text>
      </ScrollView>

      <ArrowNav
        color={colors.back}
        position={page + 1}
        total={story.pages.length}
        onPrevious={() => goTo(page - 1)}
        onNext={() => goTo(page + 1)}
      />
    </View>
  );
}

type ModeProps = { icon: IconName; label: string; active: boolean; disabled?: boolean; onPress: () => void };

function ModeButton({ icon, label, active, disabled, onPress }: ModeProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active, disabled }}
      style={({ pressed }) => [
        styles.mode,
        active && styles.modeActive,
        disabled && styles.modeDisabled,
        pressed && !disabled && pressedScale.small,
      ]}>
      <Icon name={icon} size={32} tint={active ? colors.back : colors.textSoft} />
      <Text style={[styles.modeText, active && styles.modeTextActive]} numberOfLines={1} adjustsFontSizeToFit>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  modes: { flexDirection: 'row', gap: spacing.sm, paddingHorizontal: SCREEN_PADDING, paddingBottom: spacing.sm },
  mode: {
    flex: 1,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.round,
    backgroundColor: colors.muted,
    borderWidth: borderWidth.regular,
    borderColor: colors.muted,
  },
  modeActive: { backgroundColor: colors.surface, borderColor: colors.back },
  modeDisabled: { opacity: 0.4 },
  modeText: { ...type.label, flexShrink: 1, color: colors.textSoft },
  modeTextActive: { color: colors.text },
  picture: { alignItems: 'center' },
  textBox: { flex: 1 },
  textContent: { paddingHorizontal: SCREEN_PADDING + spacing.xs, paddingVertical: spacing.md },
  text: { ...type.title, fontSize: fontSize.lg + 2, lineHeight: (fontSize.lg + 2) * 1.5 },
  highlight: { backgroundColor: palette.hotSky, color: colors.text },
});

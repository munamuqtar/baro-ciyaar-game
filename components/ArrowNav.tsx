import { Pressable, StyleSheet, Text, View } from 'react-native';

import { borderWidth, colors, MIN_TOUCH, pressedScale, radius, shadows, spacing, type } from '@/theme';
import Icon from './illustrations/Icon';

type Props = {
  color: string;
  arrowColor?: string; // default white; use a dark one on light colors (white, yellow)
  position: number; // 1-based, shown as "3 / 10"
  total: number;
  onPrevious: () => void;
  onNext: () => void;
};

// Big ◀ / ▶ buttons to move to the previous / next item.
export default function ArrowNav({ color, arrowColor = colors.white, position, total, onPrevious, onNext }: Props) {
  return (
    <View style={styles.row}>
      <ArrowButton icon="arrowLeft" label="Hore" color={color} arrowColor={arrowColor} onPress={onPrevious} />
      <Text style={styles.counter}>
        {position} / {total}
      </Text>
      <ArrowButton icon="arrowRight" label="Xiga" color={color} arrowColor={arrowColor} onPress={onNext} />
    </View>
  );
}

type ButtonProps = {
  icon: 'arrowLeft' | 'arrowRight';
  label: string;
  color: string;
  arrowColor: string;
  onPress: () => void;
};

function ArrowButton({ icon, label, color, arrowColor, onPress }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.button, { backgroundColor: color }, pressed && pressedScale.small]}>
      <Icon name={icon} size={52} tint={arrowColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.lg,
    paddingTop: spacing.sm,
  },
  button: {
    width: 104,
    height: Math.max(MIN_TOUCH, 88),
    borderRadius: radius.round,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: borderWidth.regular,
    borderColor: colors.border, // keeps a white button visible
    ...shadows.md,
  },
  counter: { ...type.heading, color: colors.textSoft },
});

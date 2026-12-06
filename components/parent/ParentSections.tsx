import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { somaliColors } from '@/data/colors';
import { letters } from '@/data/letters';
import { numbers } from '@/data/numbers';
import { ENGINE_CATEGORIES } from '@/data/categories';
import { stories } from '@/data/stories';
import { resetProgress, useProgress, type StarGame } from '@/store/progress';
import { usePlayTime } from '@/store/playTime';
import { DAILY_LIMITS, updateSettings, useSettings } from '@/store/settings';
import { borderWidth, colors, fontSize, pressedScale, radius, shadows, spacing, type } from '@/theme';
import ColorCircle from '../ColorCircle';
import Icon from '../illustrations/Icon';

// The parent area, in parts. Written for grown-ups: plain, calm, no audio.

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const GAMES: { id: StarGame; label: string; rounds: boolean }[] = [
  { id: 'letters', label: 'Xarfaha – Ciyaar', rounds: true },
  { id: 'counting', label: 'Tirinta – Ciyaar', rounds: true },
  { id: 'colors', label: 'Midabada – Ciyaar', rounds: true },
  { id: 'stories', label: 'Sheekooyin – Su’aalo', rounds: true },
  { id: 'painting', label: 'Rinji', rounds: false },
  ...ENGINE_CATEGORIES.map((c) => ({ id: `cat:${c.id}` as StarGame, label: `${c.title} – Ciyaar`, rounds: true })),
];

export function ProgressSection() {
  const p = useProgress();
  const counted = GAMES.reduce((sum, g) => sum + (p.starsByGame[g.id] ?? 0), 0);
  const earlier = p.stars - counted; // stars earned before games were counted separately

  return (
    <Section title="Horumarka">
      <View style={styles.row}>
        <Icon name="star" size={36} />
        <Text style={styles.big}>{p.stars}</Text>
        <Text style={styles.text}>xiddigood wadar ahaan</Text>
      </View>

      <View style={styles.table}>
        <View style={styles.tableRow}>
          <Text style={[styles.cellWide, styles.muted]}>Ciyaarta</Text>
          <Text style={[styles.cell, styles.muted]}>Xiddigo</Text>
          <Text style={[styles.cell, styles.muted]}>Wareegyo</Text>
        </View>
        {GAMES.map((g) => (
          <View key={g.id} style={styles.tableRow}>
            <Text style={styles.cellWide}>{g.label}</Text>
            <Text style={styles.cell}>{p.starsByGame[g.id] ?? 0}</Text>
            <Text style={styles.cell}>{g.rounds ? (p.quizRounds[g.id as keyof typeof p.quizRounds] ?? 0) : '–'}</Text>
          </View>
        ))}
        {earlier > 0 ? (
          <View style={styles.tableRow}>
            <Text style={styles.cellWide}>Hore (ka hor tirinta)</Text>
            <Text style={styles.cell}>{earlier}</Text>
            <Text style={styles.cell}>–</Text>
          </View>
        ) : null}
      </View>

      {ENGINE_CATEGORIES.map((c) => {
        const opened = p.openedItems[c.id] ?? [];
        return (
          <View key={c.id} style={styles.chipsBlock}>
            <Text style={styles.label}>
              {c.title}: {opened.length} / {c.items.length}
              {c.levels.length > 1 ? ` · Heerka ${Math.min(p.levels[c.id] ?? 1, c.levels.length)} / ${c.levels.length}` : ''}
            </Text>
            <View style={styles.chips}>
              {c.items.map((i) => (
                <Chip key={i.id} text={i.word} on={opened.includes(i.id)} />
              ))}
            </View>
          </View>
        );
      })}

      <Text style={styles.label}>
        Sheekooyinka la dhammeeyay: {p.finishedStories.length} / {stories.length}
      </Text>
      <View style={styles.chips}>
        {stories.map((st) => (
          <Chip key={st.id} text={st.title} on={p.finishedStories.includes(st.id)} />
        ))}
      </View>

      <Text style={styles.label}>
        Xarfaha la furay: {p.openedLetters.length} / {letters.length}
      </Text>
      <View style={styles.chips}>
        {letters.map((l) => (
          <Chip key={l.id} text={l.upper} on={p.openedLetters.includes(l.id)} />
        ))}
      </View>

      <Text style={styles.label}>
        Tirooyinka la tiriyay: {p.openedNumbers.length} / {numbers.length}
      </Text>
      <View style={styles.chips}>
        {numbers.map((n) => (
          <Chip key={n.value} text={String(n.value)} on={p.openedNumbers.includes(n.value)} />
        ))}
      </View>

      <Text style={styles.label}>
        Midabada la furay: {p.openedColors.length} / {somaliColors.length}
      </Text>
      <View style={styles.chips}>
        {somaliColors.map((c) => (
          <View key={c.id} style={!p.openedColors.includes(c.id) && styles.off}>
            <ColorCircle color={c} size={36} opened={p.openedColors.includes(c.id)} />
          </View>
        ))}
      </View>
    </Section>
  );
}

function Chip({ text, on }: { text: string; on: boolean }) {
  return (
    <View style={[styles.chip, on ? styles.chipOn : styles.chipOff]}>
      <Text style={[styles.chipText, on && styles.chipTextOn]}>{text}</Text>
    </View>
  );
}

export function PlayTimeSection() {
  const { dailyLimit } = useSettings();
  const { seconds } = usePlayTime();

  return (
    <Section title="Waqtiga ciyaarta maalintii">
      <View style={styles.options}>
        {DAILY_LIMITS.map((m) => {
          const on = m === dailyLimit;
          return (
            <Pressable
              key={m}
              onPress={() => updateSettings({ dailyLimit: m })}
              accessibilityRole="radio"
              accessibilityState={{ selected: on }}
              style={({ pressed }) => [styles.option, on && styles.optionOn, pressed && pressedScale.small]}>
              <Text style={[styles.optionText, on && styles.optionTextOn]}>{m === 0 ? 'Xad la’aan' : `${m} daq`}</Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.text}>Maanta waa la ciyaaray {Math.floor(seconds / 60)} daqiiqo.</Text>
      <Text style={styles.note}>
        Marka waqtigu dhammaado, Geelo wuu seexdaa. Waalid kaliya ayaa waqti dheeri ah ku dari kara.
      </Text>
    </Section>
  );
}

export function SoundSection() {
  const { sfx, voice } = useSettings();
  return (
    <Section title="Codadka">
      <ToggleRow label="Dhawaaqyada yaryar (taabashada)" value={sfx} onChange={(v) => updateSettings({ sfx: v })} />
      <ToggleRow label="Codka hadalka (xarfaha, erayada)" value={voice} onChange={(v) => updateSettings({ voice: v })} />
    </Section>
  );
}

function ToggleRow({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={styles.toggle}>
      <Text style={[styles.text, styles.flex]}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.midabada, false: colors.muted }}
        thumbColor={colors.surface}
        accessibilityLabel={label}
      />
    </View>
  );
}

export function ResetSection() {
  const [asking, setAsking] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <Section title="Tirtir horumarka">
      {done ? (
        <Text style={styles.text}>Horumarka waa la tirtiray.</Text>
      ) : asking ? (
        <View style={styles.confirm}>
          <Text style={styles.text}>
            Ma hubtaa? Dhammaan xiddigaha, tuulada Geelo iyo horumarka waa la tirtiri doonaa. Tan dib looma celin karo.
          </Text>
          <View style={styles.options}>
            <Pressable
              onPress={() => {
                resetProgress();
                setAsking(false);
                setDone(true);
              }}
              accessibilityRole="button"
              style={({ pressed }) => [styles.button, styles.danger, pressed && pressedScale.small]}>
              <Text style={[styles.optionText, styles.optionTextOn]}>Haa, tirtir</Text>
            </Pressable>
            <Pressable
              onPress={() => setAsking(false)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.button, pressed && pressedScale.small]}>
              <Text style={styles.optionText}>Maya</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <Pressable
          onPress={() => setAsking(true)}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, styles.dangerOutline, pressed && pressedScale.small]}>
          <Text style={[styles.optionText, styles.dangerText]}>Tirtir dhammaan horumarka</Text>
        </Pressable>
      )}
      <Text style={styles.note}>Dejinta (codadka iyo waqtiga) lama tirtirayo.</Text>
    </Section>
  );
}

export function AboutSection() {
  return (
    <Section title="Ku saabsan & asturnaanta">
      <Text style={styles.text}>
        Baro & Ciyaar waxa loogu talagalay carruurta 3–9 jir ah si ay af Soomaali ugu bartaan xarfaha, tirooyinka iyo
        midabada.
      </Text>
      <Text style={styles.text}>• Xayeysiis ma jiro.</Text>
      <Text style={styles.text}>• Wax xog ah lagama ururiyo, lamana diro.</Text>
      <Text style={styles.text}>• Internet looma baahna. Wax walba waxay ku jiraan taleefankan oo kaliya.</Text>
    </Section>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  sectionTitle: { ...type.heading },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  big: { ...type.title },
  text: { ...type.small },
  label: { ...type.small, color: colors.textSoft },
  note: { ...type.small, color: colors.textSoft, fontSize: fontSize.xs },
  muted: { color: colors.textSoft },
  flex: { flex: 1 },
  table: { gap: spacing.xs },
  tableRow: { flexDirection: 'row', gap: spacing.sm },
  cellWide: { ...type.small, flex: 2 },
  cell: { ...type.small, flex: 1, textAlign: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chipsBlock: { gap: spacing.xs },
  chip: { minWidth: 36, height: 36, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xs },
  chipOn: { backgroundColor: colors.success },
  chipOff: { backgroundColor: colors.muted },
  chipText: { ...type.small, color: colors.textSoft },
  chipTextOn: { color: colors.white },
  off: { opacity: 0.35 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radius.round,
    borderWidth: borderWidth.thin,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionOn: { backgroundColor: colors.tirinta, borderColor: colors.tirinta },
  optionText: { ...type.small },
  optionTextOn: { color: colors.white },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 48 },
  confirm: { gap: spacing.md },
  button: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.round,
    borderWidth: borderWidth.thin,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  danger: { backgroundColor: colors.danger, borderColor: colors.danger },
  dangerOutline: { borderColor: colors.danger },
  dangerText: { color: colors.danger },
});

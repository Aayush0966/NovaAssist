import type { ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { color, motion, size, space, type } from '../tokens';

const icons = {
  alarm: require('../../../assets/icons/alarm.png'),
  check: require('../../../assets/icons/check.png'),
  chevron: require('../../../assets/icons/chevron.png'),
  clock: require('../../../assets/icons/clock.png'),
  down: require('../../../assets/icons/down.png'),
  home: require('../../../assets/icons/home.png'),
  insights: require('../../../assets/icons/insights.png'),
  notes: require('../../../assets/icons/notes.png'),
  planner: require('../../../assets/icons/planner.png'),
  plus: require('../../../assets/icons/plus.png'),
  tasks: require('../../../assets/icons/tasks.png'),
  trash: require('../../../assets/icons/trash.png'),
};
export type IconName = keyof typeof icons;

/** Kit icons are rasterised stroke SVGs, tinted to follow the text colour. */
export function Icon({ name, size: s = size.icon, tint = color.ink, style }: { name: IconName; size?: number; tint?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <View style={style} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <Image source={icons[name]} style={{ width: s, height: s, tintColor: tint }} />
    </View>
  );
}

/** Pressable with the prototype's press feedback (slight shrink). */
export function Tap({ style, ...rest }: PressableProps & { style?: StyleProp<ViewStyle> }) {
  return <Pressable {...rest} style={({ pressed }) => [style, pressed && { transform: [{ scale: motion.press }], opacity: 0.9 }]} />;
}

export function Divider({ inset = 0 }: { inset?: number }) {
  return <View style={{ height: StyleSheet.hairlineWidth * 2, backgroundColor: color.line, marginLeft: inset }} />;
}

export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <View style={styles.sectionRow}>
      <Text accessibilityRole="header" style={[type.sectionTitle, { color: color.ink }]}>
        {children}
      </Text>
      {right}
    </View>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <View style={styles.track}>
      <View style={[styles.fill, { width: `${Math.round(value * 100)}%` }]} />
    </View>
  );
}

/** 48 dp circular shortcut, e.g. Reminders and Calendar on Tasks. */
export function RoundButton({ icon, label, onPress, disabled }: { icon: IconName; label: string; onPress?: () => void; disabled?: boolean }) {
  return (
    <Tap accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} onPress={disabled ? undefined : onPress} style={styles.round}>
      <Icon name={icon} size={size.navIcon} />
    </Tap>
  );
}

const styles = StyleSheet.create({
  sectionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  track: { height: size.progressHeight, borderRadius: size.progressHeight / 2, backgroundColor: color.track, marginVertical: space.md, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: size.progressHeight / 2, backgroundColor: color.bar },
  round: { width: size.touch, height: size.touch, borderRadius: size.touch / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: color.surface2 },
});

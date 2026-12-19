import { StyleSheet, Text, View } from 'react-native';
import { color, elevation, radius, size, space, type } from '../tokens';
import { Icon, Tap, type IconName } from './primitives';

export type TabId = 'home' | 'tasks' | 'notes' | 'clock' | 'insights';
const tabs: { id: TabId; label: string; icon: IconName }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'tasks', label: 'Tasks', icon: 'tasks' },
  { id: 'notes', label: 'Notes', icon: 'notes' },
  { id: 'clock', label: 'Clock', icon: 'clock' },
  { id: 'insights', label: 'Insights', icon: 'insights' },
];

type Props = {
  active: TabId;
  bottom: number;
  /** Tabs without a handler are shown but marked disabled until their screen exists. */
  onNavigate?: Partial<Record<TabId, () => void>>;
};

/** Floating forest bar; the active tab widens into a peach pill with its label. */
export function BottomNav({ active, bottom, onNavigate = {} }: Props) {
  return (
    <View accessibilityRole="tablist" style={[styles.bar, { bottom }]}>
      {tabs.map((t) => {
        const on = t.id === active;
        const go = onNavigate[t.id];
        return (
          <Tap
            key={t.id}
            accessibilityRole="tab"
            accessibilityLabel={t.label}
            accessibilityState={{ selected: on, disabled: !on && !go }}
            onPress={on ? undefined : go}
            style={[styles.tab, on && styles.on]}
          >
            <Icon name={t.icon} size={size.navIcon} tint={on ? color.ink : color.inactiveTab} />
            {on && <Text style={[type.navLabel, { color: color.ink }]}>{t.label}</Text>}
          </Tap>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: size.nav.inset,
    right: size.nav.inset,
    height: size.nav.height,
    borderRadius: size.nav.height / 2,
    padding: space.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: color.deep,
    borderWidth: 1,
    borderColor: color.edge,
    zIndex: 30,
    ...elevation.nav,
  },
  tab: { flex: 1, minWidth: size.touch, height: size.nav.pillHeight, borderRadius: radius.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm },
  on: { flex: 0, width: size.nav.activeWidth, backgroundColor: color.mic },
});

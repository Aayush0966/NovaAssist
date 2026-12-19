import { StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { color, elevation, radius, size, space, type } from '../tokens';
import { Icon, Tap, type IconName } from './primitives';

type ButtonProps = { label: string; icon?: IconName; onPress?: () => void; style?: StyleProp<ViewStyle> };

/** The one peach call to action on a screen. */
export function PrimaryButton({ label, icon, onPress, style }: ButtonProps) {
  return (
    <Tap accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={[styles.primary, style]}>
      {icon && <Icon name={icon} size={size.navIcon} />}
      <Text style={[type.button, { color: color.ink }]}>{label}</Text>
    </Tap>
  );
}

/** Floating "+ label" button, centred above the bottom nav. */
export function Fab({ label, onPress, bottom }: { label: string; onPress?: () => void; bottom: number }) {
  return <PrimaryButton label={label} icon="plus" onPress={onPress} style={[styles.fab, { bottom }]} />;
}

const styles = StyleSheet.create({
  primary: {
    minHeight: size.fab.height,
    paddingHorizontal: space.xl,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
    backgroundColor: color.mic,
  },
  fab: { position: 'absolute', alignSelf: 'center', width: size.fab.width, zIndex: 20, ...elevation.fab },
});

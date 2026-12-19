import { StyleSheet, Text, View } from 'react-native';
import { color, space, type } from '../tokens';
import { Icon, type IconName } from './primitives';

/** Centered empty message with an icon badge; `body` carries the action hint. */
export function EmptyState({ icon, title, body }: { icon: IconName; title: string; body: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.badge}>
        <Icon name={icon} size={34} tint={color.outline} />
      </View>
      <Text accessibilityRole="header" style={[type.emptyTitle, styles.title]}>
        {title}
      </Text>
      <Text style={[type.body, styles.body]}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingTop: 64, paddingHorizontal: space.xl },
  badge: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: color.surface2, marginBottom: 20 },
  title: { color: color.ink, marginBottom: space.sm, textAlign: 'center' },
  body: { color: color.prompt, textAlign: 'center' },
});

import { StyleSheet, Text, View } from 'react-native';
import { color, listColor, size, space, type, type ListName } from '../tokens';
import { Divider, Icon, Tap } from './primitives';

type Props = {
  title: string;
  time: string;
  list: ListName;
  completed: boolean;
  onToggle?: () => void;
  onPress?: () => void;
};

/** One task: checkbox, title, due time and list. Transparent so the page art shows through. */
export function TaskRow({ title, time, list, completed, onToggle, onPress }: Props) {
  return (
    <View>
      <View style={styles.row}>
        <Tap
          accessibilityRole="checkbox"
          accessibilityState={{ checked: completed }}
          accessibilityLabel={`Complete ${title}`}
          onPress={onToggle}
          style={styles.checkHit}
        >
          <View style={[styles.check, completed ? styles.checkOn : styles.checkOff]}>
            {completed && <Icon name="check" size={16} tint={color.ivory} />}
          </View>
        </Tap>
        <Tap accessibilityRole="button" accessibilityLabel={`${title}, ${time}, ${list}`} onPress={onPress} style={styles.body}>
          <View style={styles.text}>
            <Text numberOfLines={1} style={[type.rowTitle, completed ? styles.titleDone : styles.title]}>
              {title}
            </Text>
            <View style={styles.meta}>
              <Icon name="alarm" size={16} tint={color.prompt} />
              <Text style={[type.meta, styles.metaText]}>{time}</Text>
              <View style={[styles.dot, { backgroundColor: listColor[list] }]} />
              <Text style={[type.meta, styles.metaText]}>{list}</Text>
            </View>
          </View>
          <Icon name="chevron" size={18} />
        </Tap>
      </View>
      <Divider inset={size.touch} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: size.rowMinHeight },
  checkHit: { width: size.touch, height: size.touch, alignItems: 'center', justifyContent: 'center' },
  check: { width: size.check, height: size.check, borderRadius: size.check / 2, alignItems: 'center', justifyContent: 'center' },
  checkOn: { backgroundColor: color.bar },
  checkOff: { borderWidth: 2, borderColor: color.bar },
  body: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingLeft: space.sm, paddingVertical: space.sm, minHeight: size.touch },
  text: { flex: 1, minWidth: 0 },
  title: { color: color.ink },
  // Make dims done rows to 60% opacity (3.5:1); the prompt colour keeps AA contrast.
  titleDone: { color: color.prompt, textDecorationLine: 'line-through' },
  meta: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  metaText: { color: color.prompt },
  dot: { width: 8, height: 8, borderRadius: 4, marginLeft: space.sm },
});

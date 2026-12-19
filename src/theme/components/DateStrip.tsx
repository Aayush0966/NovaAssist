import { StyleSheet, Text, View } from 'react-native';
import { color, radius, size, type } from '../tokens';
import { Tap } from './primitives';

export type StripDay = { day: number; letter: string; name: string; marked?: boolean };

/** Mon–Sun strip. The selected day is a forest pill; an ember dot marks days with open tasks. */
export function DateStrip({ days, selected, onSelect }: { days: StripDay[]; selected: number; onSelect?: (day: number) => void }) {
  return (
    <View style={styles.row}>
      {days.map((d) => {
        const on = d.day === selected;
        const fg = on ? color.ivory : color.ink;
        return (
          <Tap
            key={d.day}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`${d.name} ${d.day}${d.marked ? ', has tasks' : ''}`}
            onPress={onSelect && (() => onSelect(d.day))}
            style={[styles.day, on && styles.on]}
          >
            <Text style={[type.label, { color: fg, opacity: on ? 1 : 0.75 }]}>{d.letter}</Text>
            <Text style={[type.dayNumber, { color: fg }]}>{d.day}</Text>
            <View style={[styles.dot, d.marked && styles.dotOn]} />
          </Tap>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { width: size.day.width, height: size.day.height, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', gap: 2 },
  on: { backgroundColor: color.forest },
  dot: { width: size.day.dot, height: size.day.dot, borderRadius: size.day.dot / 2 },
  dotOn: { backgroundColor: color.ember },
});

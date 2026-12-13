import { useEffect, useState } from 'react';
import { AppState, ScrollView, StyleSheet, Text, View, useColorScheme, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const light = { background: '#F7FAF6', ink: '#123729', green: '#146B46', face: '#DEF1E4' };
const dark = { background: '#0D1C16', ink: '#EFFAF2', green: '#81E3AE', face: '#193D2D' };

function useLocalTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    function refresh() {
      clearTimeout(timer);
      const date = new Date();
      setNow(date);
      timer = setTimeout(refresh, 60000 - date.getSeconds() * 1000 - date.getMilliseconds());
    }

    refresh();
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') refresh();
      else clearTimeout(timer);
    });
    return () => {
      subscription.remove();
      clearTimeout(timer);
    };
  }, []);

  return now;
}

function Clock({ now, colors }: { now: Date; colors: typeof light }) {
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12 + minutes / 60;

  return (
    <View aria-hidden style={[styles.clock, { backgroundColor: colors.face }]}>
      {Array.from({ length: 12 }, (_, index) => (
        <View key={index} style={[styles.axis, { transform: [{ rotate: `${index * 30}deg` }] }]}>
          <View style={[styles.tick, { backgroundColor: colors.green, height: index % 3 ? 4 : 12 }]} />
        </View>
      ))}
      <View style={[styles.axis, { transform: [{ rotate: `${hours * 30}deg` }] }]}>
        <View style={[styles.hour, { backgroundColor: colors.ink }]} />
      </View>
      <View style={[styles.axis, { transform: [{ rotate: `${minutes * 6}deg` }] }]}>
        <View style={[styles.minute, { backgroundColor: colors.green }]} />
      </View>
      <View style={[styles.pin, { backgroundColor: colors.ink }]} />
    </View>
  );
}

export default function Home() {
  const colors = useColorScheme() === 'dark' ? dark : light;
  const now = useLocalTime();
  const { fontScale } = useWindowDimensions();
  const today = (now.getDay() + 6) % 7;
  const week = Array.from({ length: 7 }, (_, index) =>
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - today + index, 12)
  );

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={[styles.brand, { color: colors.green }]}>
          NovaAssist
        </Text>
        <View style={styles.center}>
          <Clock now={now} colors={colors} />
          <Text style={[styles.time, { color: colors.ink }]}>
            {now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
          </Text>
          <Text style={[styles.date, { color: colors.green }]}>
            {now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </Text>
        </View>
        <View style={[styles.week, { borderColor: colors.face }]}>
          {week.map((day, index) => (
            <View
              key={index}
              accessible
              accessibilityLabel={day.toLocaleDateString(undefined, { dateStyle: 'full' })}
              accessibilityState={{ selected: index === today }}
              style={[styles.day, { minWidth: 30 * fontScale }]}
            >
              <Text style={[styles.initial, { color: colors.green }]}>
                {day.toLocaleDateString(undefined, { weekday: 'narrow' })}
              </Text>
              <Text style={[
                styles.number,
                { color: colors.ink, width: 38 * fontScale },
                index === today && { backgroundColor: colors.green, color: colors.background },
              ]}>
                {day.getDate()}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 16, paddingVertical: 24, alignItems: 'center' },
  brand: { fontSize: 21, fontWeight: '700', letterSpacing: -0.6 },
  center: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
  clock: { width: 216, height: 216, borderRadius: 108, alignItems: 'center', justifyContent: 'center' },
  axis: { ...StyleSheet.absoluteFill, alignItems: 'center' },
  tick: { marginTop: 12, width: 4, borderRadius: 2 },
  hour: { position: 'absolute', bottom: '50%', width: 8, height: 52, borderRadius: 4 },
  minute: { position: 'absolute', bottom: '50%', width: 5, height: 76, borderRadius: 3 },
  pin: { width: 14, height: 14, borderRadius: 7 },
  time: { marginTop: 24, fontSize: 44, fontWeight: '600', textAlign: 'center', fontVariant: ['tabular-nums'] },
  date: { marginTop: 4, fontSize: 18, textAlign: 'center' },
  week: {
    width: '100%',
    maxWidth: 440,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    rowGap: 12,
    borderTopWidth: 1,
    paddingTop: 20,
  },
  day: { flexBasis: '14.28%', alignItems: 'center', gap: 8 },
  initial: { fontSize: 14, fontWeight: '500' },
  number: {
    maxWidth: '100%',
    paddingVertical: 8,
    borderRadius: 12,
    overflow: 'hidden',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing, usePalette, type Palette } from '@/theme/colors';

// Example commands come from the project proposal; each module gets one.
const MODULES = [
  { name: 'Tasks and reminders', command: 'Remind me to submit my assignment at 5 PM' },
  { name: 'Notes', command: 'Add a note: bring the lab report' },
  { name: 'Alarms', command: 'Wake me up at 7 AM' },
  { name: 'Timers', command: 'Start a timer for 20 minutes' },
  { name: 'Screen time', command: 'How long was I on my phone today?' },
] as const;

const dateFormat = new Intl.DateTimeFormat(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

export default function Home() {
  const palette = usePalette();
  const styles = makeStyles(palette);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.wordmark}>NovaAssist</Text>
        <Text style={styles.date} accessibilityRole="header">
          {dateFormat.format(new Date())}
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Today
          </Text>
          <Text style={styles.empty}>Nothing planned yet.</Text>
          <Text style={styles.muted}>Tasks, reminders and alarms due today will appear here.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle} accessibilityRole="header">
            Coming soon
          </Text>
          <Text style={styles.muted}>Each part of the app will also answer to a typed or spoken command.</Text>
          <View style={styles.list}>
            {MODULES.map((module) => (
              <View key={module.name} style={styles.row} accessible>
                <Text style={styles.rowName}>{module.name}</Text>
                <Text style={styles.command}>“{module.command}”</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(p: Palette) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: p.background },
    content: {
      width: '100%',
      maxWidth: 560,
      alignSelf: 'center',
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.xl,
    },
    wordmark: { color: p.muted, fontSize: 15, fontWeight: '600' },
    date: { color: p.text, fontSize: 32, lineHeight: 38, fontWeight: '700', marginTop: spacing.xs },
    section: { marginTop: spacing.xl },
    sectionTitle: { color: p.text, fontSize: 17, fontWeight: '600', marginBottom: spacing.sm },
    empty: { color: p.text, fontSize: 16, lineHeight: 22 },
    muted: { color: p.muted, fontSize: 15, lineHeight: 21 },
    list: { marginTop: spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: p.border },
    row: {
      paddingVertical: spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: p.border,
    },
    rowName: { color: p.text, fontSize: 16, fontWeight: '600' },
    command: { color: p.accent, fontSize: 15, lineHeight: 21, marginTop: spacing.xs },
  });
}

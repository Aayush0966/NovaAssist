import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { TODAY, TODAY_LABEL, WEEK, mockTasks, type TaskItem } from '@/mocks/tasks';
import { DateStrip, Divider, Icon, ProgressBar, RoundButton, SectionTitle, TabScreen, TaskRow } from '@/theme/components';
import { color, space, type } from '@/theme/tokens';

// Static render of Figma 07. Interactions arrive with the Add task sheet (08) and the repository.
export default function Tasks() {
  const open = mockTasks.filter((t) => !t.completed);
  const done = mockTasks.filter((t) => t.completed);
  const row = (t: TaskItem) => <TaskRow key={t.id} title={t.title} time={t.time} list={t.list} completed={t.completed} />;

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />
      <TabScreen tab="tasks" title="Tasks" subtitle={TODAY_LABEL} fab={{ label: 'Add task' }}>
        <View style={styles.strip}>
          <DateStrip days={WEEK} selected={TODAY} />
        </View>
        <Divider />
        <View style={styles.heading}>
          <SectionTitle right={<Text style={[type.count, { color: color.prompt }]}>{`${done.length} of ${mockTasks.length} done`}</Text>}>
            Today
          </SectionTitle>
        </View>
        <ProgressBar value={done.length / mockTasks.length} />
        {open.map(row)}
        <View style={styles.footerRow}>
          <View style={styles.disclosure}>
            <Icon name="down" size={20} tint={color.prompt} />
            <Text style={[type.disclosure, { color: color.prompt }]}>{`Completed (${done.length})`}</Text>
          </View>
          <View style={styles.shortcuts}>
            <RoundButton icon="alarm" label="Reminders" disabled />
            <RoundButton icon="planner" label="Calendar" disabled />
          </View>
        </View>
      </TabScreen>
    </>
  );
}

const styles = StyleSheet.create({
  strip: { marginVertical: space.lg },
  heading: { marginTop: 20 },
  footerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  disclosure: { flexDirection: 'row', alignItems: 'center', gap: space.lg, minHeight: 56, paddingLeft: space.sm },
  shortcuts: { flexDirection: 'row', gap: space.sm },
});

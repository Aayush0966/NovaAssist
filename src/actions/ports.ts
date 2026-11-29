import type { Alarm, Countdown, Note, Task, UsageRange, UsageSummary } from '@/model/types';

export interface TaskRepository {
  get(id: number): Promise<Task | null>;
  save(task: Omit<Task, 'id'> & { id?: number }): Promise<Task>;
  remove(id: number): Promise<void>;
  openTasks(): Promise<Task[]>;
}

export interface NoteRepository {
  get(id: number): Promise<Note | null>;
  save(note: Omit<Note, 'id'> & { id?: number }): Promise<Note>;
  remove(id: number): Promise<void>;
  search(query: string): Promise<Note[]>;
}

export interface AlarmRepository {
  all(): Promise<Alarm[]>;
  get(id: number): Promise<Alarm | null>;
  save(alarm: Omit<Alarm, 'id'> & { id?: number }): Promise<Alarm>;
  remove(id: number): Promise<void>;
}

/** Backed by expo-notifications; exact timing on Android needs SCHEDULE_EXACT_ALARM. */
export interface Scheduler {
  scheduleTaskReminder(task: Task): Promise<void>;
  cancelTaskReminder(taskId: number): Promise<void>;
  scheduleAlarm(alarm: Alarm, at: Date): Promise<void>;
  cancelAlarm(alarmId: number): Promise<void>;
  scheduleCountdown(countdown: Countdown): Promise<void>;
  cancelCountdown(countdownId: number): Promise<void>;
}

/** Android only: a local Expo module over UsageStatsManager. */
export interface UsageStatsSource {
  hasAccess(): Promise<boolean>;
  summary(range: UsageRange): Promise<UsageSummary>;
}

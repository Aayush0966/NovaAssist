export type Recurrence = 'daily' | 'weekdays' | 'weekly' | 'monthly';

/** A task with a due time doubles as a reminder: a notification fires at `dueAt`. */
export interface Task {
  id: number;
  title: string;
  dueAt: Date | null;
  recurrence: Recurrence | null;
  completed: boolean;
  createdAt: Date;
}

export interface Note {
  id: number;
  body: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

/** 0 is Sunday, matching Date.getDay(). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface Alarm {
  id: number;
  hour: number;
  minute: number;
  label: string;
  enabled: boolean;
  /** Empty means the alarm rings once and then disables itself. */
  repeatDays: Weekday[];
}

export interface Countdown {
  id: number;
  label: string | null;
  durationMs: number;
  endsAt: Date;
}

export interface Stopwatch {
  runningSince: Date | null;
  accumulatedMs: number;
}

export type UsageRange = 'today' | 'yesterday' | 'last_7_days';

export interface AppUsage {
  packageName: string;
  label: string;
  foregroundMs: number;
}

export interface UsageSummary {
  range: UsageRange;
  screenTimeMs: number;
  unlocks: number | null;
  topApps: AppUsage[];
  daily: { date: string; screenTimeMs: number }[];
}

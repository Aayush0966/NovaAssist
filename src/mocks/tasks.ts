import type { ListName } from '@/theme/tokens';

// shortcut: static mock content from Figma 07; replace with TaskRepository via ActionController
// when the SQLite layer lands (fields mirror src/model Task where they overlap).
export interface TaskItem {
  id: number;
  title: string;
  completed: boolean;
  time: string;
  list: ListName;
}

export const TODAY = 14;
export const TODAY_LABEL = 'Monday, 14 December';
export const WEEK = [
  { day: 14, letter: 'M', name: 'Monday', marked: true },
  { day: 15, letter: 'T', name: 'Tuesday', marked: true },
  { day: 16, letter: 'W', name: 'Wednesday' },
  { day: 17, letter: 'T', name: 'Thursday' },
  { day: 18, letter: 'F', name: 'Friday', marked: true },
  { day: 19, letter: 'S', name: 'Saturday' },
  { day: 20, letter: 'S', name: 'Sunday' },
];

export const mockTasks: TaskItem[] = [
  { id: 1, title: 'Project review', time: '10:30 AM', list: 'FYP', completed: false },
  { id: 2, title: 'Send screen mockups', time: '4:30 PM', list: 'Design', completed: false },
  { id: 3, title: 'Pick up groceries', time: '6:00 PM', list: 'Personal', completed: false },
  { id: 4, title: 'Submit FYP logbook', time: '9:00 AM', list: 'FYP', completed: true },
  { id: 5, title: 'Pay internet bill', time: '8:00 AM', list: 'Personal', completed: true },
];

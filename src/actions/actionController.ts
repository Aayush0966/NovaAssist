import type { Recurrence, Task } from '@/model/types';
import type { AlarmRepository, NoteRepository, Scheduler, TaskRepository, UsageStatsSource } from './ports';

export interface ActionDeps {
  tasks: TaskRepository;
  notes: NoteRepository;
  alarms: AlarmRepository;
  usage: UsageStatsSource;
  scheduler: Scheduler;
  now?: () => Date;
}

/**
 * The single execution layer. Screens call these methods on a tap, and the assistant calls
 * the same methods after the NLU model has turned an utterance into an intent and slots.
 */
export class ActionController {
  private readonly now: () => Date;

  constructor(private readonly deps: ActionDeps) {
    this.now = deps.now ?? (() => new Date());
  }

  async createTask(title: string, dueAt: Date | null = null, recurrence: Recurrence | null = null): Promise<Task> {
    const clean = title.trim();
    if (!clean) throw new Error('task title is empty');
    const task = await this.deps.tasks.save({
      title: clean,
      dueAt,
      recurrence,
      completed: false,
      createdAt: this.now(),
    });
    if (task.dueAt) await this.deps.scheduler.scheduleTaskReminder(task);
    return task;
  }

  async deleteTask(id: number): Promise<void> {
    await this.deps.scheduler.cancelTaskReminder(id);
    await this.deps.tasks.remove(id);
  }

  // Notes, alarms, timers and usage follow the same pattern; one method per intent in
  // ml/schema/nlu_schema.json.
}

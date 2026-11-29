package com.novaassist.core.domain

import com.novaassist.core.model.Alarm
import com.novaassist.core.model.Countdown
import com.novaassist.core.model.Note
import com.novaassist.core.model.Recurrence
import com.novaassist.core.model.Task
import com.novaassist.core.model.UsageRange
import com.novaassist.core.model.UsageSummary
import java.time.Clock
import java.time.DayOfWeek
import java.time.Duration
import java.time.Instant

/**
 * The single execution layer. Screens call these functions on a tap, and the assistant calls
 * the same functions after the NLU model has turned an utterance into an intent and slots.
 * Nothing else in the app writes to the repositories or the scheduler.
 */
class ActionController(
    private val tasks: TaskRepository,
    private val notes: NoteRepository,
    private val alarms: AlarmRepository,
    private val usage: UsageStatsSource,
    private val scheduler: Scheduler,
    val timers: Timers,
    private val clock: Clock,
) {
    // Tasks and reminders

    suspend fun createTask(title: String, dueAt: Instant? = null, recurrence: Recurrence? = null): Task {
        val cleanTitle = title.trim()
        require(cleanTitle.isNotEmpty()) { "task title is empty" }
        val draft = Task(title = cleanTitle, dueAt = dueAt, recurrence = recurrence, createdAt = clock.instant())
        val saved = draft.copy(id = tasks.upsert(draft))
        if (saved.hasReminder) scheduler.scheduleTaskReminder(saved)
        return saved
    }

    suspend fun updateTask(task: Task): Task {
        tasks.upsert(task)
        scheduler.cancelTaskReminder(task.id)
        if (task.hasReminder) scheduler.scheduleTaskReminder(task)
        return task
    }

    /** A recurring task moves to its next occurrence instead of being marked done. */
    suspend fun completeTask(id: Long): Task? {
        val task = tasks.get(id) ?: return null
        val due = task.dueAt
        val updated = if (task.recurrence != null && due != null) {
            task.copy(dueAt = task.recurrence.next(due.atZone(clock.zone)).toInstant())
        } else {
            task.copy(completed = true)
        }
        return updateTask(updated)
    }

    suspend fun reopenTask(id: Long): Task? {
        val task = tasks.get(id) ?: return null
        return updateTask(task.copy(completed = false))
    }

    suspend fun deleteTask(id: Long) {
        scheduler.cancelTaskReminder(id)
        tasks.delete(id)
    }

    suspend fun openTasks(): List<Task> = tasks.openTasks()

    /** Best open task for a spoken title: exact match first, then prefix, then substring. */
    suspend fun findOpenTask(spokenTitle: String): Task? {
        val query = spokenTitle.trim().lowercase()
        if (query.isEmpty()) return null
        val open = tasks.openTasks()
        return open.firstOrNull { it.title.lowercase() == query }
            ?: open.firstOrNull { it.title.lowercase().startsWith(query) }
            ?: open.firstOrNull { it.title.lowercase().contains(query) }
            ?: open.firstOrNull { query.contains(it.title.lowercase()) }
    }

    suspend fun onReminderFired(taskId: Long) {
        val task = tasks.get(taskId) ?: return
        val due = task.dueAt ?: return
        val recurrence = task.recurrence ?: return
        updateTask(task.copy(dueAt = recurrence.next(due.atZone(clock.zone)).toInstant()))
    }

    // Notes

    suspend fun addNote(raw: String): Note {
        val (body, tags) = Note.parseTags(raw)
        require(body.isNotEmpty() || tags.isNotEmpty()) { "note is empty" }
        val draft = Note(body = body, tags = tags, createdAt = clock.instant())
        return draft.copy(id = notes.upsert(draft))
    }

    suspend fun editNote(id: Long, raw: String): Note? {
        val existing = notes.get(id) ?: return null
        val (body, tags) = Note.parseTags(raw)
        val updated = existing.copy(body = body, tags = tags, updatedAt = clock.instant())
        notes.upsert(updated)
        return updated
    }

    suspend fun deleteNote(id: Long) = notes.delete(id)

    suspend fun searchNotes(query: String): List<Note> = notes.search(query.trim())

    // Alarms

    suspend fun setAlarm(hour: Int, minute: Int, label: String = "", repeatDays: Set<DayOfWeek> = emptySet()): Alarm {
        val draft = Alarm(hour = hour, minute = minute, label = label.trim(), repeatDays = repeatDays)
        val saved = draft.copy(id = alarms.upsert(draft))
        schedule(saved)
        return saved
    }

    suspend fun setAlarmEnabled(id: Long, enabled: Boolean): Alarm? {
        val alarm = alarms.get(id) ?: return null
        val updated = alarm.copy(enabled = enabled)
        alarms.upsert(updated)
        if (enabled) schedule(updated) else scheduler.cancelAlarm(id)
        return updated
    }

    suspend fun deleteAlarm(id: Long) {
        scheduler.cancelAlarm(id)
        alarms.delete(id)
    }

    /** Turns off every enabled alarm at the given time and returns the ones it changed. */
    suspend fun cancelAlarmsAt(hour: Int, minute: Int): List<Alarm> =
        alarms.all()
            .filter { it.enabled && it.hour == hour && it.minute == minute }
            .mapNotNull { setAlarmEnabled(it.id, enabled = false) }

    suspend fun nextAlarm(): Pair<Alarm, Instant>? {
        val now = clock.instant().atZone(clock.zone)
        return alarms.all()
            .filter { it.enabled }
            .map { it to it.nextTrigger(now).toInstant() }
            .minByOrNull { it.second }
    }

    suspend fun onAlarmFired(alarmId: Long) {
        val alarm = alarms.get(alarmId) ?: return
        if (alarm.isRepeating) schedule(alarm) else alarms.upsert(alarm.copy(enabled = false))
    }

    private fun schedule(alarm: Alarm) {
        if (!alarm.enabled) return
        val at = alarm.nextTrigger(clock.instant().atZone(clock.zone)).toInstant()
        scheduler.scheduleAlarm(alarm, at)
    }

    // Timers

    fun startCountdown(duration: Duration, label: String? = null): Countdown = timers.startCountdown(duration, label)

    fun cancelCountdown(id: Long): Countdown? = timers.cancelCountdown(id)

    /** Voice "cancel the timer" targets the countdown that ends soonest. */
    fun cancelNextCountdown(): Countdown? =
        timers.state.value.countdowns.minByOrNull { it.endsAt }?.let { timers.cancelCountdown(it.id) }

    fun startStopwatch() = timers.startStopwatch()

    fun pauseStopwatch(): Duration = timers.pauseStopwatch()

    fun resetStopwatch() = timers.resetStopwatch()

    // Usage

    fun hasUsageAccess(): Boolean = usage.hasAccess()

    /** Null when the user has not granted usage access yet. */
    suspend fun usageSummary(range: UsageRange): UsageSummary? =
        if (usage.hasAccess()) usage.summary(range) else null

    // System events

    /** AlarmManager forgets everything on reboot, so the boot receiver calls this. */
    suspend fun rescheduleAll() {
        tasks.openTasks().filter { it.hasReminder }.forEach(scheduler::scheduleTaskReminder)
        alarms.all().filter { it.enabled }.forEach(::schedule)
    }
}

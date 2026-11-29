package com.novaassist.core.domain

import com.novaassist.core.model.Alarm
import com.novaassist.core.model.Countdown
import com.novaassist.core.model.Task
import java.time.Instant

/**
 * Wakes the app at a point in time. The Android implementation uses AlarmManager and
 * degrades to inexact delivery when exact-alarm access has not been granted.
 */
interface Scheduler {
    fun canScheduleExact(): Boolean
    fun scheduleTaskReminder(task: Task)
    fun cancelTaskReminder(taskId: Long)
    fun scheduleAlarm(alarm: Alarm, at: Instant)
    fun cancelAlarm(alarmId: Long)
    fun scheduleCountdown(countdown: Countdown)
    fun cancelCountdown(countdownId: Long)
}

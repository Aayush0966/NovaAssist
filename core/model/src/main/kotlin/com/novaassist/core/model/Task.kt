package com.novaassist.core.model

import java.time.Instant

data class Task(
    val id: Long = 0,
    val title: String,
    val dueAt: Instant? = null,
    val recurrence: Recurrence? = null,
    val completed: Boolean = false,
    val createdAt: Instant,
) {
    /** A task with a due time doubles as a reminder: a notification fires at [dueAt]. */
    val hasReminder: Boolean get() = dueAt != null && !completed
}

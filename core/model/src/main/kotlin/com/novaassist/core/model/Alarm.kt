package com.novaassist.core.model

import java.time.DayOfWeek
import java.time.LocalTime
import java.time.ZonedDateTime

data class Alarm(
    val id: Long = 0,
    val hour: Int,
    val minute: Int,
    val label: String = "",
    val enabled: Boolean = true,
    /** Empty means the alarm rings once and then disables itself. */
    val repeatDays: Set<DayOfWeek> = emptySet(),
) {
    init {
        require(hour in 0..23) { "hour out of range: $hour" }
        require(minute in 0..59) { "minute out of range: $minute" }
    }

    val time: LocalTime get() = LocalTime.of(hour, minute)

    val isRepeating: Boolean get() = repeatDays.isNotEmpty()

    /** First moment strictly after [now] at which this alarm should ring. */
    fun nextTrigger(now: ZonedDateTime): ZonedDateTime {
        var candidate = now.with(time).withSecond(0).withNano(0)
        if (!candidate.isAfter(now)) candidate = candidate.plusDays(1)
        if (repeatDays.isEmpty()) return candidate
        while (candidate.dayOfWeek !in repeatDays) candidate = candidate.plusDays(1)
        return candidate
    }
}

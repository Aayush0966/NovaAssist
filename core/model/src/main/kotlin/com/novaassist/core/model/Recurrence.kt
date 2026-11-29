package com.novaassist.core.model

import java.time.DayOfWeek
import java.time.ZonedDateTime

enum class Recurrence(val id: String) {
    Daily("daily"),
    Weekdays("weekdays"),
    Weekly("weekly"),
    Monthly("monthly");

    fun next(after: ZonedDateTime): ZonedDateTime = when (this) {
        Daily -> after.plusDays(1)
        Weekly -> after.plusWeeks(1)
        Monthly -> after.plusMonths(1)
        Weekdays -> {
            var candidate = after.plusDays(1)
            while (candidate.dayOfWeek == DayOfWeek.SATURDAY || candidate.dayOfWeek == DayOfWeek.SUNDAY) {
                candidate = candidate.plusDays(1)
            }
            candidate
        }
    }

    companion object {
        fun fromId(id: String?): Recurrence? = entries.firstOrNull { it.id == id }
    }
}

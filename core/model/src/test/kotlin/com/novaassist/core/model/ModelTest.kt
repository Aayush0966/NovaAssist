package com.novaassist.core.model

import com.google.common.truth.Truth.assertThat
import org.junit.Test
import java.time.DayOfWeek
import java.time.ZoneId
import java.time.ZonedDateTime

class ModelTest {
    private val zone = ZoneId.of("Asia/Kathmandu")

    @Test
    fun `one-shot alarm rolls to tomorrow once today's time has passed`() {
        val now = ZonedDateTime.of(2026, 11, 30, 8, 0, 0, 0, zone)
        val alarm = Alarm(hour = 7, minute = 0)
        assertThat(alarm.nextTrigger(now)).isEqualTo(ZonedDateTime.of(2026, 12, 1, 7, 0, 0, 0, zone))
    }

    @Test
    fun `repeating alarm skips to the next selected weekday`() {
        // 2026-11-30 is a Monday.
        val now = ZonedDateTime.of(2026, 11, 30, 8, 0, 0, 0, zone)
        val alarm = Alarm(hour = 7, minute = 30, repeatDays = setOf(DayOfWeek.FRIDAY))
        assertThat(alarm.nextTrigger(now).dayOfWeek).isEqualTo(DayOfWeek.FRIDAY)
        assertThat(alarm.nextTrigger(now).dayOfMonth).isEqualTo(4)
    }

    @Test
    fun `weekday recurrence skips the weekend`() {
        val friday = ZonedDateTime.of(2026, 12, 4, 9, 0, 0, 0, zone)
        assertThat(Recurrence.Weekdays.next(friday).dayOfWeek).isEqualTo(DayOfWeek.MONDAY)
    }

    @Test
    fun `hashtags become lowercase tags and leave the body clean`() {
        val (body, tags) = Note.parseTags("buy oat milk #Groceries #weekend")
        assertThat(body).isEqualTo("buy oat milk")
        assertThat(tags).containsExactly("groceries", "weekend").inOrder()
    }
}

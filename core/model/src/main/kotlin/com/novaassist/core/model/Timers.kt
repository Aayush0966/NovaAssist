package com.novaassist.core.model

import java.time.Duration
import java.time.Instant

data class Countdown(
    val id: Long,
    val label: String?,
    val duration: Duration,
    val endsAt: Instant,
) {
    fun remaining(now: Instant): Duration =
        Duration.between(now, endsAt).let { if (it.isNegative) Duration.ZERO else it }
}

data class Stopwatch(
    val runningSince: Instant? = null,
    val accumulated: Duration = Duration.ZERO,
) {
    val isRunning: Boolean get() = runningSince != null

    fun elapsed(now: Instant): Duration =
        runningSince?.let { accumulated + Duration.between(it, now) } ?: accumulated
}

data class TimersState(
    val countdowns: List<Countdown> = emptyList(),
    val stopwatch: Stopwatch = Stopwatch(),
)

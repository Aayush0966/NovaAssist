package com.novaassist.core.domain

import com.novaassist.core.model.Countdown
import com.novaassist.core.model.Stopwatch
import com.novaassist.core.model.TimersState
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import java.time.Clock
import java.time.Duration
import java.time.Duration.ZERO

/**
 * Countdowns and the stopwatch live in memory. The end of each countdown is also handed to
 * the [Scheduler], so the "time's up" notification still fires if the process is killed.
 */
class Timers(
    private val clock: Clock,
    private val scheduler: Scheduler,
) {
    private val _state = MutableStateFlow(TimersState())
    val state: StateFlow<TimersState> = _state.asStateFlow()

    private var nextId = 1L

    fun startCountdown(duration: Duration, label: String? = null): Countdown {
        require(duration > ZERO) { "countdown must be longer than zero" }
        val countdown = Countdown(
            id = nextId++,
            label = label?.takeIf { it.isNotBlank() },
            duration = duration,
            endsAt = clock.instant().plus(duration),
        )
        _state.update { it.copy(countdowns = it.countdowns + countdown) }
        scheduler.scheduleCountdown(countdown)
        return countdown
    }

    fun cancelCountdown(id: Long): Countdown? {
        val target = _state.value.countdowns.firstOrNull { it.id == id } ?: return null
        _state.update { s -> s.copy(countdowns = s.countdowns.filterNot { it.id == id }) }
        scheduler.cancelCountdown(id)
        return target
    }

    /** Called when the scheduled end fires, so the finished countdown leaves the list. */
    fun onCountdownFinished(id: Long) {
        _state.update { s -> s.copy(countdowns = s.countdowns.filterNot { it.id == id }) }
    }

    fun startStopwatch() {
        _state.update { s ->
            if (s.stopwatch.isRunning) s
            else s.copy(stopwatch = s.stopwatch.copy(runningSince = clock.instant()))
        }
    }

    fun pauseStopwatch(): Duration {
        val now = clock.instant()
        _state.update { s ->
            s.copy(stopwatch = Stopwatch(runningSince = null, accumulated = s.stopwatch.elapsed(now)))
        }
        return _state.value.stopwatch.accumulated
    }

    fun resetStopwatch() {
        _state.update { it.copy(stopwatch = Stopwatch()) }
    }
}

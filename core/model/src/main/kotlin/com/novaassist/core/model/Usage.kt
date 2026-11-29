package com.novaassist.core.model

import java.time.Duration
import java.time.LocalDate

enum class UsageRange(val id: String) {
    Today("today"),
    Yesterday("yesterday"),
    Last7Days("last_7_days"),
}

data class AppUsage(
    val packageName: String,
    val label: String,
    val foregroundTime: Duration,
)

data class DailyUsage(
    val date: LocalDate,
    val screenTime: Duration,
)

data class UsageSummary(
    val range: UsageRange,
    val screenTime: Duration,
    /** Null on Android 8.1 and lower, where unlock events are not reported. */
    val unlocks: Int?,
    val topApps: List<AppUsage>,
    val daily: List<DailyUsage>,
)

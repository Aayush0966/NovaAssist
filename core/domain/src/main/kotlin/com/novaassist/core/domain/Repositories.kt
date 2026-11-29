package com.novaassist.core.domain

import com.novaassist.core.model.Alarm
import com.novaassist.core.model.Note
import com.novaassist.core.model.Task
import com.novaassist.core.model.UsageRange
import com.novaassist.core.model.UsageSummary
import kotlinx.coroutines.flow.Flow

interface TaskRepository {
    fun observeAll(): Flow<List<Task>>
    suspend fun get(id: Long): Task?
    suspend fun upsert(task: Task): Long
    suspend fun delete(id: Long)
    suspend fun openTasks(): List<Task>
}

interface NoteRepository {
    fun observeAll(): Flow<List<Note>>
    fun observeSearch(query: String): Flow<List<Note>>
    suspend fun search(query: String): List<Note>
    suspend fun get(id: Long): Note?
    suspend fun upsert(note: Note): Long
    suspend fun delete(id: Long)
}

interface AlarmRepository {
    fun observeAll(): Flow<List<Alarm>>
    suspend fun all(): List<Alarm>
    suspend fun get(id: Long): Alarm?
    suspend fun upsert(alarm: Alarm): Long
    suspend fun delete(id: Long)
}

interface UsageStatsSource {
    fun hasAccess(): Boolean
    suspend fun summary(range: UsageRange): UsageSummary
}

package com.novaassist.core.domain

import java.time.Clock

/**
 * What feature modules may reach. The Application implements [AppGraphOwner], and each
 * ViewModel factory reads the graph from it, so features never see the data or system layers.
 */
interface AppGraph {
    val clock: Clock
    val actions: ActionController
    val tasks: TaskRepository
    val notes: NoteRepository
    val alarms: AlarmRepository
}

interface AppGraphOwner {
    val graph: AppGraph
}

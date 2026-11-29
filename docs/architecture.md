# Architecture

## Module graph

```
app
 ├── feature:home, tasks, notes, clock, usage ──> core:domain, core:designsystem
 ├── feature:assistant ─────────────────────────> core:nlu, core:domain, core:designsystem
 ├── core:ml ───> core:nlu ───> core:domain ───> core:model
 ├── core:data ─────────────────> core:domain
 └── core:system ───────────────> core:domain
```

`core:model`, `core:domain` and `core:nlu` are plain Kotlin (JVM) modules. They hold the
logic worth unit testing and run their tests without an emulator. Everything that touches
the Android framework sits in `core:data`, `core:system`, `core:ml` or a feature module.

## One action layer

`ActionController` is the only writer. A tap on "Add task" and the sentence "remind me to
call John at 6" end in the same `createTask` call:

```
UI:        TasksViewModel.onAdd(title, due)       ─┐
                                                    ├─> ActionController.createTask(...)
Assistant: NLU -> set_reminder{task, time} -> map  ─┘
```

This is what makes the touch and voice parity in the evaluation checkable: each intent in
`ml/schema/nlu_schema.json` maps to one `ActionController` function.

## Dependency wiring

There is no DI framework. The `Application` builds one `AppGraph` (see `core/domain`) and
ViewModel factories read it from `AppGraphOwner`. With around a dozen long-lived objects, a
hand-written graph is shorter than the framework setup and keeps the report readable.

## Assistant flow

1. Speech: `SpeechRecognizer`, using the on-device recognizer on Android 12+ where the
   system offers one. Typed input is always available.
2. `NluEngine.parse(text)` returns intent, confidence and slot spans. The TFLite engine is
   used when `assets/nlu/model.tflite` exists, otherwise the rule-based baseline.
3. Below the confidence threshold the result becomes `out_of_domain` and the assistant
   says what it can do instead.
4. If a required slot is missing (see `required` in the schema), the assistant asks for it
   and keeps the partial command until the answer arrives.
5. Slot text is resolved into values ("tomorrow at 10" to a date and time) and the matching
   `ActionController` function runs.

## Scheduling and permissions

| Need | API | Permission |
|---|---|---|
| Alarms, timed reminders | `AlarmManager` | `SCHEDULE_EXACT_ALARM` on Android 12+, checked before each call; inexact fallback when denied |
| Notifications | `NotificationManager` | `POST_NOTIFICATIONS` on Android 13+ |
| Restore after reboot | `BOOT_COMPLETED` receiver | `RECEIVE_BOOT_COMPLETED` |
| Usage dashboard | `UsageStatsManager` | `PACKAGE_USAGE_STATS`, granted by the user in system settings |
| Voice input | `SpeechRecognizer` | `RECORD_AUDIO` |

Permissions are added to the manifest together with the code that uses them.
`android.permission.INTERNET` is never declared.

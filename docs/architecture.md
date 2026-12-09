# Architecture

## Layers

```
src/app/ (screens) ─────────────┐
                                ├──> src/actions/ActionController ──> ports (interfaces)
src/nlu/ (text -> intent+slots) ┘                                       │
                                                                        ├── SQLite repositories
                                                                        ├── Scheduler (notifications)
                                                                        └── Usage stats (native module)
```

`ActionController` depends only on the interfaces in `src/actions/ports.ts`. Real
implementations wrap expo-sqlite, expo-notifications and a local native module; tests pass
in-memory fakes.

## One action layer

A tap on "Add task" and the sentence "remind me to call John at 6" end in the same
`createTask` call. Each intent in `ml/schema/nlu_schema.json` maps to one `ActionController`
method, which makes touch and voice parity checkable.

## Assistant flow

1. Speech: expo-speech-recognition, asking for on-device recognition where the system
   offers it. Typed input is always available.
2. `NluEngine.parse(text)` returns intent, confidence and slot spans. The TFLite engine
   (react-native-fast-tflite) is used once `assets/nlu/model.tflite` exists, otherwise a
   rule-based baseline.
3. Below the confidence threshold the result becomes `out_of_domain`.
4. If a required slot is missing (see `required` in the schema), the assistant asks for it
   and keeps the partial command until the answer arrives.
5. Slot text is resolved into values ("tomorrow at 10" to a date) and the matching
   `ActionController` method runs.

## Platform notes

Planned libraries, added with the feature that needs them:

| Need | Library | Notes |
|---|---|---|
| Storage | expo-sqlite | One local database file |
| Reminders, alarms, timer ends | expo-notifications | Exact timing on Android 12+ needs `SCHEDULE_EXACT_ALARM` |
| Voice input | expo-speech-recognition | Microphone and speech permissions declared in `app.json` |
| Model inference | react-native-fast-tflite | `.tflite` bundled as an asset through `metro.config.js` |
| Usage dashboard | Local Expo module, to be written | Wraps Android `UsageStatsManager`; needs `PACKAGE_USAGE_STATS`, granted in system settings. Not available on iOS |

## Offline guarantee

React Native release builds still declare `android.permission.INTERNET`, and development
builds need it to reach Metro. To meet the zero-network target, add a config plugin that
removes the permission from release builds only, then check the release APK in CI.

# NovaAssist

An offline personal productivity app for Android. Tasks, reminders, notes, alarms, timers
and phone usage live in one app, and each of them can also be driven by a typed or spoken
command that a custom on-device model parses. Nothing leaves the phone: the app does not
request the internet permission.

> Status: project scaffold. The module layout, build setup, domain model and NLU contract
> are in place. Screens, persistence and the trained model are still to be built.

## How it fits together

```
 Touch UI ──────────────────────┐
                                ├──> ActionController ──> Room, AlarmManager, UsageStatsManager
 Voice / text ──> NLU model ────┘
                 (intent + slots)
```

The model only turns an utterance into an intent and its slots. The action itself runs
through the same `ActionController` function a button tap would call, so the assistant can
never do something the UI cannot. Details in [docs/architecture.md](docs/architecture.md).

## Repository layout

| Path | What lives there |
|---|---|
| `app/` | Application entry point, navigation, dependency wiring |
| `core/model/` | Plain Kotlin data types: tasks, notes, alarms, timers, usage |
| `core/domain/` | Repository contracts, `ActionController`, timers |
| `core/nlu/` | NLU engine contract, tokenizer, slot resolution, clarification dialog |
| `core/ml/` | TensorFlow Lite (LiteRT) runtime for the trained model |
| `core/data/` | Room database |
| `core/system/` | AlarmManager, notifications, UsageStatsManager, SpeechRecognizer |
| `core/designsystem/` | Theme and shared Compose components |
| `feature/*` | One module per screen: home, tasks, notes, clock, usage, assistant |
| `ml/` | Dataset, training and TFLite export ([ml/README.md](ml/README.md)) |
| `build-logic/` | Gradle convention plugins shared by every module |
| `docs/` | Proposal and architecture notes |

## Requirements

- JDK 17 or newer
- Android SDK with platform 36
- Python 3.11 or newer for the `ml/` pipeline

## Build

```bash
./gradlew assembleDebug
```

```bash
./gradlew test
```

## Tech stack

Kotlin, Jetpack Compose, Material 3, Room, AlarmManager, UsageStatsManager, SpeechRecognizer,
LiteRT (TensorFlow Lite). Training uses Python and TensorFlow/Keras.

## Working with AI agents

`AGENTS.md` holds the rules agents follow in this repo, and `.claude/skills/` bundles the
[antislop](https://github.com/miqdadbadjuber/anti-slop) rulebook, used here to keep UI, copy
and comments free of generic generated patterns.

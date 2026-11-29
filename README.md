# NovaAssist

An offline personal productivity app built with Expo. Tasks, reminders, notes, alarms,
timers and phone usage live in one app, and each of them can also be driven by a typed or
spoken command that a custom on-device model parses. Commands are processed on the phone
and nothing is sent to a server.

> Status: project scaffold. Navigation, shared types, the action layer contract and the NLU
> schema are in place. Screens, storage and the trained model are still to be built.

## How it fits together

```
 Touch UI ──────────────────────┐
                                ├──> ActionController ──> SQLite, notifications, usage stats
 Voice / text ──> NLU model ────┘
                 (intent + slots)
```

The model only turns an utterance into an intent and its slots. The action runs through the
same `ActionController` method a button tap calls, so the assistant can never do something
the UI cannot. Details in [docs/architecture.md](docs/architecture.md).

## Repository layout

| Path | What lives there |
|---|---|
| `src/app/` | Screens and navigation (Expo Router) |
| `src/actions/` | `ActionController` and the storage and scheduling interfaces it uses |
| `src/model/` | Shared types: tasks, notes, alarms, timers, usage |
| `src/nlu/` | NLU engine contract, typed from the shared schema |
| `assets/nlu/` | Exported `.tflite` model, vocabulary and labels (not trained yet) |
| `ml/` | Dataset, training and TFLite export ([ml/README.md](ml/README.md)) |
| `docs/` | Proposal and architecture notes |

## Requirements

- Node.js 20 or newer
- Android Studio with an emulator or a USB device, for the development build
- Python 3.11 or newer for the `ml/` pipeline

## Run

```bash
npm install
```

```bash
npx expo run:android
```

Expo Go cannot load this app because it uses native modules outside the Expo Go bundle.

## Tech stack

Expo SDK 58, React Native, TypeScript, Expo Router, expo-sqlite, expo-notifications,
expo-speech-recognition, react-native-fast-tflite. Training uses Python and TensorFlow/Keras.

## Working with AI agents

`AGENTS.md` holds the rules agents follow in this repo, and `.claude/skills/` bundles the
[antislop](https://github.com/miqdadbadjuber/anti-slop) rulebook, used here to keep UI, copy
and comments free of generic generated patterns.

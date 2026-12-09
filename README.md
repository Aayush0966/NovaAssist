# NovaAssist

An offline personal productivity app built with Expo. Tasks, reminders, notes, alarms,
timers and phone usage live in one app, and each of them can also be driven by a typed or
spoken command that a custom on-device model parses. Commands are processed on the phone
and nothing is sent to a server.

> Status: starter. One home screen, shared types, the action layer contract and the NLU
> schema are in place. Storage, the other screens and the trained model come next.

<p>
  <img src="docs/screenshots/home-light.png" alt="Home screen in light mode: today's date, an empty Today section, and the modules coming soon with example commands" width="260">
  <img src="docs/screenshots/home-dark.png" alt="The same home screen in dark mode" width="260">
</p>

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
| `src/theme/` | Colour tokens for light and dark mode, spacing scale |
| `src/actions/` | `ActionController` and the storage and scheduling interfaces it uses |
| `src/model/` | Shared types: tasks, notes, alarms, timers, usage |
| `src/nlu/` | NLU engine contract, typed from the shared schema |
| `assets/nlu/` | Exported `.tflite` model, vocabulary and labels (not trained yet) |
| `ml/` | Dataset, training and TFLite export ([ml/README.md](ml/README.md)) |
| `docs/` | Proposal and architecture notes |

## Requirements

- Node.js 20 or newer
- An Android phone, with either the Expo Go app or USB debugging turned on
- Python 3.11 or newer for the `ml/` pipeline

## Run on your phone

```bash
npm install
```

With Expo Go (phone and laptop on the same Wi-Fi): start the dev server and scan the QR code
with Expo Go.

```bash
npx expo start
```

Over USB (needs Android Studio's SDK and USB debugging): this builds the app, installs it on
the connected phone and opens it.

```bash
npx expo run:android
```

## Tech stack

Expo SDK 58, React Native, TypeScript, Expo Router. Planned: expo-sqlite, expo-notifications,
expo-speech-recognition and react-native-fast-tflite, added as each feature lands. Training
uses Python and TensorFlow/Keras.

## Working with AI agents

`AGENTS.md` holds the rules agents follow in this repo, and `.claude/skills/` bundles the
[antislop](https://github.com/miqdadbadjuber/anti-slop) rulebook, used here to keep UI, copy
and comments free of generic generated patterns.

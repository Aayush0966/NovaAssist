# Project Proposal

**NovaAssist — An Offline Personal Productivity Assistant with On-Device Natural Language Understanding for Android**

## 1. Overview

NovaAssist is a fully offline, on-device Android application that unifies everyday personal productivity tools — tasks, notes, reminders, alarms, timers, and phone usage insights — into a single, cohesive mobile experience. Every feature is fully operable through the standard touch UI. Layered on top of this is a custom-trained Natural Language Understanding (NLU) model that lets the user control any feature by voice or typed command, without any dependency on the internet or third-party AI APIs.

The project is designed to demonstrate strength in both mobile application engineering (multi-module Android architecture, local data persistence, system-level APIs, background services) and applied machine learning (intent classification, slot filling, model quantization, on-device inference) — with the mobile app as the primary deliverable and the AI model as an embedded feature layer rather than the sole focus.

## 2. Problem Statement

Most personal productivity apps (task managers, note apps, alarm apps, usage trackers) exist as separate, disconnected applications, each requiring manual navigation and repeated context-switching. Voice assistants that could unify control across such apps are almost universally cloud-dependent (Google Assistant, Siri, ChatGPT-based apps), which introduces:

- Privacy risk — voice data is sent to external servers for processing.
- Total failure offline — no network means no assistant functionality at all.
- Latency — round-trip cloud requests slow down simple, everyday actions.
- Limited academic depth — wrapping a third-party API does not demonstrate core software engineering or machine learning competency.

There is a clear gap for a single, offline-first personal app that consolidates daily productivity actions and allows natural-language control of all of them, entirely on-device.

## 3. Proposed Solution

NovaAssist consolidates core productivity features into one Android application with a shared data and action layer. A custom fine-tuned Intent Classification and Slot Filling (IC/SF) model, based on a lightweight pretrained language model and adapted to a domain-specific dataset, is compressed via quantization to run on-device and integrated as a parallel input method: any action available through the UI (creating a task, setting an alarm, starting a timer, adding a note, checking usage stats) can also be triggered by a spoken or typed natural-language command.

The architecture is deliberately built so that the UI and the voice layer both call into the same underlying ActionController — meaning the AI model is an alternate entry point into the app's real functionality, not a separate standalone feature.

## 4. Core Objectives

- Build a fully functional, multi-screen Android productivity application covering tasks, notes, reminders, alarms, timers, and phone-usage analytics.
- Design a shared action/data layer so every feature is accessible identically from the UI and from voice/text commands.
- Fine-tune a lightweight NLU model to perform joint intent classification and slot filling across all supported feature domains, including clarification handling for incomplete commands.
- Quantize and deploy the trained model as a TensorFlow Lite (.tflite) file for fully offline, on-device inference.
- Implement graceful out-of-domain (OOD) handling so the assistant recognizes and politely declines commands outside its trained scope.
- Deliver a clean, professional, portfolio-quality UI/UX across all modules.

## 5. Feature Set

Features are organized into three tiers to manage project scope across the semester.

### Tier 1 — Core Modules (primary deliverable, built first)

| Module | Description |
|---|---|
| Home Dashboard | Central screen tying all modules together — upcoming tasks/reminders, quick-access actions, and a usage summary at a glance |
| Tasks & Reminders | Create, edit, complete, and delete one-time or recurring tasks with due dates/times; local notifications for reminders |
| Notes | Quick text capture, tagging, and local search |
| Alarms & Timers | Standard alarm clock and countdown/stopwatch timers |
| Phone Usage Dashboard | Screen time, most-used apps, unlock frequency, and daily/weekly trends via Android's UsageStatsManager |

### Tier 2 — Voice Intelligence Layer (built once Tier 1 actions exist)

| Component | Description |
|---|---|
| On-device Speech Recognition | Android's on-device SpeechRecognizer where supported by the system speech-recognition service, with typed-command input available as a guaranteed offline fallback on all devices |
| Custom NLU Model | Joint intent classification + slot filling across all Tier 1 domains (e.g. Create_Task, Set_Alarm, Start_Timer, Add_Note, Query_Usage_Stats) |
| Slot Completion & Clarification | When a required slot is missing or ambiguous (e.g. a reminder with no time given), the assistant prompts the user for the missing information before executing the action |
| Shared Action Controller | Single execution layer invoked identically by UI taps and parsed voice/text commands |
| Out-of-Domain Handling | Confidence-score thresholding to detect and gracefully reject unsupported commands |

### Tier 3 — Stretch Goals (only if schedule allows)

- Small-talk / chit-chat intents for assistant personality
- Focus mode / app-blocking during set hours
- Habit streaks and daily productivity summaries
- Home-screen widgets for quick actions

### Intent Domain Separation

To keep training data and command routing unambiguous, the three time-related modules are conceptually separated as follows:

```
Tasks
  ├── one-time
  ├── recurring
  └── due-date/time reminder

Alarms
  └── wake-up / fixed-time alarm

Timers
  ├── countdown
  └── stopwatch
```

For example:

- "Remind me to submit my assignment at 5 PM" → Task/Reminder
- "Wake me up at 7 AM" → Alarm
- "Start a timer for 20 minutes" → Timer

### Example: Slot Completion

```
User: "Remind me to call John."

Model output:
  Intent = Set_Reminder
  Task   = call John
  Date   = ?
  Time   = ?

App: "When would you like to be reminded?"
User: "Tomorrow at 10."
App: Reminder set for tomorrow at 10:00 AM.
```

This demonstrates the assistant handling incomplete input rather than requiring perfectly formed commands.

## 6. Technical Architecture

```
                   User
                     │
             ┌───────┴───────┐
             │               │
           Touch        Voice / Text
             │               │
             │        Speech-to-Text
             │               │
             │          NLU Model
             │               │
             │       Intent + Slots
             │               │
             └───────┬───────┘
                     ↓
              Action Controller
                     ↓
       ┌─────────────┼─────────────┐
       ↓             ↓             ↓
    Tasks/Notes    Alarms        Usage
       │             │             │
       └─────────────┼─────────────┘
                     ↓
                 Local Data
                  + Android
                System APIs
```

Key design principle: the NLU model never executes an action directly — it only resolves an utterance into an (intent, slots) pair, which is then dispatched to the exact same Action Controller function the UI calls. This keeps AI as an interchangeable input layer rather than a parallel logic path.

Permissions note: exact-time scheduling (alarms, timed reminders) uses Android's AlarmManager. On Android 12+, exact alarms require either the SCHEDULE_EXACT_ALARM special access (requested via system settings) or, for apps that qualify as alarm-clock-style apps, the USE_EXACT_ALARM permission. The app checks exact-alarm permission state before scheduling and falls back to inexact scheduling if not granted.

## 7. Machine Learning Pipeline

**Data Collection** — Curate a labeled dataset of utterances across all supported intents and slot types (task creation, alarm/timer commands, note capture, usage queries), combined with small-talk/OOD examples. Public task-oriented datasets (ATIS/SNIPS-style) can be adapted and extended with custom domain-specific phrasing. Each training example consists of:

```
Utterance:  "Remind me to submit my assignment tomorrow at 3 PM"
Intent:     Set_Reminder
Slots:      task = submit my assignment
            date = tomorrow
            time = 3 PM
```

The dataset is split into training, validation, and held-out test sets.

**Model Architecture** — Fine-tune a lightweight pretrained transformer (e.g. MobileBERT/DistilBERT) or train a Bidirectional LSTM for joint intent classification and slot filling, using TensorFlow/Keras or PyTorch.

**Training Environment** — Google Colab (GPU-accelerated) for model training and evaluation.

**Edge Quantization** — Convert the trained model to TensorFlow Lite format, targeting a footprint under ~20MB.

**On-Device Deployment** — Bundle the .tflite model into the Android app; run inference locally with no network calls.

```
Domain-specific dataset
          ↓
Intent + slot annotation
          ↓
Train / fine-tune
          ↓
Validation
          ↓
Held-out test set
          ↓
Evaluation
          ↓
Quantization
          ↓
TFLite model
          ↓
Android on-device inference
```

## 8. Technology Stack

| Layer | Technology |
|---|---|
| Application | Android SDK, Kotlin |
| Local Data | Room (SQLite) |
| System APIs | AlarmManager, UsageStatsManager, SpeechRecognizer, NotificationManager |
| ML Training | Python, TensorFlow/Keras (or PyTorch), Scikit-learn, Google Colab |
| ML Inference | TensorFlow Lite (TFLite) |

## 9. Deliverables

- Fully functional Android application (APK) covering all Tier 1 and Tier 2 features
- Trained and quantized custom NLU model integrated on-device
- Technical report documenting architecture, model training methodology, and evaluation results
- Demo showing feature parity between touch and voice control across all modules

## 10. Evaluation Criteria (Self-Assessment Targets)

- Functionality: All Tier 1 modules fully operational via UI
- Voice Coverage: All Tier 1 actions triggerable via voice/text with the custom model
- Offline Guarantee: Zero network dependency at runtime
- Model Performance: Intent classification accuracy and slot-filling F1 score reported on a held-out test set
- UX Quality: Consistent, professional design across all screens

# Agent instructions

Read this before changing anything in the repository.

## Project

NovaAssist is an offline Android productivity app (tasks, notes, alarms, timers, usage stats)
with an on-device NLU model as a second way to trigger the same actions. The proposal is in
`docs/proposal.md`; the module map is in `docs/architecture.md`.

## Rules that hold across the codebase

- Screens and the assistant both go through `ActionController` in `core/domain`. No feature
  module writes to a repository or the scheduler directly.
- The NLU layer returns an intent and slots. It never performs an action itself.
- The app must work with no network. Do not add `android.permission.INTERNET` or any
  dependency that needs it at runtime.
- Intent and slot names come from `ml/schema/nlu_schema.json`. Change them there first.
- Feature modules depend on `core:model`, `core:domain` and `core:designsystem` only.

## antislop

This repo ships the antislop skills in `.claude/skills/` (MIT, see `LICENSE-antislop`).
Mode for this project: **during**. Apply the rules while writing, and run the Delivery Gate
before calling UI work done.

- Core filter, always on: `.claude/skills/antislop/SKILL.md`
- UI and visual work: `.claude/skills/antislop-ui/SKILL.md`, with `DESIGN.md` as direction
- Copy, README and in-app text: `.claude/skills/antislop-copywriting/SKILL.md`
- Accessibility: `.claude/skills/antislop-human/SKILL.md`
- Phone layout: `.claude/skills/antislop-layoutmobile/SKILL.md`
- Code comments: `.claude/skills/antislop-code/SKILL.md`

The skills are written for web UI. On Android, read "keyboard and focus" as TalkBack and
D-pad support, "44px tap target" as Material's 48dp, and contrast rules as written.

## Commands

```bash
./gradlew assembleDebug
```

```bash
./gradlew test
```

```bash
./gradlew lint
```

# Agent instructions

Read this before changing anything in the repository.

## Project

NovaAssist is an offline productivity app (tasks, notes, alarms, timers, usage stats) built
with Expo and React Native, with an on-device NLU model as a second way to trigger the same
actions. The proposal is in `docs/proposal.md`; the structure is in `docs/architecture.md`.

## Rules that hold across the codebase

- Screens and the assistant both go through `ActionController` in `src/actions/`. No screen
  writes to a repository or the scheduler directly.
- The NLU layer returns an intent and slots. It never performs an action itself.
- The app must work with no network at runtime. Do not add a dependency that calls a server.
- Intent and slot names come from `ml/schema/nlu_schema.json`. Change them there first.
- Routes live in `src/app/` (Expo Router). Everything else lives outside it.

## Expo

Expo ships breaking changes every SDK release. Before writing code against an Expo or React
Native API, check the `expo` major version in `package.json` and read the matching docs at
`https://docs.expo.dev/versions/v<major>.0.0/` (index for agents: https://docs.expo.dev/llms.txt).

- Add packages with `npx expo install <package>`, not `npm install`, so versions match the SDK.
- `ios/` and `android/` are generated. Never edit them by hand; use `app.json` and config plugins.
- The starter runs in Expo Go. Once a library outside the Expo Go bundle is added (speech
  recognition, TFLite), switch to a development build: `npx expo install expo-dev-client`,
  then `npx expo run:android`.
- Run `npm run typecheck` and `npm run lint` before declaring work done.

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

The skills are written for web UI. In React Native, read "keyboard and focus" as screen
reader support (`accessibilityLabel`, `accessibilityRole`), "44px tap target" as 48dp on
Android, and contrast rules as written.

## Commands

```bash
npm start
```

```bash
npx expo run:android
```

```bash
npm run typecheck
```

```bash
npm run lint
```

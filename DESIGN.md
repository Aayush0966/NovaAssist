# Design direction

Status: **draft without direction**. The values below are a starting proposal for the starter
home screen, not the owner's direction. Replace them, and the screens follow (antislop R-37).

Dial: ENERGY 1 / RHYTHM 1 / MOTION 1

## To decide

| Field | Decision | Reason (one line) |
|---|---|---|
| Personality | Quiet, paper-like utility | A personal tool opened many times a day should not compete with its content |
| Core colors (2 to 3) | Warm paper `#F7F6F2` / ink `#1B1B19`; dark `#141413` / `#ECEBE6` | Neutral base keeps the one accent meaningful |
| Accent (1) | Ink blue `#1D5B8A`; dark `#8DC0E6` | Marks spoken commands only, the thing that sets this app apart |
| Typeface | System font | No download needed offline, and it matches the phone's own UI |
| Corner radius scale | None yet | The home screen uses hairline rules instead of cards |
| Identity motif | Example commands in quotes, in the accent colour | Shows on every screen that the UI and voice do the same thing |
| Light / dark | Follow the system setting, both must work | No product reason to force one theme |
| App icon | Placeholder: the Android default icon | No logo has been supplied |

## Constraints that already apply

- Fonts are bundled with the app (expo-font with local files). Fetching fonts at runtime needs the network.
- Touch targets are at least 48dp.
- Text contrast meets WCAG AA in both themes: 4.5:1 for body text, 3:1 for large text.
- Every screen has an empty, loading and error state.
